// Geographic math, scoring, distance formatting, and antimeridian-safe geodesic paths

const EARTH_RADIUS_KM = 6371.0088;
const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;

export function normalizeLatLng(lat, lng) {
  const nLat = Number(lat);
  const nLng = Number(lng);
  if (!Number.isFinite(nLat) || !Number.isFinite(nLng)) return null;
  const clampedLat = Math.max(-85, Math.min(85, nLat));
  let wrappedLng = ((((nLng + 180) % 360) + 360) % 360) - 180;
  if (Object.is(wrappedLng, -0)) wrappedLng = 0;
  return { lat: clampedLat, lng: wrappedLng };
}

export function haversineKm(lat1, lng1, lat2, lng2) {
  const phi1 = lat1 * DEG_TO_RAD;
  const phi2 = lat2 * DEG_TO_RAD;
  const dPhi = (lat2 - lat1) * DEG_TO_RAD;
  const dLambda = (lng2 - lng1) * DEG_TO_RAD;

  const sinDPhi = Math.sin(dPhi / 2);
  const sinDLambda = Math.sin(dLambda / 2);
  const a =
    sinDPhi * sinDPhi +
    Math.cos(phi1) * Math.cos(phi2) * sinDLambda * sinDLambda;
  const clamped = Math.min(1, Math.max(0, a));
  return 2 * EARTH_RADIUS_KM * Math.atan2(Math.sqrt(clamped), Math.sqrt(1 - clamped));
}

export function calculateScore(distanceKm, scaleKm = 1850, perfectKm = 0.15) {
  if (!Number.isFinite(distanceKm) || distanceKm < 0) return 0;
  if (distanceKm <= perfectKm) return 5000;
  return Math.max(0, Math.min(5000, Math.round(5000 * Math.exp(-distanceKm / scaleKm))));
}

export function formatDistance(km) {
  if (!Number.isFinite(km) || km < 0) {
    return { primary: 'No guess', secondary: '', compact: 'No guess' };
  }
  const miles = km * 0.621371;
  let primary;
  let secondary;
  if (km < 1) {
    const meters = Math.round(km * 1000);
    primary = `${meters} m`;
    secondary = `${miles.toFixed(2)} mi`;
  } else if (km < 100) {
    primary = `${km.toFixed(1)} km`;
    secondary = miles < 10 ? `${miles.toFixed(1)} mi` : `${Math.round(miles)} mi`;
  } else {
    primary = `${Math.round(km).toLocaleString('en-US')} km`;
    secondary = `${Math.round(miles).toLocaleString('en-US')} mi`;
  }
  return {
    primary,
    secondary,
    compact: `${primary} · ${secondary}`
  };
}

export function unwrapLngNear(lng, refLng) {
  let out = Number(lng);
  const ref = Number(refLng);
  if (!Number.isFinite(out) || !Number.isFinite(ref)) return out;
  while (out - ref > 180) out -= 360;
  while (out - ref < -180) out += 360;
  return out;
}

function toVec3(latDeg, lngDeg) {
  const lat = latDeg * DEG_TO_RAD;
  const lng = lngDeg * DEG_TO_RAD;
  const cosLat = Math.cos(lat);
  return [
    cosLat * Math.cos(lng),
    cosLat * Math.sin(lng),
    Math.sin(lat)
  ];
}

export function greatCirclePath(targetLat, targetLng, guessLat, guessLng, steps = 40) {
  const count = Math.max(2, Math.floor(steps));
  const v1 = toVec3(targetLat, targetLng);
  const v2 = toVec3(guessLat, guessLng);

  const dot = Math.max(-1, Math.min(1, v1[0] * v2[0] + v1[1] * v2[1] + v1[2] * v2[2]));
  const omega = Math.acos(dot);

  const pts = [[targetLat, targetLng]];
  let prevLng = targetLng;

  if (omega < 1e-6) {
    const unwrappedEnd = unwrapLngNear(guessLng, targetLng);
    for (let i = 1; i <= count; i++) {
      const t = i / count;
      pts.push([
        targetLat + (guessLat - targetLat) * t,
        targetLng + (unwrappedEnd - targetLng) * t
      ]);
    }
    return pts;
  }

  let axis = null;
  if (Math.PI - omega < 1e-4) {
    // Near-antipodal fallback: construct an orthogonal vector for stable slerp
    const ref = Math.abs(v1[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
    const cx = v1[1] * ref[2] - v1[2] * ref[1];
    const cy = v1[2] * ref[0] - v1[0] * ref[2];
    const cz = v1[0] * ref[1] - v1[1] * ref[0];
    const norm = Math.hypot(cx, cy, cz) || 1;
    axis = [cx / norm, cy / norm, cz / norm];
  }

  const sinOmega = Math.sin(omega);
  for (let i = 1; i <= count; i++) {
    const t = i / count;
    let x;
    let y;
    let z;

    if (i === count) {
      const finalLng = unwrapLngNear(guessLng, prevLng);
      pts.push([guessLat, finalLng]);
      prevLng = finalLng;
      continue;
    }

    if (axis) {
      const theta = t * Math.PI;
      const c = Math.cos(theta);
      const s = Math.sin(theta);
      x = v1[0] * c + axis[0] * s;
      y = v1[1] * c + axis[1] * s;
      z = v1[2] * c + axis[2] * s;
    } else {
      const s0 = Math.sin((1 - t) * omega) / sinOmega;
      const s1 = Math.sin(t * omega) / sinOmega;
      x = s0 * v1[0] + s1 * v2[0];
      y = s0 * v1[1] + s1 * v2[1];
      z = s0 * v1[2] + s1 * v2[2];
    }

    const lat = Math.atan2(z, Math.hypot(x, y)) * RAD_TO_DEG;
    const rawLng = Math.atan2(y, x) * RAD_TO_DEG;
    const unwrapped = unwrapLngNear(rawLng, prevLng);
    pts.push([lat, unwrapped]);
    prevLng = unwrapped;
  }

  return pts;
}
