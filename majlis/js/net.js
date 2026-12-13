// Rock-solid MQTT-over-WSS transport with broker failover, private player channels, and rejoin recovery

export const BROKERS = [
  { name: 'EMQX', url: 'wss://broker.emqx.io:8084/mqtt' },
  { name: 'HiveMQ', url: 'wss://broker.hivemq.com:8884/mqtt' }
];

const TOPIC_PREFIX = 'majlis-g1';
const ROOM_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; // Unambiguous uppercase letters (no I or O)
const STORAGE_KEY = 'majlis_player_session_v1';
const SESSION_TTL_MS = 2 * 60 * 60 * 1000;

export function generateRoomCode() {
  let out = '';
  for (let i = 0; i < 4; i++) {
    out += ROOM_ALPHABET[Math.floor(Math.random() * ROOM_ALPHABET.length)];
  }
  return out;
}

export function generateClientId(prefix = 'u') {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36).slice(-4)}`;
}

export function savePlayerSession(session) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...session, ts: Date.now() }));
  } catch (_) {}
}

export function loadPlayerSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.roomCode || !parsed.playerId) return null;
    if (Date.now() - (parsed.ts || 0) > SESSION_TTL_MS) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch (_) {
    return null;
  }
}

export function clearPlayerSession() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (_) {}
}

function connectMqttBroker(brokerUrl, clientId, timeoutMs = 4500) {
  return new Promise((resolve, reject) => {
    if (!window.mqtt || typeof window.mqtt.connect !== 'function') {
      reject(new Error('MQTT client bundle failed to load'));
      return;
    }
    let settled = false;
    const client = window.mqtt.connect(brokerUrl, {
      clientId,
      clean: true,
      keepalive: 25,
      reconnectPeriod: 2000,
      connectTimeout: timeoutMs
    });

    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      try { client.end(true); } catch (_) {}
      reject(new Error(`Timeout connecting to ${brokerUrl}`));
    }, timeoutMs);

    client.once('connect', () => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(client);
    });

    client.once('error', (err) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      try { client.end(true); } catch (_) {}
      reject(err || new Error(`Error connecting to ${brokerUrl}`));
    });
  });
}

export class HostTransport {
  constructor(roomCode, onClientMessage, onStatusChange) {
    this.roomCode = roomCode;
    this.onClientMessage = onClientMessage;
    this.onStatusChange = onStatusChange;
    this.brokerIndex = 0;
    this.client = null;
    this.status = 'connecting';
    this.closed = false;
  }

  get topics() {
    return {
      c2h: `${TOPIC_PREFIX}/${this.roomCode}/c2h`,
      h2c: `${TOPIC_PREFIX}/${this.roomCode}/h2c`,
      priv: (playerId) => `${TOPIC_PREFIX}/${this.roomCode}/p/${playerId}`
    };
  }

  _setStatus(status) {
    this.status = status;
    if (this.onStatusChange) this.onStatusChange(status, this.brokerIndex);
  }

  async connect() {
    this._setStatus('connecting');
    for (let idx = 0; idx < BROKERS.length; idx++) {
      if (this.closed) return;
      try {
        const cid = generateClientId(`tv_${this.roomCode}`);
        const client = await connectMqttBroker(BROKERS[idx].url, cid, 4000);
        if (this.closed) {
          client.end(true);
          return;
        }
        this.brokerIndex = idx;
        this.client = client;
        this._wireClient(client);
        await new Promise((resolve) => {
          client.subscribe(this.topics.c2h, { qos: 0 }, () => resolve());
        });
        this._setStatus('connected');
        return;
      } catch (_) {
        // Try next broker
      }
    }
    this._setStatus('error');
  }

  _wireClient(client) {
    client.on('connect', () => {
      client.subscribe(this.topics.c2h, { qos: 0 }, () => {});
      this._setStatus('connected');
    });
    client.on('reconnect', () => this._setStatus('reconnecting'));
    client.on('offline', () => this._setStatus('reconnecting'));
    client.on('close', () => {
      if (!this.closed) this._setStatus('reconnecting');
    });
    client.on('message', (_topic, payload) => {
      try {
        const msg = JSON.parse(payload.toString());
        if (msg && this.onClientMessage) this.onClientMessage(msg);
      } catch (_) {}
    });
  }

  broadcast(payload) {
    if (!this.client || !this.client.connected) return;
    try {
      this.client.publish(this.topics.h2c, JSON.stringify(payload), { qos: 0 });
    } catch (_) {}
  }

  sendToPlayer(playerId, payload) {
    if (!this.client || !this.client.connected || !playerId) return;
    try {
      this.client.publish(this.topics.priv(playerId), JSON.stringify(payload), { qos: 0 });
    } catch (_) {}
  }

  destroy() {
    this.closed = true;
    try {
      if (this.client) this.client.end(true);
    } catch (_) {}
  }
}

export class PlayerTransport {
  constructor({ roomCode, playerId, preferredBrokerIndex = 0, onHostMessage, onStatusChange }) {
    this.roomCode = roomCode.toUpperCase();
    this.playerId = playerId;
    this.brokerIndex = Number(preferredBrokerIndex) === 1 ? 1 : 0;
    this.onHostMessage = onHostMessage;
    this.onStatusChange = onStatusChange;
    this.client = null;
    this.status = 'connecting';
    this.closed = false;
    this._joinedAcked = false;
  }

  get topics() {
    return {
      c2h: `${TOPIC_PREFIX}/${this.roomCode}/c2h`,
      h2c: `${TOPIC_PREFIX}/${this.roomCode}/h2c`,
      priv: `${TOPIC_PREFIX}/${this.roomCode}/p/${this.playerId}`
    };
  }

  _setStatus(status) {
    this.status = status;
    if (this.onStatusChange) this.onStatusChange(status, this.brokerIndex);
  }

  async connectAndJoin(joinPayloadBuilder) {
    const order = this.brokerIndex === 1 ? [1, 0] : [0, 1];
    this._setStatus('connecting');

    for (let step = 0; step < order.length; step++) {
      if (this.closed) return false;
      const idx = order[step];
      try {
        const cid = generateClientId(`pl_${this.roomCode}`);
        const client = await connectMqttBroker(BROKERS[idx].url, cid, 4000);
        if (this.closed) {
          client.end(true);
          return false;
        }
        this.brokerIndex = idx;
        this.client = client;
        this._joinedAcked = false;
        this._wireClient(client, joinPayloadBuilder);

        await new Promise((resolve) => {
          client.subscribe([this.topics.h2c, this.topics.priv], { qos: 0 }, () => resolve());
        });

        this.send(joinPayloadBuilder());

        // Wait up to 3.5s for JOIN_OK or JOIN_ERR from host; if silent, try alternate broker
        const outcome = await new Promise((resolve) => {
          this._joinWaitResolve = resolve;
          setTimeout(() => resolve('timeout'), 3500);
        });
        this._joinWaitResolve = null;

        if (outcome === 'ok') {
          this._setStatus('connected');
          return true;
        }
        if (outcome === 'err') {
          this._setStatus('rejected');
          return false;
        }
        // Timed out waiting for host on this broker; tear down and try alternate broker
        try { client.end(true); } catch (_) {}
        this.client = null;
      } catch (_) {
        // Broker failed to connect; try next
      }
    }

    this._setStatus('error');
    return false;
  }

  _wireClient(client, joinPayloadBuilder) {
    client.on('connect', () => {
      client.subscribe([this.topics.h2c, this.topics.priv], { qos: 0 }, () => {});
      this._setStatus('connected');
      if (this._joinedAcked && joinPayloadBuilder) {
        // Auto-rejoin seamlessly on reconnect
        const p = joinPayloadBuilder();
        this.send({ ...p, type: 'REJOIN' });
      }
    });
    client.on('reconnect', () => this._setStatus('reconnecting'));
    client.on('offline', () => this._setStatus('reconnecting'));
    client.on('close', () => {
      if (!this.closed) this._setStatus('reconnecting');
    });
    client.on('message', (_topic, payload) => {
      try {
        const msg = JSON.parse(payload.toString());
        if (!msg) return;
        if (msg.type === 'JOIN_OK') {
          this._joinedAcked = true;
          if (this._joinWaitResolve) this._joinWaitResolve('ok');
        } else if (msg.type === 'JOIN_ERR') {
          if (this._joinWaitResolve) this._joinWaitResolve('err');
        }
        if (this.onHostMessage) this.onHostMessage(msg);
      } catch (_) {}
    });
  }

  send(payload) {
    if (!this.client || !this.client.connected) return false;
    try {
      this.client.publish(
        this.topics.c2h,
        JSON.stringify({ ...payload, playerId: this.playerId }),
        { qos: 0 }
      );
      return true;
    } catch (_) {
      return false;
    }
  }

  destroy() {
    this.closed = true;
    try {
      if (this.client) this.client.end(true);
    } catch (_) {}
  }
}
