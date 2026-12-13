// Verified Traditional Sunni (Ahl al-Sunnah wal-Jama'ah) Content Bank for MAJLIS!
// Adab rule: Act 1 bluffing strictly covers Islamic history, Seerah facts, geography, architecture,
// Companions' deeds, scholars, and Golden Age science — NEVER Qur'an verses or Hadith wording.

export const BAZAAR_PROMPTS = [
  {
    id: 'bz01',
    category: 'Seerah & Companions',
    prompt: 'Before the Battle of the Trench (Khandaq), which Companion suggested digging a defensive trench around Madinah?',
    answer: 'Salman al-Farsi (RA)',
    aliases: ['salman', 'salman farsi', 'salman al farsi', 'salman al-farsi'],
    decoys: ['Khalid ibn al-Walid (RA)', 'Abu Ubaydah ibn al-Jarrah (RA)', 'Sa\'d ibn Mu\'adh (RA)'],
    explanation: 'Salman al-Farsi (RA) shared this defensive strategy used by Persians, which astonished the Quraysh.'
  },
  {
    id: 'bz02',
    category: 'Islamic Civilization',
    prompt: 'Founded in 859 CE in Fez, Morocco by Fatima al-Fihri, what is recognized by UNESCO as the oldest continually operating university?',
    answer: 'Al-Qarawiyyin',
    aliases: ['qarawiyyin', 'al qarawiyyin', 'university of al qarawiyyin', 'karaouine'],
    decoys: ['Al-Mustansiriya Madrasa', 'Al-Nizamiyya of Baghdad', 'Sankore Madrasa'],
    explanation: 'Fatima al-Fihri used her inheritance to establish the Masjid and center of learning at Al-Qarawiyyin in Fez.'
  },
  {
    id: 'bz03',
    category: 'Seerah Milestone',
    prompt: 'When the Prophet ﷺ first arrived in Madinah during the Hijrah, he let his camel choose where to stop. What was that camel\'s name?',
    answer: 'Al-Qaswa',
    aliases: ['qaswa', 'al qaswa', 'kaswa'],
    decoys: ['Al-Adba', 'Al-Buraq', 'Duldul'],
    explanation: 'Al-Qaswa knelt on land owned by two orphan brothers, Sahl and Suhayl, where Al-Masjid an-Nabawi was built.'
  },
  {
    id: 'bz04',
    category: 'Golden Age Science',
    prompt: 'Which 10th-century scholar wrote the Book of Optics (Kitab al-Manazir) and pioneered the modern experimental scientific method?',
    answer: 'Ibn al-Haytham',
    aliases: ['ibn al haytham', 'alhazen', 'haytham'],
    decoys: ['Al-Biruni', 'Jabir ibn Hayyan', 'Al-Kindi'],
    explanation: 'Hasan Ibn al-Haytham (known in Latin as Alhazen) proved that light enters the eye rather than rays shooting out of it.'
  },
  {
    id: 'bz05',
    category: 'Sahabiyyat',
    prompt: 'Which daughter of Abu Bakr (RA) earned the title "Dhat an-Nitaqayn" (She of the Two Waistbands) for carrying food to Cave Thawr?',
    answer: 'Asma bint Abi Bakr (RA)',
    aliases: ['asma', 'asma bint abi bakr', 'asma bint abu bakr'],
    decoys: ['Safiyyah bint Abd al-Muttalib (RA)', 'Umm Sulaym (RA)', 'Nusaybah bint Ka\'b (RA)'],
    explanation: 'Asma (RA) tore her belt in two to tie the water-skin and food pouch for the Prophet ﷺ and Abu Bakr (RA) during the Hijrah.'
  },
  {
    id: 'bz06',
    category: 'Seerah & Companions',
    prompt: 'Which young Companion was sent by the Prophet ﷺ before the Hijrah as Madinah\'s very first teacher of Islam and Qur\'an?',
    answer: 'Mus\'ab ibn Umayr (RA)',
    aliases: ['musab', 'musab ibn umayr', 'mus\'ab'],
    decoys: ['Mu\'adh ibn Jabal (RA)', 'Zayd ibn Thabit (RA)', 'Abdullah ibn Mas\'ud (RA)'],
    explanation: 'Mus\'ab ibn Umayr (RA) taught in Madinah with such wisdom and warmth that almost every household entered Islam.'
  },
  {
    id: 'bz07',
    category: 'Muslim Travelers',
    prompt: 'What 14th-century Moroccan jurist traveled nearly 120,000 kilometers across Africa, Europe, and Asia over 29 years and dictated the Rihlah?',
    answer: 'Ibn Battuta',
    aliases: ['ibn batuta', 'ibn battuta', 'battuta'],
    decoys: ['Al-Idrisi', 'Ibn Khaldun', 'Ibn Jubayr'],
    explanation: 'Shams al-Din Ibn Battuta set out from Tangier in 1325 CE at age 21 and journeyed three times farther than Marco Polo.'
  },
  {
    id: 'bz08',
    category: 'Golden Age Inventions',
    prompt: 'Which 9th-century Andalusian polymath crafted gliding wings and launched one of the earliest recorded human flights in Cordoba?',
    answer: 'Abbas ibn Firnas',
    aliases: ['ibn firnas', 'abbas ibn firnas', 'firnas'],
    decoys: ['Al-Jazari', 'Al-Zarqali', 'Taqi ad-Din'],
    explanation: 'Abbas ibn Firnas glided for several minutes in Cordoba around 875 CE; a moon crater and Baghdad airport road honor him today.'
  },
  {
    id: 'bz09',
    category: 'Architecture & Heritage',
    prompt: 'Which Ottoman chief imperial architect designed over 300 major structures, including the Suleymaniye Mosque and Selimiye Mosque?',
    answer: 'Mimar Sinan',
    aliases: ['sinan', 'mimar sinan', 'koca mimar sinan'],
    decoys: ['Sedefkar Mehmed Agha', 'Ustad Ahmad Lahori', 'Hayruddin'],
    explanation: 'Mimar Sinan served the Ottoman Empire for fifty years and considered the Selimiye Mosque in Edirne his masterwork.'
  },
  {
    id: 'bz10',
    category: 'Scholars of Ahl al-Sunnah',
    prompt: 'Which city in modern-day Uzbekistan was the birthplace of Imam al-Bukhari (RH), compiler of Sahih al-Bukhari?',
    answer: 'Bukhara',
    aliases: ['bukhara', 'bukhoro'],
    decoys: ['Samarkand', 'Nishapur', 'Merv'],
    explanation: 'Imam Muhammad ibn Ismail al-Bukhari (RH) was born in Bukhara in 194 AH (810 CE) and spent 16 years compiling Sahih al-Bukhari.'
  },
  {
    id: 'bz11',
    category: 'Seerah & Companions',
    prompt: 'Who was the chief scribe tasked by Abu Bakr (RA) and later Uthman (RA) with compiling the written sheets of the Qur\'an into one Mushaf?',
    answer: 'Zayd ibn Thabit (RA)',
    aliases: ['zayd ibn thabit', 'zaid ibn thabit', 'zayd'],
    decoys: ['Ubayy ibn Ka\'b (RA)', 'Mu\'awiyah ibn Abi Sufyan (RA)', 'Abdullah ibn Abbas (RA)'],
    explanation: 'Zayd ibn Thabit (RA) had memorized the entire Qur\'an and witnessed the Prophet\'s ﷺ final review with Jibril (AS).'
  },
  {
    id: 'bz12',
    category: 'Islamic History',
    prompt: 'Which righteous Christian ruler of Abyssinia (modern Ethiopia) sheltered the early Muslim migrants and was prayed over in absentia by the Prophet ﷺ?',
    answer: 'An-Najashi (Ashamah)',
    aliases: ['najashi', 'an-najashi', 'negus', 'ashamah'],
    decoys: ['Heraclius', 'Al-Muqawqis', 'Al-Mundhir'],
    explanation: 'An-Najashi protected the Muhajirun led by Ja\'far ibn Abi Talib (RA), refusing to hand them back to Quraysh.'
  },
  {
    id: 'bz13',
    category: 'Scholars of Ahl al-Sunnah',
    prompt: 'Which early Umayyad Caliph was widely revered by Sunni scholars as the "Fifth Rightly Guided Caliph" for his justice and revival of Sunnah?',
    answer: 'Umar ibn Abd al-Aziz (RH)',
    aliases: ['umar ibn abdul aziz', 'umar ibn abd al aziz', 'umar ii', 'omar ibn abdulaziz'],
    decoys: ['Harun al-Rashid', 'Abd al-Malik ibn Marwan', 'Nur ad-Din Zangi'],
    explanation: 'Umar ibn Abd al-Aziz (RH), great-grandson of Umar ibn al-Khattab (RA), ordered the official scholarly compilation of Prophetic traditions.'
  },
  {
    id: 'bz14',
    category: 'Golden Age Medicine',
    prompt: 'Which 10th-century surgeon from Cordoba wrote Al-Tasrif and invented over 200 surgical instruments, including catgut sutures?',
    answer: 'Al-Zahrawi',
    aliases: ['zahrawi', 'al zahrawi', 'abulcasis'],
    decoys: ['Ibn Sina', 'Al-Razi', 'Ibn al-Nafis'],
    explanation: 'Abu al-Qasim al-Zahrawi (Abulcasis) is widely honored as the father of modern operative surgery.'
  },
  {
    id: 'bz15',
    category: 'Masajid & Landmarks',
    prompt: 'Built by Mansa Musa in the 14th century, which grand mud-brick mosque in Mali became a famous center of West African Sunni scholarship?',
    answer: 'Djinguereber Mosque (Timbuktu)',
    aliases: ['djinguereber', 'timbuktu mosque', 'djenne', 'great mosque of djenne'],
    decoys: ['Larabanga Mosque', 'Agadez Mosque', 'Koutoubia Mosque'],
    explanation: 'Constructed in 1327 CE in Timbuktu, Djinguereber sits near the renowned Sankore center of Islamic learning.'
  },
  {
    id: 'bz16',
    category: 'Seerah & Companions',
    prompt: 'After the martyrdom of Zayd and Ja\'far at the Battle of Mu\'tah, which Companion took the banner and rescued the outnumbered Muslim army?',
    answer: 'Khalid ibn al-Walid (RA)',
    aliases: ['khalid', 'khalid ibn walid', 'khalid ibn al walid'],
    decoys: ['Amr ibn al-As (RA)', 'Abdullah ibn Rawahah (RA)', 'Usamah ibn Zayd (RA)'],
    explanation: 'Nine swords broke in Khalid\'s (RA) hand at Mu\'tah, where the Prophet ﷺ honored him with the title Sayf Allah (Sword of Allah).'
  },
  {
    id: 'bz17',
    category: 'Islamic Geography',
    prompt: 'In the Strait of Gibraltar, "Gibraltar" comes from the Arabic "Jabal Tariq", named after which 8th-century commander?',
    answer: 'Tariq ibn Ziyad',
    aliases: ['tariq ibn ziyad', 'tariq', 'tariq bin ziyad'],
    decoys: ['Musa ibn Nusayr', 'Uqbah ibn Nafi', 'Abd al-Rahman I'],
    explanation: 'Tariq ibn Ziyad landed near the limestone rock in 711 CE, giving the strait and mountain the name Jabal Tariq.'
  },
  {
    id: 'bz18',
    category: 'Golden Age Science',
    prompt: 'Which Damascus-born 13th-century physician and jurist discovered pulmonary blood circulation centuries before William Harvey?',
    answer: 'Ibn al-Nafis',
    aliases: ['ibn al nafis', 'ibn nafis', 'nafis'],
    decoys: ['Ibn Rushd', 'Ibn Zuhr', 'Ibn Khaldun'],
    explanation: 'Ala al-Din Ibn al-Nafis, also a Shafi\'i jurist in Cairo, described how blood flows from the heart to the lungs and back.'
  },
  {
    id: 'bz19',
    category: 'Seerah & Companions',
    prompt: 'Which Companion bought the Bi\'r Rumah well in Madinah from its owner and dedicated its water freely as a perpetual charity (waqf)?',
    answer: 'Uthman ibn Affan (RA)',
    aliases: ['uthman', 'uthman ibn affan', 'osman'],
    decoys: ['Abdur-Rahman ibn Awf (RA)', 'Talhah ibn Ubaydullah (RA)', 'Sa\'d ibn Abi Waqqas (RA)'],
    explanation: 'Uthman (RA) bought half-rights first and then the whole well, creating a waqf whose orchard and funds still operate in Madinah.'
  },
  {
    id: 'bz20',
    category: 'Islamic History',
    prompt: 'Which 12th-century scholar of Damascus compiled Riyad as-Salihin (Gardens of the Righteous) and Al-Arba\'in (The Forty Hadith)?',
    answer: 'Imam al-Nawawi (RH)',
    aliases: ['nawawi', 'imam nawawi', 'imam al nawawi', 'al-nawawi'],
    decoys: ['Ibn Hajar al-Asqalani (RH)', 'Al-Suyuti (RH)', 'Ibn Kathir (RH)'],
    explanation: 'Imam Yahya ibn Sharaf al-Nawawi (RH) wrote timeless works of Shafi\'i fiqh and hadith despite living only 45 years.'
  },
  {
    id: 'bz21',
    category: 'Seerah Milestone',
    prompt: 'Where was the famous peace treaty signed in 6 AH that opened the path for peaceful da\'wah across Arabia?',
    answer: 'Al-Hudaybiyyah',
    aliases: ['hudaybiyyah', 'hudaibiyah', 'hudaybiyah'],
    decoys: ['Al-Aqabah', 'Hunayn', 'Tabuk'],
    explanation: 'Allah called the Treaty of Al-Hudaybiyyah a "clear victory" (Fath Mubin), as tribes could finally hear Islam openly.'
  },
  {
    id: 'bz22',
    category: 'Golden Age Engineering',
    prompt: 'Which 12th-century engineer from Diyarbakir wrote the Book of Knowledge of Ingenious Mechanical Devices, featuring the Elephant Water Clock?',
    answer: 'Al-Jazari',
    aliases: ['jazari', 'al jazari', 'ibn al razzaz al jazari'],
    decoys: ['Banu Musa brothers', 'Al-Khwarizmi', 'Al-Battani'],
    explanation: 'Badi\' al-Zaman al-Jazari designed crankshafts, camshafts, and programmable automata in 1206 CE.'
  },
  {
    id: 'bz23',
    category: 'Seerah & Companions',
    prompt: 'Which freed Ethiopian Companion stood atop the Ka\'bah on the Conquest of Makkah to call the Adhan?',
    answer: 'Bilal ibn Rabah (RA)',
    aliases: ['bilal', 'bilal ibn rabah', 'bilal al habashi'],
    decoys: ['Abu Mahdhurah (RA)', 'Ammar ibn Yasir (RA)', 'Suhaib ar-Rumi (RA)'],
    explanation: 'Bilal (RA), who endured Makkah\'s scorching sands saying "Ahad, Ahad", proclaimed tawhid from atop the Ka\'bah itself.'
  },
  {
    id: 'bz24',
    category: 'Islamic Civilization',
    prompt: 'Founded in Baghdad during the Abbasid era, what was the famous academy and translation library where scholars of many tongues collaborated?',
    answer: 'Bayt al-Hikmah (House of Wisdom)',
    aliases: ['house of wisdom', 'bayt al hikmah', 'bait al hikma'],
    decoys: ['Dar al-Ilm', 'Madrasah al-Ashrafiyya', 'Nizamiyya'],
    explanation: 'Bayt al-Hikmah flourished under Caliph al-Ma\'mun, preserving Greek, Persian, and Indian works while advancing algebra and astronomy.'
  },
  {
    id: 'bz25',
    category: 'Prophetic Heritage',
    prompt: 'Before the Prophet ﷺ migrated to Madinah, which Companion bravely slept in the Prophet\'s ﷺ bed so Quraysh\'s assassins would be fooled?',
    answer: 'Ali ibn Abi Talib (RA)',
    aliases: ['ali', 'ali ibn abi talib'],
    decoys: ['Ja\'far ibn Abi Talib (RA)', 'Zayd ibn Harithah (RA)', 'Al-Abbas (RA)'],
    explanation: 'Ali (RA) stayed behind three days to return every trust (amanah) entrusted to the Prophet ﷺ before walking to Madinah.'
  },
  {
    id: 'bz26',
    category: 'Islamic History',
    prompt: 'In 1187 CE, which Kurdish Sunni commander liberated Al-Quds (Jerusalem) and was famed even by rivals for his chivalry and mercy?',
    answer: 'Salahuddin al-Ayyubi (RH)',
    aliases: ['salahuddin', 'saladin', 'salah al din', 'salahuddin ayyubi'],
    decoys: ['Sultan Qutuz', 'Al-Zahir Baybars', 'Alp Arslan'],
    explanation: 'Unlike the Crusaders of 1099, Salahuddin al-Ayyubi (RH) spared civilians, protected churches, and allowed safe departure.'
  },
  {
    id: 'bz27',
    category: 'Golden Age Mathematics',
    prompt: 'The English word "algorithm" derives from the Latinization of which 9th-century scholar\'s name, who also authored Al-Jabr (algebra)?',
    answer: 'Muhammad ibn Musa al-Khwarizmi',
    aliases: ['khwarizmi', 'al khwarizmi', 'al-khwarizmi'],
    decoys: ['Umar al-Khayyam', 'Al-Kashi', 'Nasir al-Din al-Tusi'],
    explanation: 'Al-Khwarizmi\'s treatise introduced systematic solutions for linear and quadratic equations and popularized Hindu-Arabic numerals.'
  },
  {
    id: 'bz28',
    category: 'Seerah & Companions',
    prompt: 'Which Sahabi gave up all his wealth to the Quraysh just for safe passage to Madinah, earning the Prophet\'s ﷺ praise: "The trade was profitable, O Abu Yahya!"?',
    answer: 'Suhayb ar-Rumi (RA)',
    aliases: ['suhayb', 'suhaib', 'suhayb ar rumi', 'suhaib rumi'],
    decoys: ['Khabbab ibn al-Aratt (RA)', 'Abu Dharr al-Ghifari (RA)', 'Miqdad ibn al-Aswad (RA)'],
    explanation: 'Suhayb (RA) told Quraysh where his gold was hidden in Makkah rather than relinquish his Hijrah to join the Prophet ﷺ.'
  },
  {
    id: 'bz29',
    category: 'World Heritage',
    prompt: 'Which towering 14th-century scholar of Tunisia wrote the Muqaddimah, widely considered the founding work of sociology and historiography?',
    answer: 'Ibn Khaldun',
    aliases: ['ibn khaldun', 'khaldun'],
    decoys: ['Al-Tabari', 'Al-Mas\'udi', 'Al-Shatibi'],
    explanation: 'Wali al-Din Ibn Khaldun served as a Maliki chief judge in Cairo and analyzed the rise and fall of civilizations in his Muqaddimah.'
  },
  {
    id: 'bz30',
    category: 'Sahabiyyat',
    prompt: 'Which brave Ansari woman defended the Prophet ﷺ with sword and shield during the Battle of Uhud when the ranks scattered?',
    answer: 'Nusaybah bint Ka\'b (Umm Amarah, RA)',
    aliases: ['umm amarah', 'nusaybah', 'nusaibah', 'umm umarah'],
    decoys: ['Khawlah bint al-Azwar (RA)', 'Arwa bint Abd al-Muttalib (RA)', 'Umm Hakim (RA)'],
    explanation: 'The Prophet ﷺ said on the day of Uhud: "Wherever I turned, right or left, I saw Umm Amarah fighting in front of me."'
  },
  {
    id: 'bz31',
    category: 'Scholars of Ahl al-Sunnah',
    prompt: 'Born in Kufa in 80 AH, which great scholar is the oldest of the four Sunni Imams and famously declined the post of state judge?',
    answer: 'Imam Abu Hanifah (RH)',
    aliases: ['abu hanifah', 'imam abu hanifa', 'al-nu\'man'],
    decoys: ['Imam Malik (RH)', 'Imam al-Shafi\'i (RH)', 'Imam Ahmad ibn Hanbal (RH)'],
    explanation: 'Imam al-Nu\'man ibn Thabit (Abu Hanifah, RH) earned his living as a respected silk merchant while teaching jurisprudence.'
  },
  {
    id: 'bz32',
    category: 'Islamic Geography',
    prompt: 'Which famous library and center of West African Islamic manuscripts in Mali once held hundreds of thousands of medieval Sunni texts?',
    answer: 'Timbuktu',
    aliases: ['timbuktu', 'tombouctou'],
    decoys: ['Kairouan', 'Tlemcen', 'Zanzibar'],
    explanation: 'Families of Timbuktu lovingly preserved hundreds of thousands of handwritten Arabic and Ajami manuscripts across generations.'
  }
];

export const MIZAN_PROMPTS = [
  {
    id: 'mz01',
    category: 'Qur\'an Knowledge',
    prompt: 'How many Surahs (chapters) are in the Noble Qur\'an?',
    answer: 114,
    unit: 'Surahs',
    explanation: 'The Qur\'an contains 114 Surahs, beginning with Al-Fatihah and concluding with An-Nas.'
  },
  {
    id: 'mz02',
    category: 'Qur\'an Knowledge',
    prompt: 'How many Ayahs (verses) are in Surah al-Baqarah, the longest chapter of the Qur\'an?',
    answer: 286,
    unit: 'Ayahs',
    explanation: 'Surah al-Baqarah has 286 verses, including Ayat al-Kursi (2:255) and the closing duas (2:285-286).'
  },
  {
    id: 'mz03',
    category: 'Prophets in Qur\'an',
    prompt: 'How many Prophets and Messengers are explicitly named in the Noble Qur\'an?',
    answer: 25,
    unit: 'Prophets',
    explanation: 'Twenty-five Prophets are named by name in the Qur\'an, from Adam (AS) to Muhammad ﷺ.'
  },
  {
    id: 'mz04',
    category: 'Qur\'an Revelation',
    prompt: 'Over roughly how many years was the Noble Qur\'an revealed to Prophet Muhammad ﷺ?',
    answer: 23,
    unit: 'Years',
    explanation: 'Revelation began at age 40 in Cave Hira and continued for ~23 years (13 in Makkah, 10 in Madinah).'
  },
  {
    id: 'mz05',
    category: 'Seerah',
    prompt: 'At what age did Muhammad ﷺ receive the very first revelation ("Iqra") in Cave Hira?',
    answer: 40,
    unit: 'Years old',
    explanation: 'The Prophet ﷺ was 40 years old when Jibril (AS) brought the opening verses of Surah al-Alaq.'
  },
  {
    id: 'mz06',
    category: 'Seerah & Companions',
    prompt: 'According to the well-known narration of Sahih al-Bukhari, how many Companions fought alongside the Prophet ﷺ at the Battle of Badr?',
    answer: 313,
    unit: 'Companions',
    explanation: 'Around 313 (313–317) Companions stood at Badr on 17 Ramadan 2 AH, facing an army of roughly 1,000.'
  },
  {
    id: 'mz07',
    category: 'Islamic Calendar',
    prompt: 'In which Common Era (CE) year did the Hijrah from Makkah to Madinah take place?',
    answer: 622,
    unit: 'CE',
    explanation: 'The Hijrah took place in 622 CE; Umar ibn al-Khattab (RA) later established it as Year 1 of the Hijri calendar.'
  },
  {
    id: 'mz08',
    category: 'Seerah Milestone',
    prompt: 'How many nights did the Prophet ﷺ and Abu Bakr (RA) stay hidden inside Cave Thawr during the Hijrah?',
    answer: 3,
    unit: 'Nights',
    explanation: 'They sheltered in Cave Thawr for three nights while Abdullah ibn Abi Bakr brought news and Asma (RA) brought food.'
  },
  {
    id: 'mz09',
    category: 'Geography of the Seerah',
    prompt: 'Approximately how many kilometers apart are Al-Masjid al-Haram (Makkah) and Al-Masjid an-Nabawi (Madinah) by modern road?',
    answer: 450,
    unit: 'km',
    explanation: 'The journey between Makkah and Madinah spans roughly 450 km (around 280 miles) across the Hijaz.'
  },
  {
    id: 'mz10',
    category: 'Seerah Milestone',
    prompt: 'In which Hijri year (AH) did the peaceful Conquest of Makkah (Fath Makkah) occur?',
    answer: 8,
    unit: 'AH',
    explanation: 'Fath Makkah occurred in Ramadan 8 AH (630 CE), when 10,000 Companions entered Makkah peacefully.'
  },
  {
    id: 'mz11',
    category: 'Khulafa al-Rashidun',
    prompt: 'For how many Hijri years did the era of the Four Rightly Guided Caliphs (Khulafa al-Rashidun) last, matching the Prophetic narration?',
    answer: 30,
    unit: 'Years',
    explanation: 'The Prophet ﷺ foretold the Khilafah on the Prophetic pattern would last 30 years (11 AH to 41 AH).'
  },
  {
    id: 'mz12',
    category: 'Companions',
    prompt: 'How many Companions were famously grouped in the hadith of Al-Asharah al-Mubashsharah (promised Paradise together in one narration)?',
    answer: 10,
    unit: 'Companions',
    explanation: 'The 10 include the 4 Caliphs plus Talhah, Zubayr, Abdur-Rahman ibn Awf, Sa\'d ibn Abi Waqqas, Sa\'id ibn Zayd, and Abu Ubaydah (RA).'
  },
  {
    id: 'mz13',
    category: 'Prophetic Sunnah',
    prompt: 'How many steps did the original wooden Minbar (pulpit) made for the Prophet ﷺ in Madinah have?',
    answer: 3,
    unit: 'Steps',
    explanation: 'The original tamarisk wood Minbar in Al-Masjid an-Nabawi had three simple steps.'
  },
  {
    id: 'mz14',
    category: 'Akhirah & Belief',
    prompt: 'According to authentic Sahih narrations, how many gates does Jannah (Paradise) have?',
    answer: 8,
    unit: 'Gates',
    explanation: 'Jannah has 8 gates, including Bab al-Rayyan reserved for those who observe fasting with devotion.'
  },
  {
    id: 'mz15',
    category: 'Prophets in Qur\'an',
    prompt: 'For how many years does the Qur\'an state Prophet Nuh (AS) stayed among his people calling them to Allah (Surah al-Ankabut)?',
    answer: 950,
    unit: 'Years',
    explanation: 'Surah al-Ankabut (29:14) states Nuh (AS) remained among his people a thousand years less fifty — 950 years.'
  },
  {
    id: 'mz16',
    category: 'Islamic History',
    prompt: 'In which CE year did Fatima al-Fihri found Al-Qarawiyyin in Fez, Morocco?',
    answer: 859,
    unit: 'CE',
    explanation: 'Established in 859 CE (245 AH), Al-Qarawiyyin became a beacon of learning across the Mediterranean and Muslim world.'
  },
  {
    id: 'mz17',
    category: 'Islamic History',
    prompt: 'In which CE year did Salahuddin al-Ayyubi (RH) liberate Al-Quds (Jerusalem)?',
    answer: 1187,
    unit: 'CE',
    explanation: 'Following the Battle of Hattin in July 1187 CE, Salahuddin peacefully entered Al-Quds in October 1187 (Rajab 583 AH).'
  },
  {
    id: 'mz18',
    category: 'Islamic History',
    prompt: 'In which CE year did Sultan Mehmed II (Al-Fatih) conquer Constantinople?',
    answer: 1453,
    unit: 'CE',
    explanation: 'At age 21, Sultan Mehmed II entered Constantinople on May 29, 1453 CE and converted Hagia Sophia into a grand masjid.'
  },
  {
    id: 'mz19',
    category: 'Muslim Travelers',
    prompt: 'For roughly how many years was the Moroccan traveler Ibn Battuta away from home on his famous Rihlah journeys?',
    answer: 29,
    unit: 'Years',
    explanation: 'Ibn Battuta departed Tangier in 1325 CE and finally returned to Morocco in 1354 CE — 29 years of travel.'
  },
  {
    id: 'mz20',
    category: 'Hadith Scholarship',
    prompt: 'How many years did Imam al-Bukhari (RH) spend carefully traveling, verifying chains, and compiling Sahih al-Bukhari?',
    answer: 16,
    unit: 'Years',
    explanation: 'Imam al-Bukhari (RH) spent 16 years selecting the soundest narrations from hundreds of thousands he had memorized.'
  },
  {
    id: 'mz21',
    category: 'Qur\'an Knowledge',
    prompt: 'How many Juz\' (equal reading sections) is the Noble Qur\'an divided into for a monthly completion?',
    answer: 30,
    unit: 'Juz\'',
    explanation: 'Dividing the Qur\'an into 30 Juz\' allows Muslims around the world to complete one full recitation each Ramadan.'
  },
  {
    id: 'mz22',
    category: 'Prophetic Seerah',
    prompt: 'How many total Companions marched peacefully with the Prophet ﷺ at the Conquest of Makkah in 8 AH?',
    answer: 10000,
    unit: 'Companions',
    explanation: 'Ten thousand Muslims camped outside Makkah with lit campfires, leading to Makkah\'s surrender without major bloodshed.'
  },
  {
    id: 'mz23',
    category: 'Sacred History',
    prompt: 'According to Sahih al-Bukhari, how many years separated the building of Al-Masjid al-Haram and Al-Masjid al-Aqsa?',
    answer: 40,
    unit: 'Years',
    explanation: 'When Abu Dharr (RA) asked which masjid was built first and how far apart they were, the Prophet ﷺ replied: "Forty years."'
  },
  {
    id: 'mz24',
    category: 'Qur\'an Knowledge',
    prompt: 'How many Ayahs are in the shortest Surah of the Qur\'an, Surah al-Kawthar?',
    answer: 3,
    unit: 'Ayahs',
    explanation: 'Surah al-Kawthar has 3 concise verses promising abundant goodness and enduring legacy to Prophet Muhammad ﷺ.'
  },
  {
    id: 'mz25',
    category: 'Islamic Architecture',
    prompt: 'How many minarets does the Blue Mosque (Sultan Ahmed Mosque) in Istanbul famously feature?',
    answer: 6,
    unit: 'Minarets',
    explanation: 'Completed in 1616 CE by Sedefkar Mehmed Agha, the Blue Mosque uniquely boasts six slender minarets.'
  },
  {
    id: 'mz26',
    category: 'Seerah',
    prompt: 'For how many years did the Prophet ﷺ live in total before returning to Allah in 11 AH?',
    answer: 63,
    unit: 'Years',
    explanation: 'Prophet Muhammad ﷺ lived 63 lunar years: 40 before prophethood, 13 preaching in Makkah, and 10 in Madinah.'
  }
];

export const CHRONICLE_PROMPTS = [
  {
    id: 'ch01',
    category: 'Prophetic Seerah',
    prompt: 'Order these milestones in the life of Prophet Muhammad ﷺ from EARLIEST to LATEST:',
    directionLabel: 'Earliest → Latest',
    items: [
      { text: 'First Revelation in Cave Hira', detail: '610 CE (Age 40)' },
      { text: 'Al-Isra wal-Mi\'raj (Night Journey)', detail: '~620–621 CE' },
      { text: 'The Hijrah to Madinah', detail: '622 CE (1 AH)' },
      { text: 'Farewell Pilgrimage (Hajjat al-Wada)', detail: '632 CE (10 AH)' }
    ],
    explanation: 'Cave Hira began revelation (610), followed by Al-Isra wal-Mi\'raj before the Hijrah (622), and finally Hajjat al-Wada (10 AH).'
  },
  {
    id: 'ch02',
    category: 'Khulafa al-Rashidun',
    prompt: 'Order the Four Rightly Guided Caliphs from FIRST to FOURTH in leadership:',
    directionLabel: 'First → Fourth',
    items: [
      { text: 'Abu Bakr as-Siddiq (RA)', detail: '11–13 AH' },
      { text: 'Umar ibn al-Khattab (RA)', detail: '13–23 AH' },
      { text: 'Uthman ibn Affan (RA)', detail: '23–35 AH' },
      { text: 'Ali ibn Abi Talib (RA)', detail: '35–40 AH' }
    ],
    explanation: 'The Khulafa al-Rashidun served sequentially: Abu Bakr, Umar, Uthman, and Ali (may Allah be pleased with them all).'
  },
  {
    id: 'ch03',
    category: 'Four Sunni Imams',
    prompt: 'Order the Four Great Imams of Sunni Fiqh by birth year from OLDEST to YOUNGEST:',
    directionLabel: 'Oldest → Youngest',
    items: [
      { text: 'Imam Abu Hanifah (RH)', detail: 'Born 80 AH (Kufa)' },
      { text: 'Imam Malik ibn Anas (RH)', detail: 'Born 93 AH (Madinah)' },
      { text: 'Imam al-Shafi\'i (RH)', detail: 'Born 150 AH (Gaza)' },
      { text: 'Imam Ahmad ibn Hanbal (RH)', detail: 'Born 164 AH (Baghdad)' }
    ],
    explanation: 'Imam Malik taught Imam al-Shafi\'i, who in turn taught Imam Ahmad ibn Hanbal; Abu Hanifah preceded them in Kufa.'
  },
  {
    id: 'ch04',
    category: 'Qur\'an Order',
    prompt: 'Order these four Surahs as they appear in the Mushaf from FIRST to LAST:',
    directionLabel: 'Earlier in Mushaf → Later',
    items: [
      { text: 'Surah Yusuf', detail: 'Surah #12' },
      { text: 'Surah al-Kahf', detail: 'Surah #18' },
      { text: 'Surah Ya-Sin', detail: 'Surah #36' },
      { text: 'Surah al-Mulk', detail: 'Surah #67' }
    ],
    explanation: 'In the Mushaf order: Yusuf (12) → Al-Kahf (18) → Ya-Sin (36) → Al-Mulk (67).'
  },
  {
    id: 'ch05',
    category: 'Major Expeditions',
    prompt: 'Order these four major events of the Madinan era from EARLIEST to LATEST:',
    directionLabel: 'Earliest → Latest',
    items: [
      { text: 'Battle of Badr', detail: '2 AH' },
      { text: 'Battle of Uhud', detail: '3 AH' },
      { text: 'Battle of the Trench (Khandaq)', detail: '5 AH' },
      { text: 'Conquest of Makkah (Fath Makkah)', detail: '8 AH' }
    ],
    explanation: 'Badr (2 AH) → Uhud (3 AH) → Trench (5 AH) → Treaty of Hudaybiyyah (6 AH) → Conquest of Makkah (8 AH).'
  },
  {
    id: 'ch06',
    category: 'Prophets Timeline',
    prompt: 'Order these noble Prophets (peace be upon them) chronologically from EARLIEST to LATEST:',
    directionLabel: 'Earliest → Latest',
    items: [
      { text: 'Nuh (AS)', detail: 'Early Messenger' },
      { text: 'Ibrahim (AS)', detail: 'Father of Prophets' },
      { text: 'Musa (AS)', detail: 'Sent to Pharaoh' },
      { text: 'Isa (AS)', detail: 'Messiah before Muhammad ﷺ' }
    ],
    explanation: 'Nuh (AS) came long before Ibrahim (AS), whose lineage included Musa (AS) and later Isa (AS).'
  },
  {
    id: 'ch07',
    category: 'Hijri Calendar',
    prompt: 'Order these sacred Islamic months from FIRST in the Hijri year to LAST:',
    directionLabel: 'Earlier in Year → Later',
    items: [
      { text: 'Muharram', detail: 'Month 1' },
      { text: 'Rajab', detail: 'Month 7' },
      { text: 'Ramadan', detail: 'Month 9' },
      { text: 'Dhul-Hijjah', detail: 'Month 12' }
    ],
    explanation: 'The Hijri year opens with Muharram (1), passes Rajab (7) and Ramadan (9), and concludes with Dhul-Hijjah (12).'
  },
  {
    id: 'ch08',
    category: 'Hajj Rites',
    prompt: 'Order these core rituals of Hajj in the sequence pilgrims perform them:',
    directionLabel: 'First Step → Final Step',
    items: [
      { text: 'Entering Ihram & Talbiyah', detail: 'Before Makkah' },
      { text: 'Standing at Arafah', detail: '9th Dhul-Hijjah (Pillar)' },
      { text: 'Overnight at Muzdalifah', detail: 'Night of 9–10 Dhul-Hijjah' },
      { text: 'Tawaf al-Ifadah in Makkah', detail: '10th Dhul-Hijjah onward' }
    ],
    explanation: 'Pilgrims enter Ihram, gather at Arafah on the 9th, spend the night in Muzdalifah, and complete Tawaf al-Ifadah.'
  },
  {
    id: 'ch09',
    category: 'Daily Salah',
    prompt: 'Order the five daily obligatory prayers starting from Fajr through the night:',
    directionLabel: 'Dawn → Night',
    items: [
      { text: 'Fajr (Dawn)', detail: '2 Raka\'at' },
      { text: 'Dhuhr (Noon)', detail: '4 Raka\'at' },
      { text: 'Maghrib (Sunset)', detail: '3 Raka\'at' },
      { text: 'Isha (Night)', detail: '4 Raka\'at' }
    ],
    explanation: 'The five daily prayers move smoothly with the sun from Fajr through Dhuhr, Asr, Maghrib, and Isha.'
  },
  {
    id: 'ch10',
    category: 'Islamic History',
    prompt: 'Order these great milestones of Muslim history from EARLIEST to LATEST:',
    directionLabel: 'Earliest → Latest',
    items: [
      { text: 'Founding of Al-Qarawiyyin (Fez)', detail: '859 CE' },
      { text: 'Salahuddin Liberates Al-Quds', detail: '1187 CE' },
      { text: 'Ibn Battuta Begins His Rihlah', detail: '1325 CE' },
      { text: 'Ottoman Conquest of Constantinople', detail: '1453 CE' }
    ],
    explanation: 'Al-Qarawiyyin (859) → Al-Quds (1187) → Ibn Battuta (1325) → Constantinople (1453).'
  },
  {
    id: 'ch11',
    category: 'Qur\'an Order (Juz Amma)',
    prompt: 'Order these short Surahs in Juz\' Amma as they appear from FIRST to LAST in the Mushaf:',
    directionLabel: 'Earlier → Later',
    items: [
      { text: 'Surah ad-Duha', detail: 'Surah #93' },
      { text: 'Surah al-Alaq ("Iqra")', detail: 'Surah #96' },
      { text: 'Surah al-Kawthar', detail: 'Surah #108' },
      { text: 'Surah al-Ikhlas', detail: 'Surah #112' }
    ],
    explanation: 'Ad-Duha (93) → Al-Alaq (96) → Al-Kawthar (108) → Al-Ikhlas (112).'
  },
  {
    id: 'ch12',
    category: 'Wudu Sequence',
    prompt: 'Order the obligatory acts of Wudu (ablution) in the sequence Allah commands in Surah al-Ma\'idah (5:6):',
    directionLabel: 'First → Last',
    items: [
      { text: 'Washing the Face', detail: 'Step 1 of Fard' },
      { text: 'Washing Arms up to Elbows', detail: 'Step 2 of Fard' },
      { text: 'Wiping Over the Head', detail: 'Step 3 of Fard' },
      { text: 'Washing Feet up to Ankles', detail: 'Step 4 of Fard' }
    ],
    explanation: 'Surah al-Ma\'idah (5:6) gives the exact order: face, arms to elbows, wiping the head, and feet to ankles.'
  },
  {
    id: 'ch13',
    category: 'Hadith Masters',
    prompt: 'Order these towering Sunni scholars by their year of passing from EARLIEST to LATEST:',
    directionLabel: 'Earliest → Latest',
    items: [
      { text: 'Imam al-Bukhari (RH)', detail: 'Passed 256 AH' },
      { text: 'Imam al-Ghazali (RH)', detail: 'Passed 505 AH' },
      { text: 'Imam al-Nawawi (RH)', detail: 'Passed 676 AH' },
      { text: 'Imam Ibn Hajar al-Asqalani (RH)', detail: 'Passed 852 AH' }
    ],
    explanation: 'Bukhari (256 AH) → Ghazali (505 AH) → Nawawi (676 AH) → Ibn Hajar, author of Fath al-Bari (852 AH).'
  },
  {
    id: 'ch14',
    category: 'Prophet Ibrahim (AS)',
    prompt: 'Order these events in the life of Prophet Ibrahim (AS) from EARLIEST to LATEST:',
    directionLabel: 'Earliest → Latest',
    items: [
      { text: 'Saved from Nimrod\'s Fire', detail: 'Youth in Iraq' },
      { text: 'Settling Hajar & Baby Isma\'il in Makkah', detail: 'Well of Zamzam springs' },
      { text: 'Test of the Great Sacrifice', detail: 'Ransomed with a mighty ram' },
      { text: 'Raising the Foundations of the Ka\'bah', detail: 'Together with Isma\'il (AS)' }
    ],
    explanation: 'Ibrahim (AS) survived the fire in youth, brought Hajar and infant Isma\'il to Makkah, passed the sacrifice trial, and raised the Ka\'bah with grown Isma\'il (AS).'
  },
  {
    id: 'ch15',
    category: 'Seerah Migrations',
    prompt: 'Order these key locations in the life of the Prophet ﷺ from EARLIEST milestone to LATEST:',
    directionLabel: 'Earliest → Latest',
    items: [
      { text: 'Makkah (Birth & Early Da\'wah)', detail: '570–622 CE' },
      { text: 'At-Ta\'if (Journey of Mercy)', detail: '~619 CE' },
      { text: 'Quba (First Masjid Built)', detail: '1 AH / 622 CE' },
      { text: 'Madinah (Al-Masjid an-Nabawi)', detail: '1–11 AH' }
    ],
    explanation: 'After early Makkah and the difficult visit to Ta\'if, the Prophet ﷺ arrived at Quba on the outskirts of Madinah before entering the city.'
  },
  {
    id: 'ch16',
    category: 'Islamic Capitals',
    prompt: 'Order these historic cities by when each first became a Caliphate capital from EARLIEST to LATEST:',
    directionLabel: 'Earliest → Latest',
    items: [
      { text: 'Madinah', detail: 'Prophetic & Rashidun Era' },
      { text: 'Damascus', detail: 'Umayyad Era (661 CE)' },
      { text: 'Baghdad', detail: 'Abbasid Era (762 CE)' },
      { text: 'Istanbul (Constantinople)', detail: 'Ottoman Era (1453 CE)' }
    ],
    explanation: 'The center of governance moved historically across Madinah → Damascus → Baghdad → Istanbul.'
  },
  {
    id: 'ch17',
    category: 'Surahs by Length',
    prompt: 'Order these Surahs from SHORTEST (fewest ayahs) to LONGEST (most ayahs):',
    directionLabel: 'Shortest → Longest',
    items: [
      { text: 'Surah al-Kawthar', detail: '3 Ayahs' },
      { text: 'Surah al-Fatihah', detail: '7 Ayahs' },
      { text: 'Surah al-Mulk', detail: '30 Ayahs' },
      { text: 'Surah Ya-Sin', detail: '83 Ayahs' }
    ],
    explanation: 'Al-Kawthar (3) → Al-Fatihah (7) → Al-Mulk (30) → Ya-Sin (83).'
  },
  {
    id: 'ch18',
    category: 'Golden Age Thinkers',
    prompt: 'Order these great Muslim scientists & scholars from EARLIEST to LATEST:',
    directionLabel: 'Earliest → Latest',
    items: [
      { text: 'Al-Khwarizmi (Algebra)', detail: 'c. 780–850 CE' },
      { text: 'Ibn al-Haytham (Optics)', detail: '965–1040 CE' },
      { text: 'Al-Jazari (Robotics/Clocks)', detail: '1136–1206 CE' },
      { text: 'Ibn Khaldun (Sociology)', detail: '1332–1406 CE' }
    ],
    explanation: 'Al-Khwarizmi (9th c.) → Ibn al-Haytham (10th–11th c.) → Al-Jazari (12th–13th c.) → Ibn Khaldun (14th c.).'
  }
];

export const SHOWDOWN_PROMPTS = [
  {
    id: 'sd01',
    category: 'Qur\'an',
    question: 'Which Surah is known as "Umm al-Kitab" (The Mother of the Book) and is recited in every rak\'ah of Salah?',
    options: ['Surah al-Baqarah', 'Surah al-Fatihah', 'Surah al-Ikhlas', 'Surah Ya-Sin'],
    correctIndex: 1,
    explanation: 'Surah al-Fatihah is called Umm al-Kitab and As-Sab\' al-Mathani (The Seven Oft-Repeated Verses).'
  },
  {
    id: 'sd02',
    category: 'Qur\'an',
    question: 'Which Surah begins WITHOUT "Bismillah ir-Rahman ir-Rahim"?',
    options: ['Surah al-Anfal', 'Surah at-Tawbah', 'Surah al-Kahf', 'Surah al-Naml'],
    correctIndex: 1,
    explanation: 'Surah at-Tawbah (#9) opens without the Basmalah, whereas Surah an-Naml (#27) contains it twice!'
  },
  {
    id: 'sd03',
    category: 'Qur\'an',
    question: 'Which Surah did the Prophet ﷺ say is equal in reward to one-third of the Qur\'an?',
    options: ['Surah al-Kafirun', 'Surah al-Falaq', 'Surah al-Ikhlas', 'Surah al-Qadr'],
    correctIndex: 2,
    explanation: 'Surah al-Ikhlas sums up pure Tawhid (Oneness of Allah), which represents one-third of the Qur\'an\'s core themes.'
  },
  {
    id: 'sd04',
    category: 'Prophets',
    question: 'Which Prophet was given the title "Kalimullah" because Allah spoke directly to him?',
    options: ['Prophet Ibrahim (AS)', 'Prophet Musa (AS)', 'Prophet Dawud (AS)', 'Prophet Isa (AS)'],
    correctIndex: 1,
    explanation: 'Allah spoke directly to Prophet Musa (AS) at Mount Tur, earning him the honorific Kalimullah.'
  },
  {
    id: 'sd05',
    category: 'Prophets',
    question: 'Which Prophet worked as a skilled ironworker, softened iron by Allah\'s leave, and received the Zabur?',
    options: ['Prophet Sulayman (AS)', 'Prophet Dawud (AS)', 'Prophet Idris (AS)', 'Prophet Zakariyya (AS)'],
    correctIndex: 1,
    explanation: 'Allah blessed Prophet Dawud (AS) with the Zabur, melodious praise echoed by mountains and birds, and mastery over iron.'
  },
  {
    id: 'sd06',
    category: 'Prophets',
    question: 'Which Prophet was swallowed by a great whale and called out: "La ilaha illa Anta, Subhanaka inni kuntu minaz-zalimin"?',
    options: ['Prophet Ayyub (AS)', 'Prophet Yunus (AS)', 'Prophet Ilyas (AS)', 'Prophet Shu\'ayb (AS)'],
    correctIndex: 1,
    explanation: 'Prophet Yunus (AS) turned to Allah in sincere repentance from inside the whale\'s belly and was saved.'
  },
  {
    id: 'sd07',
    category: 'Seerah',
    question: 'Who was the very first person to believe in the Prophethood of Muhammad ﷺ?',
    options: ['Abu Bakr as-Siddiq (RA)', 'Khadijah bint Khuwaylid (RA)', 'Ali ibn Abi Talib (RA)', 'Waraqah ibn Nawfal'],
    correctIndex: 1,
    explanation: 'Sayyidah Khadijah (RA) comforted the Prophet ﷺ after Cave Hira and immediately believed without hesitation.'
  },
  {
    id: 'sd08',
    category: 'Seerah',
    question: 'What was the name of the Prophet\'s ﷺ mother?',
    options: ['Aminah bint Wahb', 'Halimah as-Sa\'diyyah', 'Fatimah bint Asad', 'Barakah (Umm Ayman)'],
    correctIndex: 0,
    explanation: 'Aminah bint Wahb was his mother; Halimah as-Sa\'diyyah was his beloved foster mother in the desert.'
  },
  {
    id: 'sd09',
    category: 'Seerah',
    question: 'In whose house in Makkah did the early Muslims secretly gather to learn the Qur\'an during the first years of Islam?',
    options: ['Dar al-Nadwah', 'Dar al-Arqam', 'House of Abu Talib', 'House of Abbas'],
    correctIndex: 1,
    explanation: 'Dar al-Arqam, near Mount Safa, served as the quiet sanctuary where new Muslims learned directly from the Prophet ﷺ.'
  },
  {
    id: 'sd10',
    category: 'Seerah',
    question: 'Which uncle of the Prophet ﷺ was famously martyred at the Battle of Uhud and honored as "Sayyid ash-Shuhada"?',
    options: ['Abu Talib', 'Al-Abbas (RA)', 'Hamzah ibn Abd al-Muttalib (RA)', 'Ja\'far ibn Abi Talib (RA)'],
    correctIndex: 2,
    explanation: 'Hamzah (RA), the Lion of Allah, protected the Prophet ﷺ from the early Makkan days until his martyrdom at Uhud.'
  },
  {
    id: 'sd11',
    category: 'Companions',
    question: 'Which Companion is known as "Al-Faruq" — the one who distinguished truth from falsehood?',
    options: ['Abu Bakr (RA)', 'Umar ibn al-Khattab (RA)', 'Uthman ibn Affan (RA)', 'Ali ibn Abi Talib (RA)'],
    correctIndex: 1,
    explanation: 'Umar (RA)\'s conversion in Makkah gave Muslims the confidence to pray openly near the Ka\'bah.'
  },
  {
    id: 'sd12',
    category: 'Companions',
    question: 'Why was Uthman ibn Affan (RA) called "Dhun-Nurayn" (Possessor of Two Lights)?',
    options: ['He memorized two scripts', 'He married two daughters of the Prophet ﷺ', 'He funded two armies', 'He led two prayers in Quds'],
    correctIndex: 1,
    explanation: 'Uthman (RA) married Ruqayyah (RA) and later, after she passed away, Umm Kulthum (RA), both daughters of the Prophet ﷺ.'
  },
  {
    id: 'sd13',
    category: 'Companions',
    question: 'Which Companion narrated the highest number of Hadith (over 5,300 narrations) due to staying close to the Prophet ﷺ as one of Ahl as-Suffah?',
    options: ['Anas ibn Malik (RA)', 'Abu Hurayrah (RA)', 'Abdullah ibn Umar (RA)', 'Jabir ibn Abdullah (RA)'],
    correctIndex: 1,
    explanation: 'Abu Hurayrah (RA) dedicated himself fully to memorizing the Prophet\'s ﷺ words in Madinah.'
  },
  {
    id: 'sd14',
    category: 'Sahabiyyat',
    question: 'Which Mother of the Believers was one of the greatest Sunni scholars of Fiqh, Hadith, poetry, and medicine?',
    options: ['Hafsah bint Umar (RA)', 'Aishah bint Abi Bakr (RA)', 'Zaynab bint Jahsh (RA)', 'Juwayriyyah (RA)'],
    correctIndex: 1,
    explanation: 'Even senior Companions turned to Sayyidah Aishah (RA) to resolve difficult questions of fiqh and Prophetic practice.'
  },
  {
    id: 'sd15',
    category: 'Companions',
    question: 'What was the Prophet\'s ﷺ cherished title for Abu Ubaydah ibn al-Jarrah (RA)?',
    options: ['Sword of Allah', 'Trustworthy Custodian (Amin) of this Ummah', 'Lion of the Desert', 'Secretary of Revelation'],
    correctIndex: 1,
    explanation: 'The Prophet ﷺ held Abu Ubaydah\'s (RA) hand and said: "Every nation has a trustworthy custodian, and ours is Abu Ubaydah."'
  },
  {
    id: 'sd16',
    category: 'Scholars',
    question: 'Which of the Four Sunni Imams compiled "Al-Muwatta", one of the earliest surviving books of Hadith and Fiqh?',
    options: ['Imam Abu Hanifah (RH)', 'Imam Malik ibn Anas (RH)', 'Imam al-Shafi\'i (RH)', 'Imam Ahmad ibn Hanbal (RH)'],
    correctIndex: 1,
    explanation: 'Imam Malik (RH), the scholar of Madinah, spent forty years refining Al-Muwatta ("The Well-Trodden Path").'
  },
  {
    id: 'sd17',
    category: 'Scholars',
    question: 'Which scholar authored "Al-Risalah", the pioneering foundational text on Usul al-Fiqh (principles of Islamic jurisprudence)?',
    options: ['Imam al-Shafi\'i (RH)', 'Imam al-Ghazali (RH)', 'Imam Muslim (RH)', 'Imam at-Tirmidhi (RH)'],
    correctIndex: 0,
    explanation: 'Imam Muhammad ibn Idris al-Shafi\'i (RH) systematized how legal rulings are derived from Qur\'an, Sunnah, Ijma\', and Qiyas.'
  },
  {
    id: 'sd18',
    category: 'Scholars',
    question: 'Who compiled the massive hadith encyclopedia known as "Al-Musnad" (containing ~27,000 narrations)?',
    options: ['Imam Abu Dawud (RH)', 'Imam Ahmad ibn Hanbal (RH)', 'Imam al-Nasa\'i (RH)', 'Imam Ibn Majah (RH)'],
    correctIndex: 1,
    explanation: 'Imam Ahmad ibn Hanbal (RH) famously stood firm during the Mihnah and compiled the vast Musnad.'
  },
  {
    id: 'sd19',
    category: 'Scholars',
    question: 'Which great scholar authored "Ihya Ulum ad-Din" (The Revival of the Religious Sciences)?',
    options: ['Imam al-Ghazali (RH)', 'Imam al-Qurtubi (RH)', 'Ibn Kathir (RH)', 'Al-Tahawi (RH)'],
    correctIndex: 0,
    explanation: 'Hujjat al-Islam Abu Hamid al-Ghazali (RH) wove outward fiqh together with inward sincerity and purification of the heart.'
  },
  {
    id: 'sd20',
    category: 'Pillars & Worship',
    question: 'Which obligatory pillar of Islam is due once a year when one\'s savings stay above the Nisab threshold for a full lunar year?',
    options: ['Sadaqah al-Fitr', 'Zakat', 'Kaffarah', 'Ushr'],
    correctIndex: 1,
    explanation: 'Zakat purifies wealth (typically 2.5% on qualifying savings held for a hawl) and uplifts those in need.'
  },
  {
    id: 'sd21',
    category: 'Pillars & Worship',
    question: 'During which blessed night in the last ten nights of Ramadan is worship "better than a thousand months"?',
    options: ['Laylat al-Bara\'ah', 'Laylat al-Qadr', 'Yawm al-Ashura', 'Night of Eid'],
    correctIndex: 1,
    explanation: 'Surah al-Qadr tells us Laylat al-Qadr is better than 1,000 months — over 83 years of worship.'
  },
  {
    id: 'sd22',
    category: 'Masajid & Muslim World',
    question: 'Which masjid in Madinah was the VERY FIRST mosque built in Islamic history upon the Prophet\'s ﷺ arrival?',
    options: ['Masjid al-Qiblatayn', 'Masjid Quba', 'Masjid al-Ghamamah', 'Al-Masjid an-Nabawi'],
    correctIndex: 1,
    explanation: 'The Prophet ﷺ helped lay the foundation stones of Masjid Quba with his own hands on arriving in Madinah.'
  },
  {
    id: 'sd23',
    category: 'Masajid & Muslim World',
    question: 'Which historic masjid in Cordoba, Spain is celebrated for its iconic double-tiered red-and-white horseshoe arches?',
    options: ['Alhambra', 'Great Mosque of Cordoba (Mezquita)', 'Al-Azhar Mosque', 'Qutubiyya Mosque'],
    correctIndex: 1,
    explanation: 'Begun in 784 CE under Abd al-Rahman I, the Great Mosque of Cordoba remains a masterpiece of Umayyad architecture.'
  },
  {
    id: 'sd24',
    category: 'Masajid & Muslim World',
    question: 'Before Allah commanded Muslims to face the Ka\'bah in Makkah, which sacred sanctuary was the first Qiblah for prayer?',
    options: ['Masjid Quba', 'Al-Masjid al-Aqsa (Al-Quds)', 'Cave Hira', 'Mount Arafah'],
    correctIndex: 1,
    explanation: 'Muslims prayed toward Al-Masjid al-Aqsa in Jerusalem for roughly 16–17 months in Madinah before the Qiblah turned to Makkah.'
  },
  {
    id: 'sd25',
    category: 'Masajid & Muslim World',
    question: 'Which country today is home to the world\'s largest Muslim population?',
    options: ['Pakistan', 'Egypt', 'Indonesia', 'Bangladesh'],
    correctIndex: 2,
    explanation: 'Indonesia is home to over 240 million Muslims, making up the largest single Muslim-majority nation on earth.'
  },
  {
    id: 'sd26',
    category: 'Qur\'an',
    question: 'Which Surah is named after a metal and mentions its immense strength and benefits for humanity?',
    options: ['Surah an-Nahl', 'Surah al-Hadid (The Iron)', 'Surah al-Ankabut', 'Surah al-Qalam'],
    correctIndex: 1,
    explanation: 'Surah al-Hadid (#57) highlights iron ("We sent down iron, in which is strong material and many benefits for mankind").'
  },
  {
    id: 'sd27',
    category: 'Qur\'an',
    question: 'Which prophet\'s story occupies almost an entire Surah described by Allah as "Ahsan al-Qasas" (the best of stories)?',
    options: ['Prophet Yusuf (AS)', 'Prophet Sulayman (AS)', 'Prophet Nuh (AS)', 'Prophet Maryam\'s son Isa (AS)'],
    correctIndex: 0,
    explanation: 'Surah Yusuf (#12) unfolds the full dramatic story of patience, forgiveness, and Allah\'s subtle planning.'
  },
  {
    id: 'sd28',
    category: 'Qur\'an',
    question: 'Which famous verse in Surah al-Baqarah describes Allah\'s supreme knowledge, life, and sovereignty over the heavens and earth?',
    options: ['Ayat an-Nur', 'Ayat al-Kursi', 'Ayat al-Dayn', 'Ayat al-Birr'],
    correctIndex: 1,
    explanation: 'Ayat al-Kursi (2:255) was called by the Prophet ﷺ the greatest verse in the Book of Allah.'
  },
  {
    id: 'sd29',
    category: 'Companions',
    question: 'Which young Companion answered the call to memorize Syriac/Hebrew letters and learned it in just half a month?',
    options: ['Zayd ibn Thabit (RA)', 'Abdullah ibn Amr (RA)', 'Ibn Abbas (RA)', 'Mu\'adh ibn Jabal (RA)'],
    correctIndex: 0,
    explanation: 'Zayd ibn Thabit (RA) was gifted with languages and became the Prophet\'s ﷺ trusted scribe and translator.'
  },
  {
    id: 'sd30',
    category: 'Companions',
    question: 'Which cousin of the Prophet ﷺ was prayed over with: "O Allah, teach him the Book and deep understanding of the religion (ta\'wil)"?',
    options: ['Ja\'far ibn Abi Talib (RA)', 'Abdullah ibn Abbas (RA)', 'Aqil ibn Abi Talib', 'Abu Sufyan ibn al-Harith (RA)'],
    correctIndex: 1,
    explanation: 'Abdullah ibn Abbas (RA) grew to become known as "Hibr al-Ummah" and "Tarjuman al-Qur\'an" (Interpreter of the Qur\'an).'
  },
  {
    id: 'sd31',
    category: 'Seerah',
    question: 'What was the name of the pre-Islamic pact in Makkah to defend the oppressed that the Prophet ﷺ praised even after prophethood?',
    options: ['Hilf al-Fudul', 'Bay\'at ar-Ridwan', 'Treaty of Najran', 'Pact of Aqabah'],
    correctIndex: 0,
    explanation: 'The Prophet ﷺ said he loved witnessing Hilf al-Fudul more than red camels, and would still answer such a call for justice.'
  },
  {
    id: 'sd32',
    category: 'Seerah',
    question: 'Which kind foster mother raised the infant Prophet ﷺ among Banu Sa\'d in the clean desert air?',
    options: ['Thuwaybah', 'Halimah as-Sa\'diyyah', 'Umm Salamah', 'Safiyyah'],
    correctIndex: 1,
    explanation: 'Halimah as-Sa\'diyyah saw immense barakah enter her home from the moment she took the young orphan Muhammad ﷺ.'
  },
  {
    id: 'sd33',
    category: 'Pillars & Adab',
    question: 'Which fast does the Prophet ﷺ encourage on the 10th of Muharram (along with the 9th), thanking Allah for saving Musa (AS)?',
    options: ['Day of Arafah', 'Day of Ashura', 'Six days of Shawwal', 'Ayyam al-Bid'],
    correctIndex: 1,
    explanation: 'Fasting Ashura (10 Muharram) expiates the minor sins of the previous year, and Muslims add the 9th to follow the Sunnah.'
  },
  {
    id: 'sd34',
    category: 'Pillars & Adab',
    question: 'What special prayer is performed on Eid morning in congregation without an Adhan or Iqamah?',
    options: ['Salat al-Istisqa', 'Salat al-Eid', 'Salat al-Kusuf', 'Salat ad-Duha'],
    correctIndex: 1,
    explanation: 'Salat al-Eid consists of two raka\'at with extra takbirat, followed by the khutbah, without Adhan or Iqamah.'
  },
  {
    id: 'sd35',
    category: 'Islamic History',
    question: 'Which famous library and center of Islamic scholarship in Cairo was founded in 970 CE and became a historic pillar of Sunni education?',
    options: ['Al-Azhar', 'Al-Nizamiyya', 'Al-Mustansiriya', 'Deoband'],
    correctIndex: 0,
    explanation: 'Al-Azhar Mosque and University in Cairo has educated generations of Sunni jurists, Qur\'an reciters, and scholars for over a millennium.'
  },
  {
    id: 'sd36',
    category: 'Islamic History',
    question: 'Which 14th-century scholar wrote the beloved commentary "Tafsir al-Qur\'an al-Azim", better known simply as Tafsir Ibn Kathir?',
    options: ['Imam al-Qurtubi (RH)', 'Imam Ibn Kathir (RH)', 'Imam at-Tabari (RH)', 'Imam al-Baghawi (RH)'],
    correctIndex: 1,
    explanation: 'Hafiz Isma\'il Ibn Kathir (RH) of Damascus emphasized explaining the Qur\'an with the Qur\'an, authentic Sunnah, and Companion sayings.'
  },
  {
    id: 'sd37',
    category: 'Golden Age',
    question: 'Which 11th-century polymath calculated the Earth\'s radius with astonishing accuracy using a mountain and trigonometry in India?',
    options: ['Abu Rayhan al-Biruni', 'Al-Khwarizmi', 'Ibn Yunus', 'Ulugh Beg'],
    correctIndex: 0,
    explanation: 'Al-Biruni measured a mountain\'s height and horizon dip angle, calculating Earth\'s radius within ~1% of modern values.'
  },
  {
    id: 'sd38',
    category: 'Golden Age',
    question: 'Which medical encyclopedia by Ibn Sina (Avicenna) remained a standard medical textbook in both Muslim lands and Europe for centuries?',
    options: ['Al-Hawi', 'Al-Qanun fi at-Tibb (The Canon of Medicine)', 'Al-Tasrif', 'Kitab al-Shifa'],
    correctIndex: 1,
    explanation: 'Completed around 1025 CE, Al-Qanun systematized anatomy, clinical trials, and pharmacology.'
  },
  {
    id: 'sd39',
    category: 'Companions',
    question: 'Who was the Prophet\'s ﷺ young servant for 10 years who said the Prophet ﷺ never once scolded him or asked "Why did you do that?"?',
    options: ['Abdullah ibn Mas\'ud (RA)', 'Anas ibn Malik (RA)', 'Usamah ibn Zayd (RA)', 'Mu\'adh ibn Jabal (RA)'],
    correctIndex: 1,
    explanation: 'Anas ibn Malik (RA) entered the Prophet\'s ﷺ household as a boy of ten and witnessed his gentle character daily.'
  },
  {
    id: 'sd40',
    category: 'Companions',
    question: 'Which Companion was the first to recite the Qur\'an aloud publicly in front of Quraysh near the Ka\'bah?',
    options: ['Abu Dharr al-Ghifari (RA)', 'Abdullah ibn Mas\'ud (RA)', 'Sa\'d ibn Abi Waqqas (RA)', 'Uthman ibn Maz\'un (RA)'],
    correctIndex: 1,
    explanation: 'Abdullah ibn Mas\'ud (RA), small in build yet fearless in faith, stood at Maqam Ibrahim and recited Surah ar-Rahman aloud.'
  },
  {
    id: 'sd41',
    category: 'Prophets',
    question: 'Which Prophet was granted wisdom and mastery over wind, birds, and armies of jinn while thanking Allah for His favor?',
    options: ['Prophet Yusuf (AS)', 'Prophet Sulayman (AS)', 'Prophet Yahya (AS)', 'Prophet Harun (AS)'],
    correctIndex: 1,
    explanation: 'Prophet Sulayman (AS) understood the speech of birds and even the ant\'s warning to its colony in the valley.'
  },
  {
    id: 'sd42',
    category: 'Prophets',
    question: 'When Prophet Ayyub (AS) faced years of severe illness and loss, what quality made him a timeless example in the Qur\'an?',
    options: ['His royal army', 'His steadfast patience (Sabr)', 'His ship-building', 'His mountain fortress'],
    correctIndex: 1,
    explanation: 'Allah praised Prophet Ayyub (AS) in Surah Sad: "Indeed, We found him patient. An excellent servant!"'
  },
  {
    id: 'sd43',
    category: 'Aqidah & Sunnah',
    question: 'What are the six pillars of Iman (Faith) taught in the famous Hadith of Jibril (AS)?',
    options: [
      'Allah, Angels, Books, Messengers, Last Day, Divine Decree (Qadar)',
      'Shahadah, Salah, Zakat, Sawm, Hajj, Sadaqah',
      'Fajr, Dhuhr, Asr, Maghrib, Isha, Witr',
      'Qur\'an, Sunnah, Ijma\', Qiyas, Adab, Ihsan'
    ],
    correctIndex: 0,
    explanation: 'Iman is belief in Allah, His angels, His revealed Books, His Messengers, the Last Day, and Qadar (good and bad).'
  },
  {
    id: 'sd44',
    category: 'Aqidah & Sunnah',
    question: 'How did the Prophet ﷺ define "Ihsan" (spiritual excellence) in the Hadith of Jibril (AS)?',
    options: [
      'Memorizing ten thousand narrations',
      'Worshipping Allah as though you see Him, knowing He sees you',
      'Fasting every single day of the year',
      'Building a marble masjid'
    ],
    correctIndex: 1,
    explanation: '"To worship Allah as if you see Him, for though you do not see Him, surely He sees you."'
  },
  {
    id: 'sd45',
    category: 'Masajid & Muslim World',
    question: 'The magnificent red-brick Registan ensemble of three grand madrasas stands in which historic Silk Road city?',
    options: ['Baku', 'Samarkand', 'Konya', 'Shiraz'],
    correctIndex: 1,
    explanation: 'Samarkand\'s Registan Square showcases the Ulugh Beg, Sher-Dor, and Tilya-Kori madrasas from the Timurid Renaissance.'
  },
  {
    id: 'sd46',
    category: 'Masajid & Muslim World',
    question: 'Which white marble complex in Agra, India includes an adjoining sandstone masjid facing Makkah?',
    options: ['Badshahi Mosque', 'Taj Mahal complex', 'Faisal Mosque', 'Jama Masjid Delhi'],
    correctIndex: 1,
    explanation: 'Built in the 17th century under Shah Jahan, the Taj Mahal terrace is flanked on the west by a red sandstone mosque.'
  },
  {
    id: 'sd47',
    category: 'Qur\'an',
    question: 'Which companion\'s name appears explicitly in the Qur\'an (Surah al-Ahzab, 33:37)?',
    options: ['Abu Bakr (RA)', 'Zayd ibn Harithah (RA)', 'Bilal (RA)', 'Khalid ibn al-Walid (RA)'],
    correctIndex: 1,
    explanation: 'Zayd ibn Harithah (RA), once the Prophet\'s ﷺ beloved freedman and adoptive ward, is the only Companion named directly in the Qur\'an.'
  },
  {
    id: 'sd48',
    category: 'Sahabiyyat',
    question: 'Which Mother of the Believers kept the earliest compiled pages (suhuf) of the Qur\'an safely after the passing of Umar (RA)?',
    options: ['Hafsah bint Umar (RA)', 'Sawdah bint Zam\'ah (RA)', 'Umm Habibah (RA)', 'Maymunah (RA)'],
    correctIndex: 0,
    explanation: 'Sayyidah Hafsah bint Umar (RA) guarded the master copy entrusted from Abu Bakr (RA) until Uthman (RA) requested it for copying.'
  }
];
