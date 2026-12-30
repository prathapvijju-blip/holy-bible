    /**
     * COMPLETE 66 CANONICAL BOOKS REGISTRY (39 OT + 27 NT)
     * Mapped to open-source Telugu Bible JSON filenames (aruljohn/Bible-telugu)
     * so every single book and chapter loads authentically and caches offline.
     */
    const BOOKS_66 = [
      // OLD TESTAMENT (1 - 39)
      { id: 1, t: 'OT', te: 'ఆదికాండము', en: 'Genesis', ch: 50 },
      { id: 2, t: 'OT', te: 'నిర్గమకాండము', en: 'Exodus', ch: 40 },
      { id: 3, t: 'OT', te: 'లేవీయకాండము', en: 'Leviticus', ch: 27 },
      { id: 4, t: 'OT', te: 'సంఖ్యాకాండము', en: 'Numbers', ch: 36 },
      { id: 5, t: 'OT', te: 'ద్వితీయోపదేశకాండము', en: 'Deuteronomy', ch: 34 },
      { id: 6, t: 'OT', te: 'యెహోషువ', en: 'Joshua', ch: 24 },
      { id: 7, t: 'OT', te: 'న్యాయాధిపతులు', en: 'Judges', ch: 21 },
      { id: 8, t: 'OT', te: 'రూతు', en: 'Ruth', ch: 4 },
      { id: 9, t: 'OT', te: '1 సమూయేలు', en: '1 Samuel', ch: 31 },
      { id: 10, t: 'OT', te: '2 సమూయేలు', en: '2 Samuel', ch: 24 },
      { id: 11, t: 'OT', te: '1 రాజులు', en: '1 Kings', ch: 22 },
      { id: 12, t: 'OT', te: '2 రాజులు', en: '2 Kings', ch: 25 },
      { id: 13, t: 'OT', te: '1 దినవృత్తాంతములు', en: '1 Chronicles', ch: 29 },
      { id: 14, t: 'OT', te: '2 దినవృత్తాంతములు', en: '2 Chronicles', ch: 36 },
      { id: 15, t: 'OT', te: 'ఎజ్రా', en: 'Ezra', ch: 10 },
      { id: 16, t: 'OT', te: 'నెహెమ్యా', en: 'Nehemiah', ch: 13 },
      { id: 17, t: 'OT', te: 'ఎస్తేరు', en: 'Esther', ch: 10 },
      { id: 18, t: 'OT', te: 'యోబు', en: 'Job', ch: 42 },
      { id: 19, t: 'OT', te: 'కీర్తనల గ్రంథము', en: 'Psalms', ch: 150 },
      { id: 20, t: 'OT', te: 'సామెతలు', en: 'Proverbs', ch: 31 },
      { id: 21, t: 'OT', te: 'ప్రసంగి', en: 'Ecclesiastes', ch: 12 },
      { id: 22, t: 'OT', te: 'పరమగీతము', en: 'Song of Solomon', ch: 8 },
      { id: 23, t: 'OT', te: 'యెషయా', en: 'Isaiah', ch: 66 },
      { id: 24, t: 'OT', te: 'యిర్మీయా', en: 'Jeremiah', ch: 52 },
      { id: 25, t: 'OT', te: 'విలాపవాక్యములు', en: 'Lamentations', ch: 5 },
      { id: 26, t: 'OT', te: 'యెహెజ్కేలు', en: 'Ezekiel', ch: 48 },
      { id: 27, t: 'OT', te: 'దానియేలు', en: 'Daniel', ch: 12 },
      { id: 28, t: 'OT', te: 'హోషేయ', en: 'Hosea', ch: 14 },
      { id: 29, t: 'OT', te: 'యోవేలు', en: 'Joel', ch: 3 },
      { id: 30, t: 'OT', te: 'ఆమోసు', en: 'Amos', ch: 9 },
      { id: 31, t: 'OT', te: 'ఓబద్యా', en: 'Obadiah', ch: 1 },
      { id: 32, t: 'OT', te: 'యోనా', en: 'Jonah', ch: 4 },
      { id: 33, t: 'OT', te: 'మీకా', en: 'Micah', ch: 7 },
      { id: 34, t: 'OT', te: 'నహూము', en: 'Nahum', ch: 3 },
      { id: 35, t: 'OT', te: 'హబక్కూకు', en: 'Habakkuk', ch: 3 },
      { id: 36, t: 'OT', te: 'జెఫన్యా', en: 'Zephaniah', ch: 3 },
      { id: 37, t: 'OT', te: 'హగ్గయి', en: 'Haggai', ch: 2 },
      { id: 38, t: 'OT', te: 'జెకర్యా', en: 'Zechariah', ch: 14 },
      { id: 39, t: 'OT', te: 'మలాకీ', en: 'Malachi', ch: 4 },
      // NEW TESTAMENT (40 - 66)
      { id: 40, t: 'NT', te: 'మత్తయి సువార్త', en: 'Matthew', ch: 28 },
      { id: 41, t: 'NT', te: 'మార్కు సువార్త', en: 'Mark', ch: 16 },
      { id: 42, t: 'NT', te: 'లూకా సువార్త', en: 'Luke', ch: 24 },
      { id: 43, t: 'NT', te: 'యోహాను సువార్త', en: 'John', ch: 21 },
      { id: 44, t: 'NT', te: 'అపొస్తలుల కార్యములు', en: 'Acts', ch: 28 },
      { id: 45, t: 'NT', te: 'రోమీయులకు', en: 'Romans', ch: 16 },
      { id: 46, t: 'NT', te: '1 కొరింథీయులకు', en: '1 Corinthians', ch: 16 },
      { id: 47, t: 'NT', te: '2 కొరింథీయులకు', en: '2 Corinthians', ch: 13 },
      { id: 48, t: 'NT', te: 'గలతీయులకు', en: 'Galatians', ch: 6 },
      { id: 49, t: 'NT', te: 'ఎఫెసీయులకు', en: 'Ephesians', ch: 6 },
      { id: 50, t: 'NT', te: 'ఫిలిప్పీయులకు', en: 'Philippians', ch: 4 },
      { id: 51, t: 'NT', te: 'కొలొస్సయులకు', en: 'Colossians', ch: 4 },
      { id: 52, t: 'NT', te: '1 థెస్సలొనీకయులకు', en: '1 Thessalonians', ch: 5 },
      { id: 53, t: 'NT', te: '2 థెస్సలొనీకయులకు', en: '2 Thessalonians', ch: 3 },
      { id: 54, t: 'NT', te: '1 తిమోతికి', en: '1 Timothy', ch: 6 },
      { id: 55, t: 'NT', te: '2 తిమోతికి', en: '2 Timothy', ch: 4 },
      { id: 56, t: 'NT', te: 'తీతుకు', en: 'Titus', ch: 3 },
      { id: 57, t: 'NT', te: 'ఫిలేమోనుకు', en: 'Philemon', ch: 1 },
      { id: 58, t: 'NT', te: 'హెబ్రీయులకు', en: 'Hebrews', ch: 13 },
      { id: 59, t: 'NT', te: 'యాకోబు', en: 'James', ch: 5 },
      { id: 60, t: 'NT', te: '1 పేతురు', en: '1 Peter', ch: 5 },
      { id: 61, t: 'NT', te: '2 పేతురు', en: '2 Peter', ch: 3 },
      { id: 62, t: 'NT', te: '1 యోహాను', en: '1 John', ch: 5 },
      { id: 63, t: 'NT', te: '2 యోహాను', en: '2 John', ch: 1 },
      { id: 64, t: 'NT', te: '3 యోహాను', en: '3 John', ch: 1 },
      { id: 65, t: 'NT', te: 'యూదా', en: 'Jude', ch: 1 },
      { id: 66, t: 'NT', te: 'ప్రకటన గ్రంథము', en: 'Revelation', ch: 22 }
    ];

    // Curated Daily Verses Pool (Authentic Telugu & English KJV Bible Text)
    const DAILY_VERSES_POOL = [
      {
        bookId: 43, ch: 3, v: 16, img: './images/cross.jpg',
        ref: 'యోహాను సువార్త 3:16', refEn: 'John 3:16',
        text: 'దేవుడు లోకమును ఎంతో ప్రేమించెను. కాగా ఆయన తన అద్వితీయకుమారునిగా పుట్టిన వానియందు విశ్వాసముంచు ప్రతివాడును నశింపక నిత్యజీవము పొందునట్లు ఆయనను అనుగ్రహించెను.',
        en: 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.'
      },
      {
        bookId: 19, ch: 23, v: 1, img: './images/shepherd.jpg',
        ref: 'కీర్తనల గ్రంథము 23:1', refEn: 'Psalms 23:1',
        text: 'యెహోవా నా కాపరి నాకు లేమి కలుగదు.',
        en: 'The LORD is my shepherd; I shall not want.'
      },
      {
        bookId: 50, ch: 4, v: 13, img: './images/sunrise.jpg',
        ref: 'ఫిలిప్పీయులకు 4:13', refEn: 'Philippians 4:13',
        text: 'నన్ను బలపరచువానియందే నేను సమస్తమును చేయగలను.',
        en: 'I can do all things through Christ which strengtheneth me.'
      },
      {
        bookId: 20, ch: 3, v: 5, img: './images/kingdom.jpg',
        ref: 'సామెతలు 3:5', refEn: 'Proverbs 3:5',
        text: 'నీ స్వబుద్ధిని ఆధారము చేసికొనక నీ పూర్ణహృదయముతో యెహోవాయందు నమ్మకముంచుము.',
        en: 'Trust in the LORD with all thine heart; and lean not unto thine own understanding.'
      },
      {
        bookId: 23, ch: 41, v: 10, img: './images/exodus.jpg',
        ref: 'యెషయా 41:10', refEn: 'Isaiah 41:10',
        text: 'నీవు భయపడకుము నేను నీకు తోడైయున్నాను దిగులుపడకుము నేను నీ దేవుడనై యున్నాను నేను నిన్ను బలపరతును నీకు సహాయము చేయువాడను నేనే.',
        en: 'Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee.'
      },
      {
        bookId: 45, ch: 8, v: 28, img: './images/sermon.jpg',
        ref: 'రోమీయులకు 8:28', refEn: 'Romans 8:28',
        text: 'దేవుని ప్రేమించువారికి, అనగా ఆయన సంకల్పముచొప్పున పిలువబడినవారికి, మేలు కలుగుటకై సమస్తమును సమకూడి జరుగుచున్నవని యెరుగుదుము.',
        en: 'And we know that all things work together for good to them that love God, to them who are the called according to his purpose.'
      },
      {
        bookId: 19, ch: 119, v: 105, img: './images/creation.jpg',
        ref: 'కీర్తనల గ్రంథము 119:105', refEn: 'Psalms 119:105',
        text: 'నీ వాక్యము నా పాదములకు దీపమును నా త్రోవకు వెలుగునై యున్నది.',
        en: 'Thy word is a lamp unto my feet, and a light unto my path.'
      }
    ];

    function safeJsonParse(raw, fallback) {
      if (!raw) return fallback;
      try {
        return JSON.parse(raw);
      } catch (e) {
        return fallback;
      }
    }

    function safeStorageSet(key, value) {
      try {
        localStorage.setItem(key, value);
        return true;
      } catch (e) {
        console.warn('localStorage write skipped:', key, e.message);
        return false;
      }
    }

    function escapeHtml(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function formatVerseRange(verseObjs) {
      if (!verseObjs.length) return '';
      const nums = verseObjs.map((v) => v.verse).sort((a, b) => a - b);
      const ranges = [];
      let start = nums[0];
      let end = nums[0];
      for (let i = 1; i < nums.length; i++) {
        if (nums[i] === end + 1) {
          end = nums[i];
        } else {
          ranges.push(start === end ? `${start}` : `${start}-${end}`);
          start = end = nums[i];
        }
      }
      ranges.push(start === end ? `${start}` : `${start}-${end}`);
      return ranges.join(', ');
    }

    const DAILY_ENCOURAGEMENTS_POOL = [
      {
        te: '"నీ వాక్యము నా పాదములకు దీపమును నా త్రోవకు వెలుగునై యున్నది." (కీర్తనలు 119:105). ప్రతిరోజూ ప్రార్థనపూర్వకంగా దేవుని వాక్యమును ధ్యానించుట ద్వారా మన కుటుంబములకు ఆశీర్వాదము కలుగును.',
        en: '"Thy word is a lamp unto my feet, and a light unto my path." (Psalms 119:105). Meditating on God\'s Word prayerfully every day brings peace and blessing to our families.'
      },
      {
        te: '"యెహోవా నా కాపరి; నాకు లేమి కలుగదు." (కీర్తనలు 23:1). ప్రతి పరిస్థితిలోనూ దేవుడు మనలను తన ప్రేమతో నడిపించును.',
        en: '"The LORD is my shepherd; I shall not want." (Psalms 23:1). In every season of life, God faithfully guides and provides for us.'
      },
      {
        te: '"సమస్త బుద్ధికి మించిన దేవుని సమాధానము మీ హృదయములకును మీ తలంపులకును కావలియుండును." (ఫిలిప్పీయులకు 4:7). చింత లేకుండా ప్రార్థనతో దేవునియందు విశ్రమించండి.',
        en: '"The peace of God, which passeth all understanding, shall keep your hearts and minds." (Philippians 4:7). Rest in prayer and trust Him today.'
      },
      {
        te: '"నీ భారము యెహోవామీద మోపుము; ఆయనే నిన్ను ఆదుకొనును." (కీర్తనలు 55:22). మన కష్టములన్నిటిలో ఆయన మనకు తోడుగా ఉన్నాడు.',
        en: '"Cast thy burden upon the LORD, and he shall sustain thee." (Psalms 55:22). You never walk alone—His strength holds you up.'
      },
      {
        te: '"నా కృప నీకు చాలును; బలహీనతయందు నా శక్తి పరిపూర్ణమగుచున్నది." (2 కొరింథీయులకు 12:9). నేడు దేవుని కృప మీకు నూతన బలమునిచ్చును.',
        en: '"My grace is sufficient for thee: for my strength is made perfect in weakness." (2 Corinthians 12:9). May His grace renew your strength today.'
      },
      {
        te: '"యెహోవా కొరకు ఎదురుచూచువారు నూతన బలము పొందుదురు." (యెషయా 40:31). సహనముతో ప్రార్థనలో వేచియుండుట ఆశీర్వాదకరము.',
        en: '"They that wait upon the LORD shall renew their strength." (Isaiah 40:31). Patiently waiting on God in prayer brings fresh hope.'
      },
      {
        te: '"దేవుడు మనకు ఆశ్రయమును దుర్గమునై యున్నాడు; ఆపత్కాలములో ఆయన నమ్ముకొనదగిన సహాయకుడు." (కీర్తనలు 46:1). విశ్వాసముతో ముందుకు సాగండి.',
        en: '"God is our refuge and strength, a very present help in trouble." (Psalms 46:1). Step forward today with courage and faith.'
      },
      {
        te: '"నీ మార్గములన్నిటియందు ఆయనను ఒప్పుకొనుము; అప్పుడు ఆయన నీ త్రోవలను సరాళము చేయును." (సామెతలు 3:6). ప్రతి నిర్ణయములో దేవుని నడిపింపు కోరండి.',
        en: '"In all thy ways acknowledge him, and he shall direct thy paths." (Proverbs 3:6). Seek God’s guidance in every step today.'
      },
      {
        te: '"నేను మిమ్మును అనాథలుగా విడువను; మీ యొద్దకు వత్తును." (యోహాను 14:18). ప్రభువు ప్రేమ ఎల్లప్పుడూ మనకు తోడుగా ఉండును.',
        en: '"I will not leave you comfortless: I will come to you." (John 14:18). You are never forgotten by the Lord.'
      },
      {
        te: '"యెహోవా నా వెలుగును నా రక్షణయునై యున్నాడు; నేను ఎవరికి భయపడుదును?" (కీర్తనలు 27:1). నిర్భయముగా ఈ దినమును ఆరంభించండి.',
        en: '"The LORD is my light and my salvation; whom shall I fear?" (Psalms 27:1). Begin today with fearless peace.'
      },
      {
        te: '"మీరు చింతించుచున్న సమస్తమును ఆయనమీద వేయుడి; ఆయన మిమ్మును గూర్చి చింతించుచున్నాడు." (1 పేతురు 5:7). మీ భారమును ప్రార్థనలో అప్పగించండి.',
        en: '"Casting all your care upon him; for he careth for you." (1 Peter 5:7). Lay every worry at His feet today.'
      },
      {
        te: '"ప్రయాసపడి భారము మోసికొనుచున్న సమస్త జనులారా, నా యొద్దకు రండి; నేను మీకు విశ్రాంతి కలుగజేతును." (మత్తయి 11:28). యేసు సన్నిధిలో విశ్రాంతి పొందండి.',
        en: '"Come unto me, all ye that labour and are heavy laden, and I will give you rest." (Matthew 11:28). Find true rest in Jesus.'
      },
      {
        te: '"నన్ను బలపరచువానియందే నేను సమస్తమును చేయగలను." (ఫిలిప్పీయులకు 4:13). నేడు క్రీస్తు శక్తి మిమ్మును నడిపించును.',
        en: '"I can do all things through Christ which strengtheneth me." (Philippians 4:13). Walk in His strength today.'
      },
      {
        te: '"యెహోవా దయాళుడు; ఆయన కృప నిత్యము ఉండును." (కీర్తనలు 100:5). కృతజ్ఞతా హృదయముతో దేవుని స్తుతించండి.',
        en: '"The LORD is good; his mercy is everlasting." (Psalms 100:5). Give thanks to God with a grateful heart.'
      },
      {
        te: '"విశ్వాసము అనునది నిరీక్షింపబడువాటి యొక్క నిజస్వరూపము." (హెబ్రీయులకు 11:1). అసాధ్యమైన వాటిని సాధ్యము చేయు దేవునియందు నమ్మకముంచండి.',
        en: '"Now faith is the substance of things hoped for." (Hebrews 11:1). Trust the God who makes all things possible.'
      },
      {
        te: '"నేను నీకు తోడైయుండి నిన్ను కాపాడుదును." (ఆదికాండము 28:15). మీ కుటుంబమును దేవుడు కంటిపాపవలె కాపాడును.',
        en: '"Behold, I am with thee, and will keep thee in all places whither thou goest." (Genesis 28:15). God watches over your home.'
      },
      {
        te: '"యెహోవా యందు భయభక్తులు కలిగియుండుట జ్ఞానమునకు మూలము." (సామెతలు 9:10). దైవిక జ్ఞానముతో ఈ దినమును గడపండి.',
        en: '"The fear of the LORD is the beginning of wisdom." (Proverbs 9:10). Walk in wisdom and grace today.'
      },
      {
        te: '"మీ హృదయమును కలవరపడనీయకుడి; దేవునియందు విశ్వాసముంచుచున్నారు." (యోహాను 14:1). యేసు అనుగ్రహించు సమాధానము మీకు తోడైయుండును.',
        en: '"Let not your heart be troubled: ye believe in God." (John 14:1). Let His calm fill your heart today.'
      },
      {
        te: '"ఆకాశముకంటె భూమి ఎంత ఎత్తుగా ఉన్నదో, ఆయనయందు భయభక్తులు గలవారియెడల ఆయన కృప అంత అధికముగా ఉన్నది." (కీర్తనలు 103:11).',
        en: '"As the heaven is high above the earth, so great is his mercy toward them that fear him." (Psalms 103:11).'
      },
      {
        te: '"నీవు వెళ్లు ప్రతి స్థలమందును నీ దేవుడైన యెహోవా నీకు తోడైయుండును." (యెహోషువ 1:9). నిబ్బరము కలిగి ధైర్యముగా ఉండుము.',
        en: '"Be strong and of a good courage... for the LORD thy God is with thee." (Joshua 1:9).'
      },
      {
        te: '"దేవుడు ప్రేమాస్వరూపి; ప్రేమయందు నిలిచియుండువాడు దేవునియందు నిలిచియున్నాడు." (1 యోహాను 4:16). ప్రేమను పంచుదాము.',
        en: '"God is love; and he that dwelleth in love dwelleth in God." (1 John 4:16). Share His love today.'
      },
      {
        te: '"మీరు అడుగుడి, మీకు ఇయ్యబడును; వెదకుడి, మీకు దొరకును." (మత్తయి 7:7). ప్రార్థనకు జవాబిచ్చు దేవుడు మన తండ్రి.',
        en: '"Ask, and it shall be given you; seek, and ye shall find." (Matthew 7:7). Our Father hears every prayer.'
      },
      {
        te: '"యేసు క్రీస్తు నిన్న, నేడు, నిరంతరము ఏకరీతిగా ఉన్నాడు." (హెబ్రీయులకు 13:8). మార్పులేని ఆయన వాగ్దానములు మనకు ఆధారము.',
        en: '"Jesus Christ the same yesterday, and to day, and for ever." (Hebrews 13:8). Anchor your hope in His unchanging Word.'
      },
      {
        te: '"నీతిమంతుని ప్రార్థన మనఃపూర్వకమైనదై బహు బలము గలది." (యాకోబు 5:16). ప్రతిదినము ఇతరుల కొరకు ప్రార్థిద్దాము.',
        en: '"The effectual fervent prayer of a righteous man availeth much." (James 5:16). Lift others up in prayer today.'
      },
      {
        te: '"యెహోవా నాకు సహాయుడు, నేను భయపడను." (హెబ్రీయులకు 13:6). దేవుని సహాయము మీకు ఎల్లప్పుడూ తోడుగా ఉండును.',
        en: '"The Lord is my helper, and I will not fear." (Hebrews 13:6). Rely on His faithful help today.'
      },
      {
        te: '"భయపడకుము, నేను నీకు సహాయము చేయుదును." (యెషయా 41:13). దేవుడు మన కుడిచేతిని పట్టుకొని నడిపించును.',
        en: '"Fear not; I will help thee." (Isaiah 41:13). God holds your right hand and leads you forward.'
      },
      {
        te: '"సంతోషించుడి, సమాధానముగా ఉండుడి; ప్రేమయు సమాధానమునకు కర్తయగు దేవుడు మీకు తోడైయుండును." (2 కొరింథీయులకు 13:11).',
        en: '"Be of one mind, live in peace; and the God of love and peace shall be with you." (2 Corinthians 13:11).'
      },
      {
        te: '"నా ఆలోచనలు మీ ఆలోచనల వంటివి కావు; ఆకాశము భూమికంటె ఎంత ఎత్తుగా ఉన్నదో నా మార్గములు అంత ఉన్నతమైనవి." (యెషయా 55:9).',
        en: '"For my thoughts are not your thoughts, neither are your ways my ways, saith the LORD." (Isaiah 55:9). Trust His higher plan.'
      },
      {
        te: '"రాత్రివేళ ఏడ్పు వచ్చి రాత్రి అంతయు ఉండినను, ఉదయమున సంతోషము కలుగును." (కీర్తనలు 30:5). నూతన ఉదయము ఆశీర్వాదకరము.',
        en: '"Weeping may endure for a night, but joy cometh in the morning." (Psalms 30:5). A new morning of joy awaits.'
      },
      {
        te: '"మీరు ప్రతి విషయములోను కృతజ్ఞతాస్తుతులు చెల్లించుడి." (1 థెస్సలొనీకయులకు 5:18). చిన్న ఆశీర్వాదములకైనా దేవుని స్తుతిద్దాము.',
        en: '"In every thing give thanks: for this is the will of God in Christ Jesus." (1 Thessalonians 5:18).'
      },
      {
        te: '"నీ హృదయములో వాక్యమును భద్రము చేసికొనుము; అది నీకు నిత్యజీవ మార్గమును చూపును." (కీర్తనలు 119:11).',
        en: '"Thy word have I hid in mine heart, that I might not sin against thee." (Psalms 119:11). Treasure Scripture daily.'
      }
    ];

    // Application State (Persisted in localStorage for offline support)
    const STATE = {
      bookId: parseInt(localStorage.getItem('tb_last_book') || '43', 10),
      chapter: parseInt(localStorage.getItem('tb_last_ch') || '3', 10),
      fontSize: parseInt(localStorage.getItem('tb_font_size') || '20', 10),
      darkMode: localStorage.getItem('tb_dark') === 'true',
      lang: localStorage.getItem('tb_lang') || (localStorage.getItem('tb_english') === 'true' ? 'en' : 'te'),
      englishLabels: (localStorage.getItem('tb_lang') || (localStorage.getItem('tb_english') === 'true' ? 'en' : 'te')) === 'en',
      bilingualMode: localStorage.getItem('tb_bilingual') === 'true',
      irvMode: localStorage.getItem('tb_irv_mode') === 'true',
      readerVersion: (localStorage.getItem('tb_lang') || (localStorage.getItem('tb_english') === 'true' ? 'en' : 'te')) === 'en'
        ? 'kjv'
        : (localStorage.getItem('tb_irv_mode') === 'true' ? 'irv' : 'bsi'),
      searchTestamentFilter: 'ALL',
      redLetterMode: true,
      audioSpeed: parseFloat(localStorage.getItem('tb_audio_speed') || '1') || 1,
      audioSource: localStorage.getItem('tb_audio_source') || 'auto',
      audioAutoNext: localStorage.getItem('tb_audio_autonext') === 'true',
      currentVerses: [],
      selectedVerses: new Set(),
      activeBookmarkFilter: 'ALL',
      highlights: safeJsonParse(localStorage.getItem('tb_highlights'), {}),
      bookmarks: safeJsonParse(localStorage.getItem('tb_bookmarks'), []),
      history: safeJsonParse(localStorage.getItem('tb_history'), []),
      readChapters: safeJsonParse(localStorage.getItem('tb_read_chapters'), {}),
      statusCardPayload: { text: '', ref: '' },
      deferredPrompt: null,
      prayerFavorites: safeJsonParse(localStorage.getItem('tb_prayer_favs'), []),
      personalPrayers: safeJsonParse(localStorage.getItem('tb_personal_prayers'), []),
      prayerOfTheDayId: 'morning-prayer',
      activePrayerCategory: null,
      activePrayerId: null,
      previousPrayerScreen: 'categories',
      prayerLang: localStorage.getItem('tb_lang') === 'en' ? 'en' : 'te',
      audioRate: 1.0
    };
    window.STATE = STATE;

    // In-memory + IndexedDB cache for fetched Bible books (per language)
    const BOOK_CACHE = { te: {}, en: {} };

    // ==================== INITIALIZATION ====================
    function _safeInit(fn) {
      try { fn(); } catch (e) { console.warn('Init step skipped:', e && e.message ? e.message : e); }
    }

    window.addEventListener('error', (ev) => {
      if (!ev || !ev.message || String(ev.message).includes('ResizeObserver')) return;
      try {
        const box = document.getElementById('toast-box');
        const txt = document.getElementById('toast-text');
        if (box && txt && box.classList.contains('hidden')) {
          txt.textContent = `App error: ${ev.message}${ev.lineno ? ` (L${ev.lineno})` : ''}`;
          box.classList.remove('hidden');
          setTimeout(() => box.classList.add('hidden'), 5000);
        }
      } catch (e) {}
    });

    window.addEventListener('DOMContentLoaded', () => {
      _safeInit(() => initTheme());
      // Instant render from built-in pool, then upgrade to full 365-day pool
      _safeInit(() => initDailyVerse());
      _safeInit(() => renderDailyReminderUI());
      _safeInit(() => { if (typeof renderBibleQuizBestBadge === 'function') renderBibleQuizBestBadge(); });
      _safeInit(() => { STATE.prayerLang = STATE.lang === 'en' ? 'en' : 'te'; });
      _safeInit(() => initDailyPrayersModule());
      _safeInit(() => { if (typeof initTeachingsModule === 'function') initTeachingsModule(); });
      _safeInit(() => { if (typeof updateIrvButtonUI === 'function') updateIrvButtonUI(); });
      _safeInit(() => { if (typeof populateQuizBookSelect === 'function') populateQuizBookSelect(); });
      _safeInit(() => { if (typeof populateSettingsAudioSelects === 'function') populateSettingsAudioSelects(); });
      _safeInit(() => { if (typeof updateOfflineAudioStatus === 'function') updateOfflineAudioStatus(); });
      _safeInit(() => { if (typeof renderQuizHubBestBadge === 'function') renderQuizHubBestBadge(); });
      _safeInit(() => { if (typeof renderPersonalPrayers === 'function') renderPersonalPrayers(); });
      _safeInit(() => {
        const prayerDetailEl = document.getElementById('prayer-screen-detail');
        const prayerTopicsEl = document.getElementById('prayer-screen-topics');
        if (prayerDetailEl && !prayerDetailEl.classList.contains('hidden') && STATE.activePrayerId) {
          openPrayerDetail(STATE.activePrayerId, true);
        } else if (prayerTopicsEl && !prayerTopicsEl.classList.contains('hidden')) {
          if (STATE.previousPrayerScreen === 'favorites') {
            setPrayerSubView('favorites', true);
          } else if (STATE.activePrayerCategory) {
            openPrayerCategory(STATE.activePrayerCategory, true);
          }
        }
      });
      _safeInit(() => scheduleDailyReminderCheck());
      _safeInit(() => load365DailyVerses());
      _safeInit(() => updateContinueReadingCard());
      _safeInit(() => renderRecentHistory());
      _safeInit(() => renderBookmarksList());
      _safeInit(() => setFontSize(STATE.fontSize, false));
      _safeInit(() => registerDynamicPWA());
      _safeInit(() => updateOfflineBooksStatus());
      _safeInit(() => {
        const speedSel = document.getElementById('audio-speed-select');
        if (speedSel) speedSel.value = String(STATE.audioSpeed);
      });
      _safeInit(() => updateAudioAutoNextUI());
      _safeInit(() => applyDevModeVisibility());
      _safeInit(() => startLiveClock());
      _safeInit(() => {
        let hasLangPref = false;
        try { hasLangPref = Boolean(localStorage.getItem('tb_lang') || localStorage.getItem('tb_english') !== null); } catch (e) {}
        if (!hasLangPref) {
          const langModal = document.getElementById('modal-first-lang');
          if (langModal) {
            langModal.classList.remove('hidden');
            langModal.classList.add('flex');
          }
        }
      });
      const validTabs = ['home', 'bible', 'prayers', 'teachings', 'quiz', 'search', 'bookmarks', 'settings'];
      const rawHash = location.hash ? location.hash.slice(1) : '';
      const bibleDeep = parseBibleHash(rawHash);
      const teachingDeep = rawHash.startsWith('teachings/') ? rawHash.slice('teachings/'.length) : null;
      const prayerCatDeep = rawHash.startsWith('prayers/cat/') ? rawHash.slice('prayers/cat/'.length) : null;
      const prayerDeep = !prayerCatDeep && rawHash.startsWith('prayers/') ? rawHash.slice('prayers/'.length) : null;
      if (bibleDeep) {
        STATE.bookId = bibleDeep.bookId;
        STATE.chapter = bibleDeep.ch;
        switchTab('bible', false);
        loadChapter(bibleDeep.bookId, bibleDeep.ch, bibleDeep.verse);
      } else if (teachingDeep && typeof openTeachingDetail === 'function') {
        switchTab('teachings', false);
        openTeachingDetail(teachingDeep, true);
      } else if (prayerCatDeep && typeof openPrayerCategory === 'function') {
        switchTab('prayers', false);
        openPrayerCategory(prayerCatDeep, true);
      } else if (prayerDeep && typeof openPrayerDetail === 'function') {
        switchTab('prayers', false);
        openPrayerDetail(prayerDeep, true);
      } else {
        const savedTab = validTabs.includes(rawHash) ? rawHash : (localStorage.getItem('tb_active_tab') || 'home');
        if (savedTab !== 'home' && validTabs.includes(savedTab)) {
          switchTab(savedTab, false);
        }
      }
    });

    function updateLiveClock() {
      const el = document.getElementById('live-clock-badge');
      if (!el) return;
      const now = new Date();
      const locale = STATE.lang === 'en' ? 'en-IN' : 'te-IN';
      const dateStr = now.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
      const timeStr = now.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      el.textContent = `🕒 ${dateStr} • ${timeStr}`;
    }

    let liveClockTimer = null;
    function syncLiveClockTimer() {
      const shouldRun = !document.hidden && window.innerWidth >= 768;
      if (shouldRun) {
        updateLiveClock();
        if (!liveClockTimer) liveClockTimer = setInterval(updateLiveClock, 1000);
      } else if (liveClockTimer) {
        clearInterval(liveClockTimer);
        liveClockTimer = null;
      }
    }

    function startLiveClock() {
      syncLiveClockTimer();
      document.addEventListener('visibilitychange', syncLiveClockTimer);
      window.addEventListener('resize', syncLiveClockTimer);
    }

    function initTheme() {
      if (STATE.darkMode) {
        document.documentElement.classList.add('dark');
        document.getElementById('theme-btn').textContent = '☀️';
      }
      applyEnglishLabelVisibility();
    }

    /**
     * Red Letter Edition Parser (Telugu & English):
     * Highlights spoken words of God (OT/NT) and Jesus Christ (Gospels, Acts, Revelation)
     * in crimson red & serif font by default.
     */
    const BSI_TELUGU_GLUED_ENDINGS_RE = /(చున్నాడు|చున్నది|చున్నారు|చున్నాను|చున్నాము|చున్నావు|యున్నాడు|యున్నది|యున్నారు|యున్నాను|యున్నాము|యున్నావు|యుండును|భయపడను|పరచుదువు|వచ్చును|కలుగును|అనెను|చెప్పెను|చేసెను|పోయెను|ఇచ్చెను|చూచెను|ఉండెను)(?=[\u0C05-\u0C39])/g;

    function normalizeBsiTeluguSpacing(text) {
      if (!text || typeof text !== 'string') return text;
      let t = text;
      t = t.replace(/[ \t]{2,}/g, ' ');
      t = t.replace(/\s+([,.;:!?])/g, '$1');
      t = t.replace(/([,.;:!?])([^\s\d"'’”)\]])/g, '$1 $2');
      t = t.replace(BSI_TELUGU_GLUED_ENDINGS_RE, '$1 ');
      return t.replace(/[ \t]{2,}/g, ' ').trim();
    }

    function formatGodsWords(text, bookId, chapter, verse) {
      const safeText = escapeHtml(text);
      if (!STATE.redLetterMode) return safeText;

      const isJesusBook = (bookId >= 40 && bookId <= 44) || bookId === 66;

      // 1. Direct quotes in Jesus books (Telugu & English quotation marks)
      if (isJesusBook) {
        const quoteRegex = /([“"][^”"]+[”"]|&quot;[^&]+&quot;)/g;
        if (quoteRegex.test(safeText)) {
          return safeText.replace(quoteRegex, '<span class="words-of-jesus">$1</span>');
        }
      }

      // 2. English KJV speech introductions for God & Jesus (respect active KJV reader version even when UI is Telugu)
      const isEnglishScript = STATE.readerVersion === 'kjv' || STATE.lang === 'en';
      if (isEnglishScript) {
        const enGodIntro = /^((?:And\s+)?(?:God|the\s+LORD|LORD\s+God|the\s+Lord|Jesus)\s+(?:said|spake|saith|answered(?:\s+and\s+said)?|cried(?:\s+and\s+said)?)(?:\s+unto\s+[^,:;]+)?[,:]\s*)(.+)$/i;
        if (enGodIntro.test(safeText)) {
          return safeText.replace(enGodIntro, '$1<span class="words-of-jesus">$2</span>');
        }
        const enThusSaith = /^(.*?Thus\s+saith\s+the\s+LORD[,:]\s*)(.+)$/i;
        if (enThusSaith.test(safeText)) {
          return safeText.replace(enThusSaith, '$1<span class="words-of-jesus">$2</span>');
        }
      } else {
        // 3. Telugu speech introductions for God & Jesus
        const teGodIntro = /((?:యేసు|దేవుడు|యెహోవా|ప్రభువు)[^:–—]*?(?:ఇట్లనెను|చెప్పెను|అనెను|సెలవిచ్చెను)\s*[-–—:,]?\s*)(.+)$/;
        if (teGodIntro.test(safeText)) {
          return safeText.replace(teGodIntro, '$1<span class="words-of-jesus">$2</span>');
        }
      }

      // 4. Key direct discourses of Jesus (Matthew 5-7, John 3:11-21, John 14-17)
      const isSermonOnMount = bookId === 40 && chapter >= 5 && chapter <= 7 && !(chapter === 5 && verse <= 2) && !(chapter === 7 && verse >= 28);
      const isJohn3Discourse = bookId === 43 && chapter === 3 && verse >= 11 && verse <= 21;
      const isJohn14to17 = bookId === 43 && chapter >= 14 && chapter <= 17;
      if (isSermonOnMount || isJohn3Discourse || isJohn14to17) {
        return `<span class="words-of-jesus">${safeText}</span>`;
      }

      return safeText;
    }

    const UPLIFTING_DAILY_BOOK_IDS = new Set([19, 20, 23, 40, 42, 43, 45, 46, 49, 50, 51, 58, 60, 62]);

    const BUILT_IN_DAILY_VERSES = DAILY_VERSES_POOL.slice();
    const UPLIFTING_VERSE_RE = /దేవు|యెహోవా|ప్రభు|యేసు|క్రీస్తు|ప్రేమ|సమాధాన|కృప|విశ్వాస|నిరీక్షణ|ఆనంద|ఆశీర్వ|రక్షణ|బల|ధైర్య|కాపా|నడిపి|\b(God|LORD|Lord|Jesus|Christ|love|peace|grace|faith|hope|joy|bless|strength|trust|mercy|spirit)\b/i;

    async function load365DailyVerses() {
      try {
        const res = await fetch('./daily-verses.json');
        if (!res.ok) return;
        const list = await res.json();
        if (Array.isArray(list) && list.length > 0) {
          const curated = list.filter((v) =>
            v && UPLIFTING_DAILY_BOOK_IDS.has(v.bookId) &&
            v.en && v.en.length >= 45 && v.en.length <= 150 &&
            v.text && v.text.length >= 48 && v.text.length <= 165 &&
            (UPLIFTING_VERSE_RE.test(v.text) || UPLIFTING_VERSE_RE.test(v.en))
          );
          if (curated.length >= 20) {
            DAILY_VERSES_POOL.length = 0;
            DAILY_VERSES_POOL.push(...BUILT_IN_DAILY_VERSES, ...curated);
            initDailyVerse();
          }
        }
      } catch (e) {
        // Fallback to built-in pool silently
      }
    }

    function openDailyVerseChapter() {
      const d = STATE.dailyVerseObj;
      if (d && d.bookId && d.ch) {
        chooseChapterFromPicker(d.bookId, d.ch, d.v || null);
      }
    }

    function initDailyVerse() {
      const today = new Date();
      const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 86400000);
      const daily = DAILY_VERSES_POOL[dayOfYear % DAILY_VERSES_POOL.length];
      const isEn = STATE.lang === 'en';

      document.getElementById('daily-verse-text').textContent = `"${isEn ? daily.en : daily.text}"`;
      document.getElementById('daily-verse-ref').textContent = `${isEn ? daily.refEn : daily.ref} →`;
      document.getElementById('daily-date-badge').textContent = today.toLocaleDateString(isEn ? 'en-IN' : 'te-IN', {
        day: 'numeric', month: 'long', year: 'numeric'
      });
      const bgEl = document.getElementById('daily-verse-bg');
      if (bgEl && daily.img) bgEl.src = daily.img;
      STATE.dailyVerseObj = daily;
    }

    // ==================== PWA SERVICE WORKER & INSTALL PROMPT ====================
    function isAppInstalledStandalone() {
      return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
    }

    function updatePWAInstallUI() {
      const installed = isAppInstalledStandalone();
      const headerBtn = document.getElementById('install-pwa-btn');
      const settingsBtn = document.getElementById('settings-install-btn');
      const statusBadge = document.getElementById('install-status-badge');
      const guideEl = document.getElementById('pwa-install-guide');

      if (installed) {
        if (headerBtn) {
          headerBtn.classList.add('hidden');
          headerBtn.classList.remove('flex', 'sm:flex');
        }
        if (settingsBtn) settingsBtn.classList.add('hidden');
        if (statusBadge) statusBadge.classList.remove('hidden');
        if (guideEl) guideEl.classList.add('hidden');
        return;
      }

      if (statusBadge) statusBadge.classList.add('hidden');
      if (settingsBtn) settingsBtn.classList.remove('hidden');
      if (headerBtn && STATE.deferredPrompt) {
        headerBtn.classList.remove('hidden');
        headerBtn.classList.add('flex');
      }
      if (guideEl) {
        guideEl.classList.toggle('hidden', Boolean(STATE.deferredPrompt));
      }
    }

    function showSWUpdateToast() {
      if (document.getElementById('sw-update-toast')) return;
      const isEn = STATE.lang === 'en';
      const bar = document.createElement('div');
      bar.id = 'sw-update-toast';
      bar.style.cssText = 'position:fixed;bottom:76px;left:50%;transform:translateX(-50%);z-index:60;';
      bar.className = 'flex items-center gap-2.5 bg-navy-900 text-white border border-gold-500 px-4 py-2 rounded-full shadow-xl text-xs font-bold whitespace-nowrap';
      bar.innerHTML = `<span>${isEn ? '✨ New update ready' : '✨ కొత్త అప్‌డేట్ సిద్ధంగా ఉంది'}</span><button onclick="location.reload()" class="px-2.5 py-1 rounded-full bg-gold-500 text-navy-900 font-bold">${isEn ? 'Refresh' : 'రిఫ్రెష్'}</button>`;
      document.body.appendChild(bar);
    }

    let swHadController = Boolean(navigator.serviceWorker && navigator.serviceWorker.controller);
    function registerDynamicPWA() {
      if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.protocol === 'http:')) {
        navigator.serviceWorker.register('./sw.js').then((reg) => {
          reg.addEventListener('updatefound', () => {
            const nextWorker = reg.installing;
            if (!nextWorker) return;
            nextWorker.addEventListener('statechange', () => {
              if (nextWorker.state === 'installed' && navigator.serviceWorker.controller) {
                showSWUpdateToast();
              }
            });
          });
        }).catch((err) => {
          console.warn('Service worker registration skipped:', err.message);
        });
        navigator.serviceWorker.addEventListener('controllerchange', () => {
          if (swHadController) showSWUpdateToast();
          swHadController = true;
        });
      }

      updatePWAInstallUI();

      // Listen for native Chrome/Android PWA install prompt
      window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        STATE.deferredPrompt = e;
        updatePWAInstallUI();
      });

      window.addEventListener('appinstalled', () => {
        STATE.deferredPrompt = null;
        updatePWAInstallUI();
        showToast(STATE.lang === 'en' ? 'App installed successfully ✅' : 'యాప్ ఇన్‌స్టాల్ పూర్తయింది ✅');
      });

      if (window.matchMedia) {
        const mq = window.matchMedia('(display-mode: standalone)');
        if (mq.addEventListener) mq.addEventListener('change', updatePWAInstallUI);
      }
    }

    async function handleInstallPWA() {
      if (isAppInstalledStandalone()) {
        showToast(STATE.lang === 'en' ? 'App is already installed ✅' : 'యాప్ ఇప్పటికే ఇన్‌స్టాల్ చేయబడింది ✅');
        return;
      }
      if (STATE.deferredPrompt) {
        STATE.deferredPrompt.prompt();
        await STATE.deferredPrompt.userChoice;
        STATE.deferredPrompt = null;
        updatePWAInstallUI();
      } else {
        switchTab('settings');
        const guideEl = document.getElementById('pwa-install-guide');
        if (guideEl) {
          guideEl.classList.remove('hidden');
          guideEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        showToast(STATE.lang === 'en' ? 'See Add to Home Screen steps below' : 'యాప్ ఇన్‌స్టాల్ సూచనలు క్రింద చూడండి');
      }
    }

    // ==================== NAVIGATION ====================
    const VALID_TABS = ['home', 'bible', 'prayers', 'teachings', 'quiz', 'search', 'bookmarks', 'settings'];
    let isPopstateNav = false;
    let currentActiveTab = 'home';
    const tabNavStack = [];
    let lastNativeBackAt = 0;

    let readerAutoScrollTimer = null;
    function stopReaderAutoScroll() {
      if (readerAutoScrollTimer) {
        clearInterval(readerAutoScrollTimer);
        readerAutoScrollTimer = null;
      }
      const btn = document.getElementById('btn-reader-autoscroll');
      const lbl = document.getElementById('reader-autoscroll-label');
      const isEn = STATE.lang === 'en';
      if (btn) {
        btn.className = 'shrink-0 px-2.5 py-1.5 rounded-xl bg-white dark:bg-navy-900 border border-slate-300 dark:border-slate-700 text-navy-900 dark:text-slate-200 text-xs font-bold shadow-sm transition whitespace-nowrap';
      }
      if (lbl) lbl.textContent = isEn ? 'Scroll' : 'స్క్రోల్';
    }

    function toggleReaderAutoScroll() {
      const isEn = STATE.lang === 'en';
      if (readerAutoScrollTimer) {
        stopReaderAutoScroll();
        return;
      }
      const btn = document.getElementById('btn-reader-autoscroll');
      const lbl = document.getElementById('reader-autoscroll-label');
      if (btn) {
        btn.className = 'shrink-0 px-2.5 py-1.5 rounded-xl bg-gold-500 text-navy-900 border border-gold-500 text-xs font-bold shadow-sm transition whitespace-nowrap';
      }
      if (lbl) lbl.textContent = isEn ? 'Stop' : 'ఆపు';
      readerAutoScrollTimer = setInterval(() => {
        const atBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 4);
        if (atBottom || currentActiveTab !== 'bible') {
          stopReaderAutoScroll();
          return;
        }
        window.scrollBy(0, 1);
      }, 45);
    }

    function switchTab(tabName, smoothScroll = true, fromBackNav = false) {
      if (!VALID_TABS.includes(tabName)) tabName = 'home';
      if (!fromBackNav && !isPopstateNav && currentActiveTab && currentActiveTab !== tabName) {
        tabNavStack.push(currentActiveTab);
        if (tabNavStack.length > 20) tabNavStack.shift();
      }
      currentActiveTab = tabName;

      if (tabName !== 'bible' && typeof stopReaderAutoScroll === 'function') stopReaderAutoScroll();
      if (tabName !== 'prayers' && typeof stopPrayerAudio === 'function') stopPrayerAudio();
      if (tabName !== 'teachings' && typeof stopTeachingAudio === 'function') stopTeachingAudio();
      VALID_TABS.forEach((t) => {
        const viewEl = document.getElementById(`view-${t}`);
        if (viewEl) viewEl.classList.add('hidden');
        const navBtn = document.getElementById(`nav-${t}`);
        if (navBtn) {
          navBtn.classList.remove('text-navy-900', 'dark:text-gold-400', 'font-bold');
          navBtn.classList.add('text-slate-500', 'dark:text-slate-400', 'font-medium');
        }
      });

      const activeView = document.getElementById(`view-${tabName}`);
      if (activeView) activeView.classList.remove('hidden');
      const activeBtn = document.getElementById(`nav-${tabName}`);
      if (activeBtn) {
        activeBtn.classList.remove('text-slate-500', 'dark:text-slate-400', 'font-medium');
        activeBtn.classList.add('text-navy-900', 'dark:text-gold-400', 'font-bold');
      }
      const headerTeachBtn = document.getElementById('btn-header-teachings');
      if (headerTeachBtn) {
        headerTeachBtn.className = tabName === 'teachings'
          ? 'px-2 sm:px-2.5 py-1.5 rounded-lg bg-gold-500 text-navy-900 text-xs sm:text-sm font-bold shadow'
          : 'px-2 sm:px-2.5 py-1.5 rounded-lg bg-navy-800 hover:bg-navy-700 text-xs sm:text-sm font-bold border border-white/10';
      }
      if (tabName === 'teachings' && typeof initTeachingsModule === 'function') {
        initTeachingsModule();
      }
      if (tabName === 'quiz' && typeof initQuizHub === 'function') {
        initQuizHub();
      }

      safeStorageSet('tb_active_tab', tabName);
      if (!isPopstateNav && !fromBackNav && history && history.pushState && location.hash !== `#${tabName}`) {
        history.pushState({ tab: tabName }, '', `#${tabName}`);
      }
      if (tabName === 'search') renderSearchHistory();
      if (tabName !== 'bible' && STATE.selectedVerses && STATE.selectedVerses.size > 0) {
        clearVerseSelection(true);
      }

      if (tabName === 'bible' && STATE.currentVerses.length === 0) {
        loadChapter(STATE.bookId, STATE.chapter);
      }
      if (typeof syncReadingWakeLock === 'function') syncReadingWakeLock();
      if (smoothScroll) window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function parseBibleHash(rawHash) {
      const m = String(rawHash || '').match(/^bible\/(\d+)\/(\d+)(?:\/(\d+))?$/);
      if (!m) return null;
      const bookId = parseInt(m[1], 10);
      const ch = parseInt(m[2], 10);
      const verse = m[3] ? parseInt(m[3], 10) : null;
      if (!BOOKS_66.some((b) => b.id === bookId)) return null;
      return { bookId, ch, verse };
    }

    const MODAL_STACK = [];
    let isClosingModalFromPopstate = false;

    function getTopOpenModalId() {
      for (let i = MODAL_STACK.length - 1; i >= 0; i--) {
        const el = document.getElementById(MODAL_STACK[i]);
        if (el && !el.classList.contains('hidden')) return MODAL_STACK[i];
      }
      return null;
    }

    window.addEventListener('popstate', (e) => {
      if (isClosingModalFromPopstate) {
        isClosingModalFromPopstate = false;
        return;
      }
      const topModal = getTopOpenModalId();
      if (topModal) {
        if (topModal === 'modal-story-reader' && typeof closeStoryModal === 'function') {
          closeStoryModal(true);
        } else {
          closeModal(topModal, true);
        }
        return;
      }
      if (STATE.selectedVerses && STATE.selectedVerses.size > 0) {
        clearVerseSelection(true);
        return;
      }
      const rawHash = (location.hash || '').replace('#', '');
      const bibleDeep = parseBibleHash(rawHash);
      if (bibleDeep) {
        isPopstateNav = true;
        switchTab('bible', false, true);
        loadChapter(bibleDeep.bookId, bibleDeep.ch, bibleDeep.verse);
        isPopstateNav = false;
        return;
      }
      if (rawHash === 'quiz') {
        isPopstateNav = true;
        switchTab('quiz', false, true);
        if (typeof backToQuizHub === 'function') backToQuizHub(true);
        isPopstateNav = false;
        return;
      }
      if (rawHash.startsWith('teachings/')) {
        const tid = rawHash.slice('teachings/'.length);
        isPopstateNav = true;
        switchTab('teachings', false, true);
        if (typeof openTeachingDetail === 'function') openTeachingDetail(tid, true);
        isPopstateNav = false;
        return;
      }
      if (rawHash === 'prayers/favorites') {
        isPopstateNav = true;
        switchTab('prayers', false, true);
        if (typeof setPrayerSubView === 'function') setPrayerSubView('favorites', true);
        isPopstateNav = false;
        return;
      }
      if (rawHash === 'prayers/personal') {
        isPopstateNav = true;
        switchTab('prayers', false, true);
        if (typeof setPrayerSubView === 'function') setPrayerSubView('personal', true);
        isPopstateNav = false;
        return;
      }
      if (rawHash.startsWith('prayers/cat/')) {
        const cid = rawHash.slice('prayers/cat/'.length);
        isPopstateNav = true;
        switchTab('prayers', false, true);
        if (typeof openPrayerCategory === 'function') openPrayerCategory(cid, true);
        isPopstateNav = false;
        return;
      }
      if (rawHash.startsWith('prayers/')) {
        const pid = rawHash.slice('prayers/'.length);
        isPopstateNav = true;
        switchTab('prayers', false, true);
        if (typeof openPrayerDetail === 'function') openPrayerDetail(pid, true);
        isPopstateNav = false;
        return;
      }
      if (rawHash === 'bookmarks') {
        isPopstateNav = true;
        switchTab('bookmarks', false, true);
        if (typeof renderBookmarksList === 'function') renderBookmarksList('ALL');
        isPopstateNav = false;
        return;
      }
      if (rawHash.startsWith('bookmarks/')) {
        const cat = decodeURIComponent(rawHash.slice('bookmarks/'.length));
        isPopstateNav = true;
        switchTab('bookmarks', false, true);
        if (typeof renderBookmarksList === 'function') renderBookmarksList(cat || 'ALL');
        isPopstateNav = false;
        return;
      }
      const hashTab = rawHash || 'home';
      if (VALID_TABS.includes(hashTab)) {
        isPopstateNav = true;
        switchTab(hashTab, false, true);
        if (hashTab === 'teachings' && typeof showTeachingsHubScreen === 'function') {
          showTeachingsHubScreen();
        }
        if (hashTab === 'prayers' && typeof setPrayerSubView === 'function') {
          setPrayerSubView('categories', true);
        }
        isPopstateNav = false;
      }
    });

    function getLastReadVerse(bookId, ch) {
      const saved = safeJsonParse(localStorage.getItem('tb_last_verse'), null);
      if (saved && Number(saved.bookId) === Number(bookId) && Number(saved.ch) === Number(ch) && Number(saved.v) > 1) {
        return Number(saved.v);
      }
      return null;
    }

    let _lastSavedVerseKey = '';
    function saveLastReadVerse(bookId, ch, v) {
      if (!bookId || !ch || !v || v < 1) return;
      const nextKey = `${bookId}:${ch}:${v}`;
      if (_lastSavedVerseKey === nextKey) return;
      _lastSavedVerseKey = nextKey;
      safeStorageSet('tb_last_verse', JSON.stringify({ bookId: Number(bookId), ch: Number(ch), v: Number(v) }));
    }

    let _resumeScrollTimer = null;
    let _resumeScrollRaf = null;
    window.addEventListener('scroll', () => {
      if (currentActiveTab !== 'bible' || !STATE.currentVerses || !STATE.currentVerses.length) return;
      clearTimeout(_resumeScrollTimer);
      _resumeScrollTimer = setTimeout(() => {
        if (_resumeScrollRaf) cancelAnimationFrame(_resumeScrollRaf);
        _resumeScrollRaf = requestAnimationFrame(() => {
          _resumeScrollRaf = null;
          const listEl = document.getElementById('verses-list');
          if (!listEl) return;
          const rows = listEl.children;
          for (let i = 0; i < rows.length; i++) {
            const el = rows[i];
            if (!el.id || !el.id.startsWith('verse-')) continue;
            const rect = el.getBoundingClientRect();
            if (rect.bottom > 140) {
              const vNum = parseInt(el.id.slice(6), 10);
              if (!isNaN(vNum)) saveLastReadVerse(STATE.bookId, STATE.chapter, vNum);
              break;
            }
          }
        });
      }, 320);
    }, { passive: true });

    function continueReading() {
      const resumeVerse = getLastReadVerse(STATE.bookId, STATE.chapter);
      switchTab('bible');
      loadChapter(STATE.bookId, STATE.chapter, resumeVerse || undefined);
    }

    // ==================== DATA FETCHING & OFFLINE CACHING (IndexedDB + Memory) ====================
    const BookDB = {
      dbPromise: null,
      open: function () {
        if (!('indexedDB' in window)) return Promise.resolve(null);
        if (!this.dbPromise) {
          this.dbPromise = new Promise((resolve) => {
            const req = indexedDB.open('TeluguBibleDB', 1);
            req.onupgradeneeded = () => {
              const db = req.result;
              if (!db.objectStoreNames.contains('books')) {
                db.createObjectStore('books');
              }
            };
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => resolve(null);
          });
        }
        return this.dbPromise;
      },
      get: async function (bookId, lang = 'te') {
        const db = await this.open();
        if (!db) return null;
        return new Promise((resolve) => {
          const tx = db.transaction('books', 'readonly');
          const store = tx.objectStore('books');
          const req = store.get(`${lang}:${bookId}`);
          req.onsuccess = () => {
            if (req.result) return resolve(req.result);
            if (lang === 'te') {
              const legacyReq = store.get(String(bookId));
              legacyReq.onsuccess = () => resolve(legacyReq.result || null);
              legacyReq.onerror = () => resolve(null);
            } else {
              resolve(null);
            }
          };
          req.onerror = () => resolve(null);
        });
      },
      set: async function (bookId, data, lang = 'te') {
        const db = await this.open();
        if (!db) return;
        return new Promise((resolve) => {
          const tx = db.transaction('books', 'readwrite');
          tx.objectStore('books').put(data, `${lang}:${bookId}`);
          tx.oncomplete = () => resolve();
          tx.onerror = () => resolve();
        });
      },
      count: async function (lang = STATE.lang) {
        const db = await this.open();
        if (!db) return Object.keys(BOOK_CACHE[lang] || {}).length;
        return new Promise((resolve) => {
          const tx = db.transaction('books', 'readonly');
          const req = tx.objectStore('books').getAllKeys();
          req.onsuccess = () => {
            const keys = req.result || [];
            const ids = new Set();
            keys.forEach((k) => {
              const s = String(k);
              if (s.startsWith(`${lang}:`)) ids.add(s.slice(lang.length + 1));
              else if (lang === 'te' && !s.includes(':')) ids.add(s);
            });
            resolve(ids.size);
          };
          req.onerror = () => resolve(Object.keys(BOOK_CACHE[lang] || {}).length);
        });
      },
      loadAll: async function (lang = STATE.lang) {
        const db = await this.open();
        if (!db) return;
        return new Promise((resolve) => {
          const tx = db.transaction('books', 'readonly');
          const store = tx.objectStore('books');
          const req = store.openCursor();
          req.onsuccess = (e) => {
            const cursor = e.target.result;
            if (cursor) {
              const keyStr = String(cursor.key);
              if (keyStr.startsWith(`${lang}:`)) {
                const id = parseInt(keyStr.split(':')[1], 10);
                if (!BOOK_CACHE[lang][id]) BOOK_CACHE[lang][id] = cursor.value;
              } else if (lang === 'te' && !keyStr.includes(':')) {
                const id = parseInt(keyStr, 10);
                if (!BOOK_CACHE.te[id]) BOOK_CACHE.te[id] = cursor.value;
              }
              cursor.continue();
            } else {
              resolve();
            }
          };
          req.onerror = () => resolve();
        });
      }
    };

    async function updateOfflineBooksStatus() {
      const el = document.getElementById('offline-books-status');
      if (!el) return;
      const savedCount = await BookDB.count(STATE.lang);
      el.textContent = STATE.lang === 'en'
        ? `${savedCount} / 66 books saved offline (English)`
        : `${savedCount} / 66 పుస్తకములు ఆఫ్‌లైన్‌లో సేవ్ అయ్యాయి`;
    }

    let isDownloadingAllBooks = false;
    async function downloadAllBooksOffline() {
      if (isDownloadingAllBooks) return;
      isDownloadingAllBooks = true;
      const btn = document.getElementById('btn-download-all');
      const wrap = document.getElementById('offline-download-progress-wrap');
      const bar = document.getElementById('offline-download-bar');
      const pctEl = document.getElementById('offline-download-pct');

      const isEn = STATE.lang === 'en';
      btn.disabled = true;
      btn.textContent = isEn ? 'Downloading...' : 'డౌన్‌లోడ్ అవుతోంది...';
      wrap.classList.remove('hidden');

      let completed = 0;
      let failed = 0;
      const batchSize = 4;

      for (let i = 0; i < BOOKS_66.length; i += batchSize) {
        const batch = BOOKS_66.slice(i, i + batchSize);
        await Promise.all(
          batch.map((b) =>
            fetchBookData(b.id)
              .catch(() => fetchBookData(b.id))
              .catch(() => { failed += 1; })
              .finally(() => {
                completed += 1;
                const pct = Math.round((completed / BOOKS_66.length) * 100);
                bar.style.width = `${pct}%`;
                pctEl.textContent = `${completed} / 66 (${pct}%)`;
              })
          )
        );
      }

      await updateOfflineBooksStatus();
      btn.disabled = false;
      btn.textContent = failed === 0
        ? (isEn ? '✓ All Ready' : '✓ అన్నీ సిద్ధం')
        : (isEn ? 'Retry' : 'మళ్ళీ ప్రయత్నించండి');
      isDownloadingAllBooks = false;
      showToast(isEn
        ? (failed === 0
          ? 'All 66 books saved for offline reading 🎉'
          : `${66 - failed} books saved (${failed} failed)`)
        : (failed === 0
          ? 'అన్ని 66 పుస్తకములు ఆఫ్‌లైన్ కోసం సేవ్ చేయబడ్డాయి 🎉'
          : `${66 - failed} పుస్తకములు సేవ్ అయ్యాయి (${failed} విఫలమయ్యాయి)`));
    }

    function fixTeluguUnicodeOrder(text) {
      return String(text || '')
        // Fix misordered Telugu vowel sign + halant + consonant (325 hits in Bible-telugu, e.g. తొమి్మది -> తొమ్మిది)
        .replace(/([\u0C3E-\u0C4C])(\u0C4D[\u0C15-\u0C39])/g, '$2$1')
        // Add missing space after punctuation followed immediately by a Telugu/English letter (keeps 1,000 and 3:16 intact)
        .replace(/([,;:.])([\u0C00-\u0C7FA-Za-z])/g, '$1 $2')
        // Fix stray OCR space inside common Telugu words (అప్పు డతడు -> అప్పుడతడు, పరి శుద్ధ -> పరిశుద్ధ, etc.)
        .replace(/(అప్పు|ఇప్పు|ఎప్పు)\s+(డతడు|డాయన|డది|డవన్నియు|డును)/g, '$1$2')
        .replace(/(పరి)\s+(శుద్ధ[\u0C00-\u0C7F]*)/g, '$1$2')
        .replace(/(మను)\s+(ష్యు[\u0C00-\u0C7F]*)/g, '$1$2')
        .replace(/(కుమా)\s+(రు[\u0C00-\u0C7F]*)/g, '$1$2')
        .replace(/(ధర్మ)\s+(శాస్త్ర[\u0C00-\u0C7F]*)/g, '$1$2')
        .replace(/(ఆజ్ఞా)\s+(పించ[\u0C00-\u0C7F]*)/g, '$1$2')
        .replace(/(ప్రత్య)\s+(క్ష[\u0C00-\u0C7F]*)/g, '$1$2')
        .replace(/(ప్రభు)\s+(వైన)/g, '$1$2')
        .replace(/(సమా)\s+(చార[\u0C00-\u0C7F]*)/g, '$1$2')
        .replace(/(నాయ)\s+(కు[\u0C00-\u0C7F]*)/g, '$1$2')
        .replace(/(అరణ్య)\s+(ము[\u0C00-\u0C7F]*)/g, '$1$2')
        // Fix orphan Telugu vowel signs / halant after a stray space (e.g. "న ా" -> "నా", "స ్" -> "స్")
        .replace(/([\u0C05-\u0C39])\s+([\u0C3E-\u0C4D])/g, '$1$2')
        // Fix verified accidentally joined Telugu words across the 66-book Bible-telugu source
        .replace(/(అందుకాయన)(మనుష్యుడు|మీతో|వారితో|అతనితో|ఆయనతో|తండ్రితో|నీవు|మీరైతే)/g, '$1 $2')
        .replace(/(అందుకు)(యెహోవా)/g, '$1 $2')
        .replace(/(వచ్చి)(నీవు|బోధకుడా|మేము|ఇదిగో|మీరు|ప్రభువా|రాజా|చిత్తగించుము|ఈమె|యెహోవా|దావీదు|ఇది|రాజకుమారుల)/g, '$1 $2')
        .replace(/(నా)(కుమారుడా)/g, '$1 $2')
        .replace(/కువూరునిగూర్చి/g, 'కుమారునిగూర్చి')
        .replace(/(దుముకుము)(ఆయన)/g, '$1 $2')
        .replace(/(యేసు)(ప్రభువైన)/g, '$1 $2')
        .replace(/(యేసుక్రీస్తు)(ద్వారా)/g, '$1 $2')
        .replace(/(మరియు)(నీవు|మీరు|వారు)/g, '$1 $2')
        .replace(/(అంతట)(వారు|ఆయన)/g, '$1 $2')
        .replace(/(అని)(చెప్పెను|చెప్పి)/g, '$1 $2')
        .replace(/(ఆయన)(తన)/g, '$1 $2')
        .replace(/(వారు)(ఆయన)/g, '$1 $2')
        .replace(/(అబ్రాహాముతో)(వృద్ధురాలనైన)/g, '$1 $2')
        .replace(/(ధర్మశాస్త్రము)(వినబడకుండ)/g, '$1 $2')
        .replace(/(కొందరు)(విశ్రాంతిదినమున)/g, '$1 $2')
        // Canonical NFC composition so aksharas and vowel marks stay intact
        .normalize('NFC');
    }

    const BSI_TRUNCATION_FIXES = {
      '45:2:29': 'అయితే అంతరంగమందు యూదుడైన వాడే యూదుడు. మరియు సున్నతి హృదయ సంబంధమైనదై ఆత్మయందు జరుగునదే గాని అక్షరమువలన కలుగునది కాదు. అట్టివానికి మెప్పు మనుష్యులవలన గాక దేవునివలననే కలుగును.',
      '42:6:49': (t) => t.replace(/చెప్పెన$/, 'చెప్పెను.'),
      '13:20:8': (t) => t.replace(/>$/, ''),
      "1:20:9": "అబీమెలెకు అబ్రాహాముకు కబురు పెట్టి రప్పించాడు. అతనితో ఇలా అన్నాడు “నువ్వు మాకు చేసినదేమిటి? నాపైనా నా రాజ్యం పైనా ఇంత పెద్ద దోషం వచ్చేలా చేశావు. నేను నీకు చేసిన అపకారం ఏమిటి? నా పట్ల చేయకూడని పని చేశావు” అన్నాడు.",
      "1:36:39": "అక్బోరు కొడుకు బయల్‌ హానాను చనిపోయిన తరువాత హదరు రాజయ్యాడు. అతని ఊరు పాయు. అతని భార్య పేరు మహేతబేలు. ఆమె మేజాహాబు మనుమరాలు అయిన మత్రేదు కూతురు.",
      "1:37:10": "అతడు తన తండ్రితో, తన అన్నలతో అది చెప్పాడు. అతని తండ్రి అతనితో “నువ్వు కన్న ఈ కల ఏమిటి? నేనూ నీ తల్లీ నీ అన్నలూ నిజంగా నీకు సాష్టాంగపడాలా?” అని అతణ్ణి గద్దించాడు.",
      "1:37:14": "అప్పుడు యాకోబు “నువ్వు వెళ్ళి నీ సోదరుల క్షేమాన్ని, మంద క్షేమాన్ని తెలుసుకుని నాకు కబురు తీసుకురా” అని అతనితో చెప్పి హెబ్రోను లోయ నుండి అతణ్ణి పంపించాడు. అతడు షెకెముకు వచ్చాడు.",
      "1:42:38": "అయితే అతడు “నా కొడుకును మీతో వెళ్ళనివ్వను. అతని అన్న చనిపోయాడు, ఇతడు మాత్రమే మిగిలాడు. మీరు వెళ్ళే దారిలో ఇతనికి హాని కలిగితే తల నెరిసిన నన్ను దుఃఖంతో మృత్యులోకంలోకి దిగిపోయేలా చేస్తారు” అన్నాడు.",
      "1:47:31": "అందుకు యోసేపు “నేను నీ మాట చొప్పున చేస్తాను” అన్నాడు. ఇశ్రాయేలు “నాతో ప్రమాణం చెయ్యి” అంటే, యోసేపు అతనితో ప్రమాణం చేశాడు. అప్పుడు ఇశ్రాయేలు తన పడక తలగడ దగ్గర వంగి నమస్కరించాడు.",
      "2:4:21": "అప్పుడు యెహోవా మోషేతో ఇలా చెప్పాడు “నీవు ఐగుప్తుకు చేరిన తరువాత చేయడానికి నేను నీకిచ్చిన అద్భుత కార్యాలు ఫరో సమక్షంలో చెయ్యాలి, అయితే నేను అతని హృదయం కఠినం చేస్తాను. అతడు ఇశ్రాయేలు ప్రజలను వెళ్ళనివ్వడు.",
      "2:6:25": "అహరోను కొడుకు ఎలియాజరు పూతీయేలు కూతుళ్ళలో ఒకామెను పెళ్లి చేసుకున్నాడు. వారికి ఫీనెహాసు పుట్టాడు. వీళ్ళు తమ తమ కుటుంబాల ప్రకారం లేవీ వంశ నాయకులు.",
      "2:7:25": "యెహోవా నదిని కొట్టిన తరువాత ఏడు రోజులు గడిచాయి.",
      "2:11:5": "ఐగుప్తు దేశంలో మొదట పుట్టిన సంతానమంతా చనిపోతారు. సింహాసనంపై ఉన్న ఫరో మొదటి సంతానం మొదలుకుని తిరగలి విసిరే పనిమనిషి మొదట పుట్టిన సంతానం దాకా, పశువుల్లో కూడా మొదట పుట్టినవన్నీ చనిపోతాయి.",
      "2:28:12": "అప్పుడు ఇశ్రాయేలీయులకు స్మారక సూచకమైన ఆ రెండు రత్నాలను ఏఫోదు భుజాలపై నిలపాలి. ఆ విధంగా అహరోను తన రెండు భుజాలపై యెహోవా సన్నిధిలో జ్ఞాపక సూచనగా ఆ పేర్లను ధరిస్తాడు.",
      "5:33:29": "ఇశ్రాయేలూ! మీరెంత ధన్యులు! యెహోవా రక్షించిన ప్రజలారా, మీలాంటి వారెవరు? ఆయనే మిమ్మల్ని కాపాడే డాలు వంటివాడు, ఆయన మీకు ఘనమైన కత్తి వంటివాడు. నీ శత్రువులు వణుకుతూ నీకు లోబడతారు నువ్వు వారి ఎత్తయిన స్థలాలను తొక్కుతావు.",
      "13:17:27": "ఇప్పుడు నీ దాసుని సంతతి నిత్యం నీ సన్నిధిలో ఉండేలా దాన్ని ఆశీర్వదించడానికి నీకు ఇష్టం అయింది. యెహోవా, నువ్వు ఆశీర్వదిస్తే అది ఎప్పటికీ ఆశీర్వాదంగానే ఉంటుంది.”",
      "14:35:27": "అతడు చేసిన పనులన్నీ ఇశ్రాయేలు యూదా రాజుల గ్రంథంలో రాసి ఉన్నాయి.",
      "40:17:27": "అయినా ఈ పన్ను వసూలు చేసేవారిని ఇబ్బంది పెట్టకుండా నీవు సముద్రానికి వెళ్ళి, గాలం వేసి, మొదట పడిన చేపను తీసుకుని దాని నోరు తెరువు. దానిలో ఒక షెకెలు నాణెం నీకు దొరుకుతుంది. దాన్ని నాకోసం, నీకోసం వారికి ఇవ్వు” అన్నాడు.",
      "41:1:45": "కానీ అతడు వెళ్ళి అందరికీ ఈ విషయం చాటించసాగాడు. ఆ కారణంగా యేసు ఆ పట్టణాల్లో బహిరంగంగా వెళ్ళలేక బయట నిర్జన ప్రదేశాల్లో ఉండిపోవలసి వచ్చింది. అందువలన వివిధ ప్రాంతాల నుండి ప్రజలే ఆయన దగ్గరికి వస్తూ ఉన్నారు.",
      "42:14:21": "అప్పుడా పనివాడు తిరిగి వచ్చి ఈ మాటలు తన యజమానికి చెప్పాడు. దాంతో ఆ యజమాని కోపగించుకుని ఆ సేవకుడితో ‘నువ్వు త్వరగా ఊరి వీధుల్లోకీ, సందుల్లోకీ వెళ్ళి అక్కడ ఉన్న పేదలనూ వికలాంగులనూ గుడ్డివారినీ కుంటివారినీ తీసుకుని రా’ అన్నాడు.",
      "43:19:38": "ఆ తరువాత, యూదులకు భయపడి రహస్యంగా యేసుకు శిష్యుడిగా ఉన్న అరిమతయి యోసేపు, యేసు దేహాన్ని తాను తీసుకుని వెళ్తానని పిలాతును అడిగాడు. పిలాతు అందుకు ఒప్పుకున్నాడు. కాబట్టి యోసేపు వచ్చి యేసు దేహాన్ని తీసుకుని వెళ్ళాడు.",
      "44:21:40": "అతడు దానికి అనుమతించాడు. అప్పుడు పౌలు మెట్ల మీద నిలబడి ప్రజలకి చేతితో సైగ చేశాడు. వారు సద్దుమణిగాక అతడు హెబ్రీ భాషలో ఇలా అన్నాడు.",
      "51:2:23": "వీటిలో మానవ నిర్మితమైన మత విధానాల జ్ఞానమూ కపట వినయమూ శరీరాన్ని కఠినంగా అదుపులో పెట్టుకోవడం వంటివి ఉన్నాయి. కానీ శరీర కోరికలను నియంత్రించుకునే విషయంలో అవి ఎందుకూ కొరగానివి.",
      "66:1:20": "నా కుడి చేతిలో నువ్వు చూసిన ఏడు నక్షత్రాలు, ఆ ఏడు బంగారు దీపస్తంభాల రహస్యం ఇది, ఆ ఏడు నక్షత్రాలు ఏడు సంఘాల దూతలు. ఏడు దీపస్తంభాలు ఏడు సంఘాలు.",
      "66:2:24": "అయితే తుయతైరలో మిగిలినవారు, అంటే ఈ బోధను అంగీకరించకుండా, సాతాను లోతైన విషయాలు అభ్యసించని వారితో ‘ఇక మరే భారమూ మీ మీద పెట్టను’ అని చెబుతున్నాను.",
      "66:4:11": "“మా ప్రభూ, మా దేవా, నువ్వు ఘనత, కీర్తి, ప్రభావాలు పొందడానికి అర్హుడివి. ఎందుకంటే నువ్వు సమస్తాన్నీ సృష్టించావు. నీ ఇష్టప్రకారమే అవి ఉనికిలో ఉన్నాయి” అని చెబుతూ తమ కిరీటాలను ఆ సింహాసనం ముందు వేశారు.",
      "66:6:8": "అప్పుడు బూడిద రంగులో పాలిపోయినట్టు ఉన్న ఒక గుర్రం కనిపించింది. దాని మీద కూర్చున్న వాడి పేరు మరణం. పాతాళం వాడి వెనకే వస్తూ ఉంది. కత్తితో, కరువుతో, వ్యాధులతో, క్రూరమృగాలతో చంపడానికి భూమి మీద నాలుగవ భాగంపై అతనికి అధికారం ఇవ్వడం జరిగింది.",
      "66:12:17": "అందుచేత తీవ్రమైన ఆగ్రహం తెచ్చుకున్న ఆ మహా సర్పం, దేవుని ఆదేశాలు పాటిస్తూ యేసును గురించి ప్రకటిస్తూ ఉన్న ఆమె సంతానంలో మిగిలిన వారితో యుద్ధం చేయడానికి బయల్దేరాడు.",
      "66:15:8": "దేవుని యశస్సు నుండీ, బలం నుండీ లేచిన పొగతో అతి పరిశుద్ధ స్థలం నిండిపోయింది. కాబట్టి ఆ ఏడుగురు దూతలకిచ్చిన కీడులన్నీ జరిగే వరకూ అతి పరిశుద్ధ స్థలంలోకి ఎవరూ ప్రవేశించలేకపోయారు."
    };

    function normalizeBookTelugu(data, bookId = null) {
      if (!data || !Array.isArray(data.chapters)) return data;
      for (const ch of data.chapters) {
        if (!Array.isArray(ch.verses)) continue;
        const chNum = parseInt(ch.chapter, 10);
        for (const v of ch.verses) {
          if (typeof v.text === 'string') {
            let txt = fixTeluguUnicodeOrder(v.text);
            if (bookId != null) {
              const fix = BSI_TRUNCATION_FIXES[`${bookId}:${chNum}:${parseInt(v.verse, 10)}`];
              if (typeof fix === 'string') txt = fix;
              else if (typeof fix === 'function') txt = fix(txt);
            }
            v.text = txt;
          }
        }
      }
      return data;
    }

    async function fetchBookData(bookId, lang = STATE.lang) {
      if (BOOK_CACHE[lang] && BOOK_CACHE[lang][bookId]) {
        return lang === 'te' ? normalizeBookTelugu(BOOK_CACHE[lang][bookId], bookId) : BOOK_CACHE[lang][bookId];
      }

      const idbCached = await BookDB.get(bookId, lang);
      if (idbCached) {
        const cleaned = lang === 'te' ? normalizeBookTelugu(idbCached, bookId) : idbCached;
        BOOK_CACHE[lang][bookId] = cleaned;
        return cleaned;
      }

      if (lang === 'te') {
        const storageKey = `tb_book_cache_${bookId}`;
        const cached = localStorage.getItem(storageKey);
        if (cached) {
          const parsed = safeJsonParse(cached, null);
          if (parsed) {
            const cleaned = normalizeBookTelugu(parsed, bookId);
            BOOK_CACHE.te[bookId] = cleaned;
            BookDB.set(bookId, cleaned, 'te');
            return cleaned;
          }
        }
      }

      const bookMeta = BOOKS_66.find((b) => b.id === bookId);
      const teFileName = bookMeta.en === 'Song of Solomon' ? 'Song of Songs' : bookMeta.en;
      const url = lang === 'en'
        ? `https://raw.githubusercontent.com/aruljohn/Bible-kjv/master/${encodeURIComponent(bookMeta.en.replace(/\s+/g, ''))}.json`
        : `https://raw.githubusercontent.com/aruljohn/Bible-telugu/master/${encodeURIComponent(teFileName)}.json`;

      const response = await fetch(url);
      if (!response.ok) throw new Error(`Network error fetching ${lang} scripture`);
      const rawData = await response.json();
      const data = lang === 'te' ? normalizeBookTelugu(rawData, bookId) : rawData;

      BOOK_CACHE[lang][bookId] = data;
      await BookDB.set(bookId, data, lang);
      return data;
    }

    let chapterLoadReqId = 0;

    async function loadChapter(bookId, chapterNum, targetVerse = null) {
      const reqId = ++chapterLoadReqId;
      stopChapterAudio();
      const numericBookId = parseInt(bookId, 10);
      const numericCh = parseInt(chapterNum, 10) || 1;
      const bookMeta = BOOKS_66.find((b) => b.id === numericBookId) || BOOKS_66[42];
      const validCh = Math.max(1, Math.min(numericCh, bookMeta.ch));

      STATE.bookId = bookMeta.id;
      STATE.chapter = validCh;
      const newChKey = `${bookMeta.id}:${validCh}`;
      if (window._chReadStartKey !== newChKey) {
        window._chReadStartKey = newChKey;
        window._chReadStartMs = Date.now();
      }
      clearVerseSelection();

      safeStorageSet('tb_last_book', bookMeta.id);
      safeStorageSet('tb_last_ch', validCh);
      if (currentActiveTab === 'bible' && history && history.replaceState) {
        const newHash = `#bible/${bookMeta.id}/${validCh}${targetVerse ? '/' + targetVerse : ''}`;
        if (location.hash !== newHash) history.replaceState({ tab: 'bible' }, '', newHash);
      }
      updateContinueReadingCard();
      recordHistory(bookMeta, validCh);
      updateChapterVisualBanner(bookMeta, validCh);

      const isEn = STATE.lang === 'en';
      const bookLabel = isEn ? bookMeta.en : `${bookMeta.te} (${bookMeta.en})`;
      document.getElementById('reader-book-btn-label').textContent = bookLabel;
      document.getElementById('reader-chapter-btn-label').textContent = isEn ? `Chapter ${validCh}` : `అధ్యాయము ${validCh}`;
      document.getElementById('chapter-heading').textContent = isEn
        ? `${bookMeta.en} - Chapter ${validCh}`
        : `${bookMeta.te} (${bookMeta.en}) - అధ్యాయము ${validCh}`;

      const loader = document.getElementById('reader-loader');
      const container = document.getElementById('verses-container');
      loader.classList.remove('hidden');
      container.classList.add('hidden');

      try {
        const activeVer = STATE.lang === 'en' ? 'kjv' : (STATE.irvMode ? 'irv' : 'bsi');
        STATE.readerVersion = activeVer;
        const scriptLang = activeVer === 'kjv' ? 'en' : 'te';
        const otherLang = scriptLang === 'en' ? 'te' : 'en';
        const useIrv = activeVer === 'irv';
        const [bookJson, altBookJson, irvMap] = await Promise.all([
          fetchBookData(bookMeta.id, scriptLang),
          STATE.bilingualMode ? fetchBookData(bookMeta.id, otherLang).catch(() => null) : Promise.resolve(null),
          useIrv ? fetchTeluguIrvChapter(bookMeta.id, validCh).catch(() => null) : Promise.resolve(null)
        ]);
        if (reqId !== chapterLoadReqId) return;
        document.getElementById('reader-book-btn-label').textContent = bookLabel;
        document.getElementById('reader-chapter-btn-label').textContent = isEn ? `Chapter ${validCh}` : `అధ్యాయము ${validCh}`;
        document.getElementById('chapter-heading').textContent = isEn
          ? `${bookMeta.en} - Chapter ${validCh}`
          : `${bookMeta.te} (${bookMeta.en}) - అధ్యాయము ${validCh}`;
        const chapterObj = bookJson.chapters.find((c) => parseInt(c.chapter, 10) === validCh);
        const altChapterObj = altBookJson && Array.isArray(altBookJson.chapters)
          ? altBookJson.chapters.find((c) => parseInt(c.chapter, 10) === validCh)
          : null;
        const altVerseMap = new Map();
        if (altChapterObj && Array.isArray(altChapterObj.verses)) {
          altChapterObj.verses.forEach((av) => altVerseMap.set(parseInt(av.verse, 10), av.text));
        }
        const verses = chapterObj ? chapterObj.verses : [];

        // If BSI is active, detect any upstream truncated/empty verses (e.g. Exodus 4:21, Gen 42:38, 2 Chr 35:27)
        // and silently fill ONLY those incomplete verses from complete IRV 2019 Telugu.
        const isLikelyTruncatedBsi = (txt, isLast) => {
          const t = String(txt || '').trim();
          if (!t) return true;
          if (t.length >= 120 && /\s[\u0C15-\u0C39]$/.test(t)) return true;
          if (isLast && t.length >= 120 && !/[.?!:;”"'’)\]]$/.test(t) && !/(ఆమేన్‌|ఆమేన్|సెలా)$/.test(t)) return true;
          return false;
        };

        let patchIrvMap = irvMap;
        if (!useIrv && activeVer === 'bsi' && navigator.onLine && verses.length) {
          const needsPatch = verses.some((v, idx) => isLikelyTruncatedBsi(v.text, idx === verses.length - 1));
          if (needsPatch) {
            patchIrvMap = await fetchTeluguIrvChapter(bookMeta.id, validCh).catch(() => null);
            if (reqId !== chapterLoadReqId) return;
          }
        }

        const cachedOverrides = getCachedVerseOverrides(STATE.lang, bookMeta.id, validCh);
        STATE.currentVerses = verses.map((v, idx) => {
          const vNum = parseInt(v.verse, 10);
          const autoPatched = !useIrv && activeVer === 'bsi' && patchIrvMap && patchIrvMap[vNum] && isLikelyTruncatedBsi(v.text, idx === verses.length - 1);
          const rawBaseText = (useIrv && irvMap && irvMap[vNum]) ? irvMap[vNum] : (autoPatched ? patchIrvMap[vNum] : v.text);
          const baseText = (STATE.lang === 'te' && activeVer === 'bsi' && !autoPatched)
            ? normalizeBsiTeluguSpacing(rawBaseText)
            : rawBaseText;
          const overrideText = cachedOverrides[String(vNum)];
          return {
            bookId: bookMeta.id,
            bookTe: bookMeta.te,
            bookEn: bookMeta.en,
            chapter: validCh,
            verse: vNum,
            origText: baseText,
            text: overrideText || baseText,
            adminEdited: Boolean(overrideText),
            irvFallback: Boolean(autoPatched),
            altText: altVerseMap.get(vNum) || ''
          };
        });
        syncChapterVerseOverridesFromCloud(STATE.lang, bookMeta.id, validCh);
        updateIrvButtonUI();

        updateBilingualButtonUI();
        updateMarkChapterReadBtn();
        if (typeof updateChapterInsightCards === 'function') updateChapterInsightCards(STATE.bookId, STATE.chapter);
        loader.classList.add('hidden');
        container.classList.remove('hidden');
        renderVersesList(targetVerse ? parseInt(targetVerse, 10) : null);
        updateOfflineBooksStatus();
        // Silently prefetch next book in background when at the end of a book while online
        if (navigator.onLine && validCh >= bookMeta.ch && bookMeta.id < 66) {
          fetchBookData(bookMeta.id + 1, STATE.lang).catch(() => {});
        }
      } catch (err) {
        if (reqId !== chapterLoadReqId) return;
        document.getElementById('verses-list').innerHTML = `
          <div class="p-4 rounded-xl bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 text-sm">
            ${STATE.lang === 'en'
              ? 'Network error loading chapter. Please check your connection and try again.'
              : 'అధ్యాయము లోడ్ చేయడంలో ఇంటర్నెట్ సమస్య ఏర్పడింది. దయచేసి మీ నెట్‌వర్క్ తనిఖీ చేసి మళ్ళీ ప్రయత్నించండి.'}
          </div>`;
      } finally {
        if (reqId === chapterLoadReqId) {
          loader.classList.add('hidden');
          container.classList.remove('hidden');
        }
      }
    }

    function renderVersesList(targetVerse = null) {
      const listEl = document.getElementById('verses-list');
      listEl.innerHTML = '';

      STATE.currentVerses.forEach((v) => {
        const key = `${v.bookId}:${v.chapter}:${v.verse}`;
        const isSelected = STATE.selectedVerses.has(v.verse);
        const hlColor = STATE.highlights[key];

        const div = document.createElement('div');
        div.id = `verse-${v.verse}`;
        div.onclick = () => {
          const sel = window.getSelection ? window.getSelection().toString().trim() : '';
          if (sel) return;
          saveLastReadVerse(v.bookId, v.chapter, v.verse);
          toggleVerseSelection(v.verse);
        };
        div.style.fontSize = `${STATE.fontSize}px`;
        div.className = `telugu-scripture cursor-pointer px-2.5 py-1 rounded-xl transition select-text ${
          isSelected ? 'ring-2 ring-gold-500 bg-gold-100/70 dark:bg-navy-800' : 'hover:bg-slate-100/70 dark:hover:bg-navy-800/40'
        }`;

        if (hlColor && !isSelected) {
          div.style.backgroundColor = hlColor;
          div.classList.add('dark:text-slate-900');
        }

        const noteBm = STATE.bookmarks.find((bm) => bm.bookId === v.bookId && bm.chapter === v.chapter && bm.note && String(bm.verseRange).split(/[-,]/).map((n) => parseInt(n, 10)).includes(v.verse));
        const hasRefs = typeof VERSE_CROSS_REFS !== 'undefined' && Array.isArray(VERSE_CROSS_REFS[key]) && VERSE_CROSS_REFS[key].length > 0;
        const isAdminMode = sessionStorage.getItem('tb_dev_mode') === 'true';
        div.innerHTML = `
          <span class="font-bold text-navy-900 dark:text-gold-400 mr-2 text-sm align-top ${hlColor && !isSelected ? '!text-navy-900' : ''}">${v.verse}</span>
          <span>${formatGodsWords(v.text, v.bookId, v.chapter, v.verse)}</span>
          ${isAdminMode ? `<button type="button" onclick="event.stopPropagation(); openEditVerseModal(${v.bookId}, ${v.chapter}, ${v.verse})" aria-label="Edit verse" title="Edit verse (Admin)" class="inline-block ml-1.5 text-[11px] px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-400/60 align-middle hover:bg-amber-200 transition">✏️</button>` : ''}
          ${hasRefs ? `<button type="button" onclick="event.stopPropagation(); openCrossRefListModal(${v.bookId}, ${v.chapter}, ${v.verse})" aria-label="${STATE.lang === 'en' ? 'Cross references' : 'సంబంధిత వాక్యాలు'}" title="${STATE.lang === 'en' ? 'Cross-references' : 'సంబంధిత వాక్యాలు'}" class="inline-block ml-1.5 text-[11px] px-1.5 py-0.5 rounded-full bg-gold-100 dark:bg-navy-800 text-navy-900 dark:text-gold-400 border border-gold-500/40 align-middle hover:bg-gold-200 transition">🔗</button>` : ''}
          ${v.irvFallback ? `<span class="inline-block ml-1.5 text-[10px] font-bold px-1.5 py-0.5 rounded bg-gold-100 dark:bg-navy-800 text-navy-900 dark:text-gold-400 align-middle" title="BSI verse was incomplete upstream; showing complete IRV text">IRV</span>` : ''}
          ${noteBm ? `<span class="inline-block ml-1.5 text-xs align-middle" title="${escapeHtml(noteBm.note)}">📝</span>` : ''}
          ${STATE.bilingualMode && v.altText ? `<p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 pl-5 leading-relaxed">${escapeHtml(v.altText)}</p>` : ''}
          ${noteBm ? `<p class="text-xs text-amber-800 dark:text-amber-300 mt-1 pl-5 italic">📝 ${escapeHtml(noteBm.note)}</p>` : ''}
        `;
        listEl.appendChild(div);
      });

      if (targetVerse) {
        const vId = parseInt(targetVerse, 10);
        const scrollAndHighlight = () => {
          const targetEl = document.getElementById(`verse-${vId}`);
          if (!targetEl) return;
          targetEl.style.boxShadow = '0 0 0 2px #D4AF37';
          targetEl.style.backgroundColor = STATE.darkMode ? '#1B3B6B' : '#FEF3C7';
          targetEl.style.borderLeft = '4px solid #D4AF37';
          const rect = targetEl.getBoundingClientRect();
          const targetTop = Math.max(0, window.scrollY + rect.top - (window.innerHeight * 0.35));
          window.scrollTo({ top: targetTop, behavior: 'smooth' });
          setTimeout(() => {
            if (!STATE.selectedVerses.has(vId)) {
              targetEl.style.boxShadow = '';
              targetEl.style.backgroundColor = STATE.highlights[`${STATE.bookId}:${STATE.chapter}:${vId}`] || '';
              targetEl.style.borderLeft = '';
            }
          }, 6000);
        };
        requestAnimationFrame(() => setTimeout(scrollAndHighlight, 100));
      }

      if (typeof isAudioPlaying !== 'undefined' && isAudioPlaying && Array.isArray(audioQueue) && audioQueue[audioVerseIdx]) {
        const activeVerse = audioQueue[audioVerseIdx];
        if (activeVerse.bookId === STATE.bookId && activeVerse.chapter === STATE.chapter) {
          const activeEl = document.getElementById(`verse-${activeVerse.verse}`);
          if (activeEl) activeEl.classList.add('audio-speaking-verse', 'ring-2', 'ring-gold-400');
        }
      }
    }

    // ==================== AUDIO BIBLE (WEB SPEECH API - TELUGU ACCENT) ====================
    let isAudioPlaying = false;
    let isAudioPaused = false;
    let audioVerseIdx = 0;
    let audioQueue = [];
    let audioNextTimer = null;
    let activeSpeechToken = 0;
    let audioIsChapterMode = false;
    let audioSleepTimerId = null;
    let audioSleepMode = 'off';
    let audioWakeLock = null;
    let cachedVoices = [];

    async function acquireWakeLock() {
      if (!('wakeLock' in navigator) || audioWakeLock) return;
      try {
        audioWakeLock = await navigator.wakeLock.request('screen');
        audioWakeLock.addEventListener('release', () => { audioWakeLock = null; });
      } catch (e) {}
    }

    function releaseWakeLock() {
      if (audioWakeLock) {
        audioWakeLock.release().catch(() => {});
        audioWakeLock = null;
      }
    }

    function shouldKeepScreenAwake() {
      const playingAudio = typeof isAudioPlaying !== 'undefined' && isAudioPlaying && !isAudioPaused;
      const readingBible = typeof currentActiveTab !== 'undefined' && currentActiveTab === 'bible';
      return document.visibilityState === 'visible' && (playingAudio || readingBible);
    }

    function syncReadingWakeLock() {
      if (shouldKeepScreenAwake()) {
        acquireWakeLock();
      } else {
        releaseWakeLock();
      }
    }

    document.addEventListener('visibilitychange', () => {
      syncReadingWakeLock();
    });

    // Mobile browsers sometimes require a user gesture before granting Screen Wake Lock
    ['pointerdown', 'touchstart'].forEach((evt) => {
      document.addEventListener(evt, () => {
        if (shouldKeepScreenAwake() && !audioWakeLock) acquireWakeLock();
      }, { passive: true });
    });

    function updateMediaSession(bookName, chapter, verse) {
      if (!('mediaSession' in navigator)) return;
      try {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: `${bookName} ${chapter}:${verse}`,
          artist: STATE.lang === 'en' ? 'Holy Bible Audio' : 'తెలుగు పరిశుద్ధ బైబిల్',
          album: `${bookName} - ${STATE.lang === 'en' ? 'Chapter' : 'అధ్యాయము'} ${chapter}`,
          artwork: [{ src: './icon-192.png', sizes: '192x192', type: 'image/png' }]
        });
        navigator.mediaSession.playbackState = isAudioPaused ? 'paused' : 'playing';
        navigator.mediaSession.setActionHandler('play', () => { if (isAudioPaused) togglePauseAudio(); });
        navigator.mediaSession.setActionHandler('pause', () => { if (!isAudioPaused) togglePauseAudio(); });
        navigator.mediaSession.setActionHandler('stop', () => stopChapterAudio());
      } catch (e) {}
    }

    function refreshSpeechVoices() {
      if (!('speechSynthesis' in window)) return;
      cachedVoices = window.speechSynthesis.getVoices() || [];
    }

    if ('speechSynthesis' in window) {
      refreshSpeechVoices();
      window.speechSynthesis.addEventListener('voiceschanged', refreshSpeechVoices);
    }

    const MALE_VOICE_HINT_RE = /\b(mohan|valluvar|prabhat|ravi|hemant|david|mark|george|daniel|guy|andrew|brian|christopher|eric|roger|ryan|jacob|thomas|alex|male)\b/i;

    function getBestSpeechVoice(lang = STATE.lang, preferMale = false) {
      if (!cachedVoices.length) refreshSpeechVoices();
      const prefix = lang === 'en' ? 'en' : 'te';
      const matchingVoices = cachedVoices.filter((v) => v.lang && v.lang.toLowerCase().startsWith(prefix));
      if (!matchingVoices.length) return null;

      const scoreVoice = (v) => {
        let score = 0;
        const name = (v.name || '').toLowerCase();
        const vLang = (v.lang || '').toLowerCase();
        const isMale = MALE_VOICE_HINT_RE.test(name);
        if (lang === 'en') {
          if (vLang === 'en-in' || vLang === 'en-us' || vLang === 'en-gb') score += 10;
          if (name.includes('google') || name.includes('natural')) score += 20;
        } else {
          if (vLang === 'te-in') score += 10;
          if (name.includes('google')) score += 20;
          if (name.includes('natural') || name.includes('online')) score += 15;
          if (name.includes('shruti') || name.includes('valluvar') || name.includes('mohan')) score += 12;
        }
        if (preferMale && isMale) score += 35;
        if (!preferMale && isMale) score -= 6;
        if (!v.localService) score += 5;
        return score;
      };

      return matchingVoices.sort((a, b) => scoreVoice(b) - scoreVoice(a))[0];
    }

    function normalizeTeluguForSpeech(text) {
      return String(text || '')
        .replace(/[“”"‘’']/g, '')
        .replace(/[;:—–]/g, ', ')
        .replace(/\s+/g, ' ')
        .trim();
    }

    function updateAudioPlayerBar(verseObj = null) {
      const bar = document.getElementById('audio-player-bar');
      if (!bar) return;
      if (!isAudioPlaying) {
        bar.classList.add('hidden');
        return;
      }
      bar.classList.remove('hidden');
      const v = verseObj || audioQueue[audioVerseIdx];
      if (v) {
        const bName = STATE.lang === 'en' ? (v.bookEn || v.bookTe) : v.bookTe;
        document.getElementById('audio-bar-ref').textContent = `${bName} ${v.chapter}:${v.verse}`;
        updateMediaSession(bName, v.chapter, v.verse);
      }
      document.getElementById('audio-bar-icon').textContent = isAudioPaused ? '⏸️' : '🔊';
      const isEnUI = STATE.lang === 'en';
      const localizedSource = String(currentAudioSourceLabel || '')
        .replace(/ఆఫ్‌లైన్/g, isEnUI ? 'Offline' : 'ఆఫ్‌లైన్')
        .replace(/BSI ఆడియో/g, isEnUI ? 'BSI Audio' : 'BSI ఆడియో');
      const srcNote = (isMp3AudioMode && localizedSource) ? ` • ${localizedSource}` : '';
      document.getElementById('audio-bar-status').textContent = isAudioPaused
        ? `${isEnUI ? 'Paused' : 'పాజ్'}${srcNote}`
        : `${isEnUI ? 'Playing' : 'వినబడుతోంది'}${srcNote}`;
      document.getElementById('audio-pause-icon').textContent = isAudioPaused ? '▶️' : '⏸️';
      document.getElementById('audio-pause-label').textContent = isAudioPaused
        ? (isEnUI ? 'Resume' : 'కొనసాగించు')
        : (isEnUI ? 'Pause' : 'పాజ్');
      const stopLbl = document.getElementById('audio-stop-label');
      if (stopLbl) stopLbl.textContent = isEnUI ? 'Stop' : 'ఆపు';

      const seekBar = document.getElementById('audio-seek-bar');
      const seekCurr = document.getElementById('audio-seek-current');
      const seekTotal = document.getElementById('audio-seek-total');
      if (seekBar && audioQueue.length > 0) {
        seekBar.max = String(audioQueue.length - 1);
        seekBar.value = String(audioVerseIdx);
        if (seekCurr && v) seekCurr.textContent = `${v.verse}`;
        if (seekTotal) seekTotal.textContent = `${audioQueue[audioQueue.length - 1].verse}`;
      }
    }

    function previewAudioSeek(idxVal) {
      const idx = Math.max(0, Math.min(parseInt(idxVal, 10) || 0, audioQueue.length - 1));
      const v = audioQueue[idx];
      if (!v) return;
      document.getElementById('audio-seek-current').textContent = `${v.verse}`;
      document.getElementById('audio-bar-ref').textContent = `${v.bookTe} ${v.chapter}:${v.verse}`;
    }

    const USFM_BOOK_CODES_66 = [
      'GEN','EXO','LEV','NUM','DEU','JOS','JDG','RUT','1SA','2SA','1KI','2KI','1CH','2CH','EZR','NEH','EST','JOB','PSA','PRO','ECC','SNG','ISA','JER','LAM','EZK','DAN','HOS','JOL','AMO','OBA','JON','MIC','NAM','HAB','ZEP','HAG','ZEC','MAL',
      'MAT','MRK','LUK','JHN','ACT','ROM','1CO','2CO','GAL','EPH','PHP','COL','1TH','2TH','1TI','2TI','TIT','PHM','HEB','JAS','1PE','2PE','1JN','2JN','3JN','JUD','REV'
    ];
    const BIBLE_BRAIN_DEFAULT_KEY = '';
    let isMp3AudioMode = false;
    let mp3VerseTimings = [];

    function getBibleBrainApiKey() {
      return (localStorage.getItem('tb_biblebrain_key') || BIBLE_BRAIN_DEFAULT_KEY || '').trim();
    }

    async function discoverBibleBrainFilesets(apiKey) {
      const cached = safeJsonParse(localStorage.getItem('tb_biblebrain_filesets'), null);
      if (cached && cached.key === apiKey && (cached.te || cached.en)) return cached;

      const pickAudioFileset = async (langCode) => {
        try {
          const res = await fetch(`https://4.dbt.io/api/bibles?language_code=${langCode}&v=4&key=${encodeURIComponent(apiKey)}`);
          if (!res.ok) return null;
          const json = await res.json();
          const bibles = Array.isArray(json.data) ? json.data : [];
          for (const b of bibles) {
            const filesets = (b.filesets && (b.filesets['dbp-prod'] || Object.values(b.filesets).flat())) || [];
            const audioSets = filesets.filter((f) => f && f.type && f.type.startsWith('audio'));
            if (audioSets.length) {
              const ot = audioSets.find((f) => f.size === 'C' || f.size === 'OT' || f.size === 'OTNT');
              const nt = audioSets.find((f) => f.size === 'C' || f.size === 'NT' || f.size === 'OTNT');
              return { ot: (ot || audioSets[0]).id, nt: (nt || audioSets[0]).id };
            }
          }
        } catch (e) {}
        return null;
      };

      const [te, en] = await Promise.all([pickAudioFileset('tel'), pickAudioFileset('eng')]);
      const result = { key: apiKey, te, en };
      if (te || en) safeStorageSet('tb_biblebrain_filesets', JSON.stringify(result));
      return result;
    }

    async function saveBibleBrainKey() {
      const inp = document.getElementById('dev-biblebrain-key');
      const statusEl = document.getElementById('dev-biblebrain-status');
      const key = inp ? inp.value.trim() : '';
      if (!key) {
        localStorage.removeItem('tb_biblebrain_key');
        localStorage.removeItem('tb_biblebrain_filesets');
        if (statusEl) statusEl.textContent = 'Key cleared — using built-in TTS audio.';
        return;
      }
      safeStorageSet('tb_biblebrain_key', key);
      localStorage.removeItem('tb_biblebrain_filesets');
      if (statusEl) statusEl.textContent = 'Testing Bible Brain API key...';
      const filesets = await discoverBibleBrainFilesets(key);
      if (filesets && (filesets.te || filesets.en)) {
        if (statusEl) statusEl.textContent = `Connected! TE: ${filesets.te ? filesets.te.nt : 'N/A'} • EN: ${filesets.en ? filesets.en.nt : 'N/A'}`;
        showToast('Bible Brain MP3 Audio connected 🎧');
      } else {
        if (statusEl) statusEl.textContent = 'Could not verify key or no audio filesets found.';
      }
    }

    async function fetchBibleBrainChapterAudio(bookId, chapter, lang) {
      const apiKey = getBibleBrainApiKey();
      if (!apiKey || !navigator.onLine) return null;
      const usfm = USFM_BOOK_CODES_66[bookId - 1];
      if (!usfm) return null;
      const filesets = await discoverBibleBrainFilesets(apiKey);
      const langSets = lang === 'en' ? filesets.en : filesets.te;
      if (!langSets) return null;
      const filesetId = bookId <= 39 ? (langSets.ot || langSets.nt) : (langSets.nt || langSets.ot);
      if (!filesetId) return null;

      try {
        const res = await fetch(`https://4.dbt.io/api/bibles/filesets/${encodeURIComponent(filesetId)}/${usfm}/${chapter}?v=4&key=${encodeURIComponent(apiKey)}`);
        if (!res.ok) return null;
        const json = await res.json();
        const mp3Url = json && Array.isArray(json.data) && json.data[0] && json.data[0].path;
        if (!mp3Url) return null;

        let timings = [];
        try {
          const tRes = await fetch(`https://4.dbt.io/api/timestamps/${encodeURIComponent(filesetId)}/${usfm}/${chapter}?v=4&key=${encodeURIComponent(apiKey)}`);
          if (tRes.ok) {
            const tJson = await tRes.json();
            if (tJson && Array.isArray(tJson.data)) timings = tJson.data;
          }
        } catch (e) {}
        return { mp3Url, timings };
      } catch (e) {
        return null;
      }
    }

    function hasSpeechEngine() {
      return 'speechSynthesis' in window || !!getBibleBrainApiKey();
    }

    function stepAudioVerse(delta) {
      if (!isAudioPlaying || !audioQueue.length) return;
      const nextIdx = Math.max(0, Math.min(audioVerseIdx + delta, audioQueue.length - 1));
      if (nextIdx === audioVerseIdx) return;
      seekAudioTo(nextIdx);
    }

    function seekAudioTo(idxVal) {
      if (!isAudioPlaying || !audioQueue.length) return;
      const idx = Math.max(0, Math.min(parseInt(idxVal, 10) || 0, audioQueue.length - 1));
      audioVerseIdx = idx;
      if (isMp3AudioMode) {
        const audioEl = document.getElementById('bible-mp3-audio');
        const v = audioQueue[idx];
        if (audioEl && audioEl.duration) {
          const timing = v && mp3VerseTimings.find((t) => parseInt(t.verse_start, 10) === v.verse);
          if (timing) {
            audioEl.currentTime = parseFloat(timing.timestamp) || 0;
          } else if (mp3VerseWeights.length === audioQueue.length) {
            const intro = Math.min(4.0, audioEl.duration * 0.05);
            const outro = Math.min(1.5, audioEl.duration * 0.02);
            const bodyDur = Math.max(1, audioEl.duration - intro - outro);
            audioEl.currentTime = intro + (mp3VerseWeights[idx] || 0) * bodyDur;
          } else {
            audioEl.currentTime = (idx / Math.max(1, audioQueue.length)) * audioEl.duration;
          }
        }
        document.querySelectorAll('.audio-speaking-verse').forEach((el) => {
          el.classList.remove('audio-speaking-verse', 'ring-2', 'ring-gold-400');
        });
        const vEl = v && document.getElementById(`verse-${v.verse}`);
        if (vEl) {
          vEl.classList.add('audio-speaking-verse', 'ring-2', 'ring-gold-400');
          vEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        updateAudioPlayerBar(audioQueue[audioVerseIdx]);
        return;
      }
      activeSpeechToken += 1;
      clearTimeout(audioNextTimer);
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      updateAudioPlayerBar(audioQueue[audioVerseIdx]);
      if (!isAudioPaused) {
        audioNextTimer = setTimeout(speakNextVerse, 120);
      } else {
        const v = audioQueue[audioVerseIdx];
        document.querySelectorAll('.audio-speaking-verse').forEach((el) => {
          el.classList.remove('audio-speaking-verse', 'ring-2', 'ring-gold-400');
        });
        const el = v && document.getElementById(`verse-${v.verse}`);
        if (el) {
          el.classList.add('audio-speaking-verse', 'ring-2', 'ring-gold-400');
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    }

    function stopChapterAudio(fromOther = false) {
      if (!fromOther && typeof stopPrayerAudio === 'function' && isPrayerAudioPlaying) {
        stopPrayerAudio(true);
      }
      if (!fromOther && typeof stopTeachingAudio === 'function' && isTeachingAudioPlaying) {
        stopTeachingAudio(true);
      }
      isAudioPlaying = false;
      isAudioPaused = false;
      isMp3AudioMode = false;
      mp3VerseTimings = [];
      activeSpeechToken += 1;
      clearTimeout(audioNextTimer);
      releaseWakeLock();
      const audioEl = document.getElementById('bible-mp3-audio');
      if (audioEl) {
        audioEl.pause();
        audioEl.removeAttribute('src');
        audioEl.load();
      }
      if ('mediaSession' in navigator) {
        try { navigator.mediaSession.playbackState = 'none'; } catch (e) {}
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      const label = document.getElementById('audio-btn-label');
      if (label) label.textContent = STATE.lang === 'en' ? 'Listen' : 'వినండి';
      document.querySelectorAll('.audio-speaking-verse').forEach((el) => {
        el.classList.remove('audio-speaking-verse', 'ring-2', 'ring-gold-400');
      });
      updateAudioPlayerBar();
      if (typeof updateActionBar === 'function') updateActionBar();
    }

    function togglePauseAudio() {
      if (!isAudioPlaying || (!isMp3AudioMode && !hasSpeechEngine())) return;
      if (isMp3AudioMode) {
        const audioEl = document.getElementById('bible-mp3-audio');
        if (!audioEl) return;
        if (isAudioPaused) {
          isAudioPaused = false;
          acquireWakeLock();
          audioEl.play().catch(() => {});
        } else {
          isAudioPaused = true;
          activeSpeechToken += 1;
          if ('speechSynthesis' in window) window.speechSynthesis.cancel();
          releaseWakeLock();
          audioEl.pause();
        }
        updateAudioPlayerBar();
        if (typeof updateActionBar === 'function') updateActionBar();
        return;
      }
      if (isAudioPaused) {
        isAudioPaused = false;
        acquireWakeLock();
        updateAudioPlayerBar();
      if (typeof updateActionBar === 'function') updateActionBar();
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        } else if (!window.speechSynthesis.speaking) {
          speakNextVerse();
        }
      } else {
        isAudioPaused = true;
        clearTimeout(audioNextTimer);
        releaseWakeLock();
        window.speechSynthesis.pause();
        updateAudioPlayerBar();
      if (typeof updateActionBar === 'function') updateActionBar();
      }
    }

    function clearAudioSleepTimer() {
      clearTimeout(audioSleepTimerId);
      audioSleepTimerId = null;
      audioSleepMode = 'off';
      const sel = document.getElementById('audio-sleep-select');
      if (sel) sel.value = 'off';
    }

    function setAudioSleepTimer(val) {
      clearTimeout(audioSleepTimerId);
      audioSleepTimerId = null;
      audioSleepMode = val || 'off';
      if (val === '15' || val === '30' || val === '45') {
        const mins = parseInt(val, 10);
        audioSleepTimerId = setTimeout(() => {
          stopChapterAudio();
          clearAudioSleepTimer();
          showToast(STATE.lang === 'en' ? `Sleep timer (${mins}m) ended` : `స్లీప్ టైమర్ (${mins} నిమిషాలు) పూర్తయింది`);
        }, mins * 60 * 1000);
        showToast(STATE.lang === 'en' ? `Sleep timer set for ${mins} minutes` : `స్లీప్ టైమర్: ${mins} నిమిషాలు`);
      } else if (val === 'chapter') {
        showToast(STATE.lang === 'en' ? 'Will stop at end of chapter' : 'అధ్యాయము చివర ఆగుతుంది');
      }
    }

    function updateAudioAutoNextUI() {
      const btn = document.getElementById('btn-audio-autonext');
      if (!btn) return;
      const isEn = STATE.lang === 'en';
      btn.textContent = STATE.audioAutoNext
        ? (isEn ? '🔁 Next ✓' : '🔁 తదుపరి ✓')
        : (isEn ? '🔁 Next' : '🔁 తదుపరి');
      btn.title = STATE.audioAutoNext
        ? (isEn ? 'Auto-Next: ON' : 'తదుపరి అధ్యాయం ఆటోమేటిక్: ఆన్')
        : (isEn ? 'Auto-Next: OFF' : 'తదుపరి అధ్యాయం ఆటోమేటిక్: ఆఫ్');
      btn.style.padding = '4px 6px';
      btn.className = STATE.audioAutoNext
        ? 'shrink-0 rounded-lg bg-gold-500 text-navy-900 font-bold whitespace-nowrap'
        : 'shrink-0 rounded-lg bg-white/10 hover:bg-white/20 font-bold text-slate-200 whitespace-nowrap';
    }

    function toggleAudioAutoNext() {
      STATE.audioAutoNext = !STATE.audioAutoNext;
      safeStorageSet('tb_audio_autonext', String(STATE.audioAutoNext));
      updateAudioAutoNextUI();
    }

    async function handleAudioQueueFinished() {
      const shouldAutoNext = audioIsChapterMode && STATE.audioAutoNext && audioSleepMode !== 'chapter';
      const currBook = BOOKS_66.find((b) => b.id === STATE.bookId);
      const hasNext = currBook && (STATE.chapter < currBook.ch || STATE.bookId < 66);
      if (shouldAutoNext && hasNext) {
        let nextB = STATE.bookId;
        let nextC = STATE.chapter + 1;
        if (nextC > currBook.ch) {
          nextB += 1;
          nextC = 1;
        }
        const wasMp3 = isMp3AudioMode;
        await loadChapter(nextB, nextC);
        if (STATE.currentVerses.length > 0) {
          if (wasMp3 && getBibleBrainApiKey() && navigator.onLine) {
            const nextMp3 = await fetchBibleBrainChapterAudio(nextB, nextC, STATE.lang);
            if (nextMp3 && nextMp3.mp3Url) {
              startMp3ChapterAudio(STATE.currentVerses, nextMp3);
              return;
            }
          }
          startAudioQueue(STATE.currentVerses, true);
          return;
        }
      }
      stopChapterAudio();
      if (audioSleepMode === 'chapter') clearAudioSleepTimer();
    }

    function splitSpeechIntoPhrases(text) {
      const cleaned = String(text || '').trim();
      if (!cleaned) return [];
      const segments = cleaned.split(/(?<=[;:.!?])\s+/).filter(Boolean);
      const chunks = [];
      segments.forEach((seg) => {
        const words = seg.trim().split(/\s+/).filter(Boolean);
        if (words.length <= 18) {
          if (words.length) chunks.push(words.join(' '));
          return;
        }
        const mid = Math.ceil(words.length / 2);
        chunks.push(words.slice(0, mid).join(' '));
        chunks.push(words.slice(mid).join(' '));
      });
      return chunks.length ? chunks : [cleaned];
    }

    function speakNextVerse() {
      if (!isAudioPlaying || isAudioPaused || audioVerseIdx >= audioQueue.length) {
        if (audioVerseIdx >= audioQueue.length && isAudioPlaying) handleAudioQueueFinished();
        return;
      }
      const v = audioQueue[audioVerseIdx];
      updateAudioPlayerBar(v);
      document.querySelectorAll('.audio-speaking-verse').forEach((el) => {
        el.classList.remove('audio-speaking-verse', 'ring-2', 'ring-gold-400');
      });
      const el = document.getElementById(`verse-${v.verse}`);
      if (el) {
        el.classList.add('audio-speaking-verse', 'ring-2', 'ring-gold-400');
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      const token = ++activeSpeechToken;
      const speechText = normalizeTeluguForSpeech(v.text);
      const chunks = splitSpeechIntoPhrases(speechText);
      const activeAudioLang = getActiveReaderAudioLang();
      const speechLang = activeAudioLang === 'en' ? 'en-US' : 'te-IN';
      const speechRate = STATE.audioSpeed || 1.0;
      const isGodsVerse = formatGodsWords(v.text, v.bookId, v.chapter, v.verse).includes('words-of-jesus');
      const narratorVoice = getBestSpeechVoice(activeAudioLang, false);
      // Use the single clearest primary Telugu voice at natural pitch (secondary male/0.80 pitch distorts Telugu)
      const bestVoice = activeAudioLang === 'te' ? narratorVoice : (isGodsVerse ? getBestSpeechVoice(activeAudioLang, true) : narratorVoice);
      const hasDistinctMaleVoice = Boolean(
        activeAudioLang !== 'te' && isGodsVerse && bestVoice && narratorVoice && bestVoice.name !== narratorVoice.name
      );
      let chunkIdx = 0;

      const speakChunk = () => {
        if (token !== activeSpeechToken || !isAudioPlaying || isAudioPaused) return;
        if (chunkIdx >= chunks.length) {
          audioVerseIdx += 1;
          audioNextTimer = setTimeout(speakNextVerse, 200);
          return;
        }

        const utter = new SpeechSynthesisUtterance(chunks[chunkIdx]);
        if (bestVoice) {
          utter.voice = bestVoice;
          utter.lang = bestVoice.lang || speechLang;
        } else {
          utter.lang = speechLang;
        }
        utter.rate = isGodsVerse
          ? Math.max(0.5, speechRate * (activeAudioLang === 'te' ? 0.92 : (hasDistinctMaleVoice ? 0.96 : 0.94)))
          : speechRate;
        utter.pitch = (isGodsVerse && activeAudioLang !== 'te' && !hasDistinctMaleVoice) ? 0.92 : 1.0;

        utter.onend = () => {
          if (token !== activeSpeechToken || !isAudioPlaying || isAudioPaused) return;
          chunkIdx += 1;
          if (chunkIdx < chunks.length) {
            audioNextTimer = setTimeout(speakChunk, 60);
          } else {
            audioVerseIdx += 1;
            audioNextTimer = setTimeout(speakNextVerse, 220);
          }
        };
        utter.onerror = (e) => {
          if (token !== activeSpeechToken) return;
          if (e && (e.error === 'canceled' || e.error === 'interrupted')) return;
          console.warn('Speech synthesis error:', e && e.error);
          isAudioPaused = true;
          updateAudioPlayerBar();
      if (typeof updateActionBar === 'function') updateActionBar();
        };
        window.speechSynthesis.speak(utter);
      };

      speakChunk();
    }

    function setAudioSpeed(val) {
      const rate = Math.max(0.25, Math.min(2, parseFloat(val) || 1));
      STATE.audioSpeed = rate;
      safeStorageSet('tb_audio_speed', String(rate));
      if (isMp3AudioMode) {
        const audioEl = document.getElementById('bible-mp3-audio');
        if (audioEl) audioEl.playbackRate = rate;
        return;
      }
      if (isAudioPlaying && !isAudioPaused) {
        seekAudioTo(audioVerseIdx);
      }
    }

    function getActiveReaderAudioLang() {
      return (STATE.readerVersion === 'kjv' || (STATE.lang === 'en' && !STATE.readerVersion)) ? 'en' : 'te';
    }

    function formatEnglishBookForSpeech(name) {
      return String(name || '')
        .replace(/^1\s+/, 'First ')
        .replace(/^2\s+/, 'Second ')
        .replace(/^3\s+/, 'Third ');
    }

    function getWordprojectAudioUrl(bookId, chapter, lang) {
      const code = lang === 'en' ? 1 : 29;
      return `https://audio.wordproject.org/bibles/app/audio/${code}/${bookId}/${chapter}.mp3`;
    }

    function setAudioSource(val) {
      STATE.audioSource = (val === 'wordproject' || val === 'tts') ? val : 'auto';
      safeStorageSet('tb_audio_source', STATE.audioSource);
      const srcSel = document.getElementById('audio-source-select');
      if (srcSel && srcSel.value !== STATE.audioSource) srcSel.value = STATE.audioSource;
      if (isAudioPlaying) {
        stopChapterAudio();
        toggleChapterAudio();
      }
    }

    function populateSettingsAudioSelects() {
      const srcSel = document.getElementById('audio-source-select');
      if (srcSel) srcSel.value = STATE.audioSource || 'auto';
    }

    const OFFLINE_AUDIO_CACHE = 'telugu-bible-audio-v1';

    async function updateOfflineAudioStatus() {
      const el = document.getElementById('offline-audio-status');
      if (!el || !('caches' in window)) return;
      try {
        const cache = await caches.open(OFFLINE_AUDIO_CACHE);
        const keys = await cache.keys();
        const isEn = STATE.lang === 'en';
        el.textContent = keys.length > 0
          ? (isEn ? `✅ ${keys.length} chapter MP3(s) cached offline inside app.` : `✅ ${keys.length} అధ్యాయాల MP3 ఆడియోలు ఆఫ్‌లైన్ కోసం సేవ్ అయ్యాయి.`)
          : (isEn ? 'Played chapters auto-save inside the app for offline listening.' : 'వినే అధ్యాయాలు ఆఫ్‌లైన్ కోసం ఆటోమేటిక్‌గా సేవ్ అవుతాయి.');
      } catch (e) {}
    }

    async function clearOfflineAudioCache() {
      const isEn = STATE.lang === 'en';
      if (!('caches' in window)) return;
      try {
        const cache = await caches.open(OFFLINE_AUDIO_CACHE);
        const keys = await cache.keys();
        if (!keys.length) {
          showToast(isEn ? 'No cached MP3s to clear.' : 'క్లియర్ చేయడానికి సేవ్ అయిన MP3లు లేవు.');
          return;
        }
        await caches.delete(OFFLINE_AUDIO_CACHE);
        await updateOfflineAudioStatus();
        showToast(isEn ? `Cleared ${keys.length} cached MP3(s) 🧹` : `${keys.length} సేవ్ అయిన MP3లు క్లియర్ అయ్యాయి 🧹`);
      } catch (e) {
        showToast(isEn ? 'Could not clear audio cache.' : 'ఆడియో క్యాష్ క్లియర్ చేయలేకపోయాము.');
      }
    }

    async function saveChapterMp3ToAppCache(bookId, ch, lang = 'te') {
      const isEnUI = STATE.lang === 'en';
      if (!('caches' in window)) {
        showToast(isEnUI ? 'Offline audio cache not supported in this browser.' : 'ఈ బ్రౌజర్‌లో ఆఫ్‌లైన్ ఆడియో సేవ్ అందుబాటులో లేదు.');
        return false;
      }
      if (!navigator.onLine) {
        showToast(isEnUI ? 'Connect to internet to save MP3 offline.' : 'MP3 సేవ్ చేయడానికి ఇంటర్నెట్ అవసరం.');
        return false;
      }
      const url = getWordprojectAudioUrl(bookId, ch, lang);
      const book = BOOKS_66.find((b) => b.id === bookId);
      const bName = book ? (isEnUI ? book.en : book.te) : `Book ${bookId}`;
      const langLabel = lang === 'en' ? 'English' : 'తెలుగు';
      showToast(isEnUI ? `Saving ${bName} ${ch} (${langLabel}) offline...` : `${bName} ${ch} (${langLabel}) సేవ్ అవుతోంది...`);
      try {
        const cache = await caches.open(OFFLINE_AUDIO_CACHE);
        const resp = await fetch(url, { mode: 'no-cors' });
        await cache.put(url, resp);
        await updateOfflineAudioStatus();
        showToast(isEnUI ? `✅ Saved ${bName} ${ch} (${langLabel}) inside app!` : `✅ ${bName} ${ch} (${langLabel}) యాప్‌లో ఆఫ్‌లైన్‌లో సేవ్ అయింది!`);
        return true;
      } catch (e) {
        showToast(isEnUI ? 'Could not save MP3. Please try again.' : 'MP3 సేవ్ కాలేదు. మళ్ళీ ప్రయత్నించండి.');
        return false;
      }
    }

    function saveCurrentChapterAudioOffline() {
      const audioLang = getActiveReaderAudioLang();
      saveChapterMp3ToAppCache(STATE.bookId, STATE.chapter, audioLang);
    }

    let prefetchedNextKey = '';
    function prefetchNextChapterAudioAndText() {
      if (!STATE.audioAutoNext || !navigator.onLine) return;
      const currBook = BOOKS_66.find((b) => b.id === STATE.bookId);
      if (!currBook) return;
      let nextB = STATE.bookId;
      let nextC = STATE.chapter + 1;
      if (nextC > currBook.ch) {
        if (nextB >= 66) return;
        nextB += 1;
        nextC = 1;
      }
      const audioLang = getActiveReaderAudioLang();
      const key = `${audioLang}:${nextB}:${nextC}`;
      if (prefetchedNextKey === key) return;
      prefetchedNextKey = key;

      // Prefetch book JSON silently for instant transition
      if (typeof fetchBookData === 'function') {
        fetchBookData(nextB, audioLang).catch(() => {});
      }
      // Prefetch next chapter MP3 into persistent offline audio cache
      if ('caches' in window && STATE.audioSource !== 'tts') {
        const nextUrl = getWordprojectAudioUrl(nextB, nextC, audioLang);
        caches.open(OFFLINE_AUDIO_CACHE).then(async (cache) => {
          const hit = await cache.match(nextUrl);
          if (!hit) {
            const resp = await fetch(nextUrl, { mode: 'no-cors' });
            await cache.put(nextUrl, resp);
            if (typeof updateOfflineAudioStatus === 'function') updateOfflineAudioStatus();
          }
        }).catch(() => {});
      }
    }

    async function toggleChapterAudio() {
      if (STATE.readerVersion === 'irv') {
        showToast(STATE.lang === 'en' ? 'Audio is not available for IRV. Switch to BSI or KJV.' : 'IRV వెర్షన్‌కు ఆడియో అందుబాటులో లేదు. BSI లేదా KJV ఎంచుకోండి.');
        return;
      }
      if (isAudioPlaying) {
        stopChapterAudio();
        return;
      }
      if (!STATE.currentVerses.length) return;
      if (STATE.selectedVerses && STATE.selectedVerses.size > 0) clearVerseSelection();

      const audioLang = (STATE.readerVersion === 'kjv' || (STATE.lang === 'en' && !STATE.readerVersion)) ? 'en' : 'te';
      const srcMode = STATE.audioSource || 'auto';
      const wpUrl = getWordprojectAudioUrl(STATE.bookId, STATE.chapter, audioLang);
      const srcLabel = (audioLang === 'te' && STATE.readerVersion === 'irv') ? 'BSI ఆడియో' : (audioLang === 'en' ? 'KJV' : 'BSI');

      // Always play saved offline MP3 immediately when cached inside app (even offline!)
      if (srcMode !== 'tts' && 'caches' in window) {
        try {
          const cache = await caches.open(OFFLINE_AUDIO_CACHE);
          const cached = await cache.match(wpUrl);
          if (cached) {
            startMp3ChapterAudio(STATE.currentVerses, { mp3Url: wpUrl, timings: [], sourceLabel: `${srcLabel} • ఆఫ్‌లైన్` });
            return;
          }
        } catch (e) {}
      }

      if (srcMode !== 'tts' && navigator.onLine) {
        if (srcMode === 'auto' && getBibleBrainApiKey()) {
          const label = document.getElementById('audio-btn-label');
          if (label) label.textContent = '...';
          const mp3Data = await fetchBibleBrainChapterAudio(STATE.bookId, STATE.chapter, audioLang);
          if (mp3Data && mp3Data.mp3Url) {
            startMp3ChapterAudio(STATE.currentVerses, mp3Data);
            return;
          }
        }
        // Real human-recorded Telugu & English MP3 via Wordproject (falls back to offline TTS on error)
        startMp3ChapterAudio(STATE.currentVerses, { mp3Url: wpUrl, timings: [], sourceLabel: srcLabel });
        return;
      }

      if (!hasSpeechEngine()) {
        showToast(STATE.lang === 'en' ? 'Offline audio is not supported in this browser.' : 'ఈ బ్రౌజర్‌లో ఆఫ్‌లైన్ ఆడియో సదుపాయం లేదు');
        return;
      }
      startAudioQueue(STATE.currentVerses, true);
    }

    let mp3VerseWeights = [];
    let currentMp3Url = '';
    let currentAudioSourceLabel = '';

    function buildMp3VerseWeights(verses) {
      if (!verses || !verses.length) return [];
      // Count spoken syllables/characters (excluding spaces/punctuation) + small pause weight
      const weights = verses.map((v) => {
        const cleaned = String(v.text || '').replace(/[\s.,;:!?"'“”‘’—–()[\]]+/g, '');
        return Math.max(12, cleaned.length) + 8;
      });
      const total = weights.reduce((a, b) => a + b, 0) || 1;
      const starts = [];
      let acc = 0;
      for (let i = 0; i < weights.length; i++) {
        starts.push(acc / total);
        acc += weights[i];
      }
      return starts;
    }

    function startMp3ChapterAudio(verses, mp3Data) {
      const audioEl = document.getElementById('bible-mp3-audio');
      if (!audioEl || !verses.length) {
        startAudioQueue(verses, true);
        return;
      }
      stopChapterAudio();
      isMp3AudioMode = true;
      audioIsChapterMode = true;
      audioQueue = verses;
      mp3VerseTimings = Array.isArray(mp3Data.timings) ? mp3Data.timings : [];
      mp3VerseWeights = buildMp3VerseWeights(verses);
      currentMp3Url = mp3Data.mp3Url || '';
      currentAudioSourceLabel = mp3Data.sourceLabel || '';
      isAudioPlaying = true;
      isAudioPaused = false;
      audioVerseIdx = 0;
      acquireWakeLock();

      const label = document.getElementById('audio-btn-label');
      if (label) label.textContent = STATE.lang === 'en' ? 'Stop' : 'ఆపండి';

      audioEl.src = mp3Data.mp3Url;
      audioEl.playbackRate = STATE.audioSpeed || 1.0;

      audioEl.ontimeupdate = () => {
        if (!isAudioPlaying || !isMp3AudioMode) return;
        const t = audioEl.currentTime || 0;
        let activeIdx = 0;
        if (mp3VerseTimings.length) {
          for (let i = 0; i < mp3VerseTimings.length; i++) {
            if (t >= (parseFloat(mp3VerseTimings[i].timestamp) || 0)) {
              const vNum = parseInt(mp3VerseTimings[i].verse_start, 10);
              const qIdx = audioQueue.findIndex((vq) => vq.verse === vNum);
              if (qIdx >= 0) activeIdx = qIdx;
            }
          }
        } else if (audioEl.duration && mp3VerseWeights.length === audioQueue.length) {
          const intro = Math.min(4.0, audioEl.duration * 0.05);
          const outro = Math.min(1.5, audioEl.duration * 0.02);
          const bodyDur = Math.max(1, audioEl.duration - intro - outro);
          const frac = Math.min(0.9999, Math.max(0, (t - intro) / bodyDur));
          for (let i = 0; i < mp3VerseWeights.length; i++) {
            if (frac >= mp3VerseWeights[i]) activeIdx = i;
            else break;
          }
        } else if (audioEl.duration) {
          activeIdx = Math.min(audioQueue.length - 1, Math.floor((t / audioEl.duration) * audioQueue.length));
        }
        if (audioEl.duration && audioEl.currentTime / audioEl.duration >= 0.8) {
          prefetchNextChapterAudioAndText();
        }
        if (activeIdx !== audioVerseIdx) {
          audioVerseIdx = activeIdx;
          const v = audioQueue[audioVerseIdx];
          document.querySelectorAll('.audio-speaking-verse').forEach((el) => {
            el.classList.remove('audio-speaking-verse', 'ring-2', 'ring-gold-400');
          });
          const el = v && document.getElementById(`verse-${v.verse}`);
          if (el) {
            el.classList.add('audio-speaking-verse', 'ring-2', 'ring-gold-400');
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
          updateAudioPlayerBar(v);
        }
      };

      audioEl.onended = () => {
        if (!isAudioPlaying || !isMp3AudioMode) return;
        handleAudioQueueFinished();
      };

      audioEl.onerror = () => {
        if (!isAudioPlaying || !isMp3AudioMode) return;
        showToast(STATE.lang === 'en' ? 'MP3 unavailable, switching to voice TTS' : 'MP3 అందుబాటులో లేదు — వాయిస్ TTS ప్రారంభమవుతోంది');
        startAudioQueue(verses, true);
      };

      updateAudioPlayerBar(audioQueue[0]);
      // Automatically cache played Wordproject MP3 silently in the background for offline listening
      const isEnNow = STATE.lang === 'en';
      const offlineTag = isEnNow ? 'Offline' : 'ఆఫ్‌లైన్';
      if (navigator.onLine && currentMp3Url && currentMp3Url.includes('audio.wordproject.org') && 'caches' in window && !/ఆఫ్‌లైన్|Offline/.test(String(currentAudioSourceLabel))) {
        (async () => {
          try {
            const cache = await caches.open(OFFLINE_AUDIO_CACHE);
            const existing = await cache.match(currentMp3Url);
            if (!existing) {
              const targetUrl = currentMp3Url;
              const resp = await fetch(targetUrl, { mode: 'no-cors' });
              if (currentMp3Url !== targetUrl || audioEl.error) return;
              await cache.put(targetUrl, resp);
              if (currentMp3Url === targetUrl && isAudioPlaying && isMp3AudioMode && !/ఆఫ్‌లైన్|Offline/.test(String(currentAudioSourceLabel))) {
                currentAudioSourceLabel = currentAudioSourceLabel ? `${currentAudioSourceLabel} • ${offlineTag}` : offlineTag;
                updateAudioPlayerBar();
              }
              if (typeof updateOfflineAudioStatus === 'function') updateOfflineAudioStatus();
            }
          } catch (e) {}
        })();
      }
      const startPlay = () => {
        if (!isAudioPlaying || !isMp3AudioMode || isAudioPaused) return;
        audioEl.play().catch(() => {
          startAudioQueue(verses, true);
        });
      };

      // Wordproject English KJV MP3s only announce "Chapter N" without the book name.
      // Speak the book name briefly first so it flows naturally into "Chapter N".
      const isWordprojectEn = getActiveReaderAudioLang() === 'en' && currentMp3Url.includes('audio.wordproject.org');
      if (isWordprojectEn && hasSpeechEngine() && audioQueue[0] && audioQueue[0].bookEn) {
        try {
          const token = ++activeSpeechToken;
          const bookVoice = getBestSpeechVoice('en', false);
          const utter = new SpeechSynthesisUtterance(formatEnglishBookForSpeech(audioQueue[0].bookEn));
          if (bookVoice) {
            utter.voice = bookVoice;
            utter.lang = bookVoice.lang || 'en-US';
          } else {
            utter.lang = 'en-US';
          }
          utter.rate = Math.max(0.85, Math.min(1.15, STATE.audioSpeed || 1.0));
          utter.pitch = 1.0;
          let started = false;
          const proceed = () => {
            if (started || token !== activeSpeechToken) return;
            started = true;
            startPlay();
          };
          utter.onend = () => setTimeout(proceed, 120);
          utter.onerror = proceed;
          window.speechSynthesis.speak(utter);
          setTimeout(proceed, 2500);
          return;
        } catch (e) {}
      }
      startPlay();
    }

    function startAudioQueue(verses, announceChapter = false) {
      if (!hasSpeechEngine()) {
        showToast(STATE.lang === 'en' ? 'Audio is not supported in this browser.' : 'ఈ బ్రౌజర్‌లో ఆడియో సదుపాయం లేదు');
        return;
      }
      if (!verses || !verses.length) return;
      stopChapterAudio();

      refreshSpeechVoices();
      const activeAudioLang = getActiveReaderAudioLang();
      const bestVoice = getBestSpeechVoice(activeAudioLang);
      if (activeAudioLang === 'te' && !bestVoice && cachedVoices.length > 0) {
        showToast(STATE.lang === 'en'
          ? 'Telugu voice not found — use Google Chrome or install the Telugu speech pack for best pronunciation'
          : 'తెలుగు వాయిస్ దొరకలేదు — ఉత్తమ తెలుగు ఉచ్చారణ కోసం Google Chrome లేదా Windows Telugu Speech ప్యాక్ ఉపయోగించండి');
      }

      audioIsChapterMode = !!announceChapter;
      audioQueue = verses;
      isAudioPlaying = true;
      audioVerseIdx = 0;
      acquireWakeLock();
      const label = document.getElementById('audio-btn-label');
      if (label) label.textContent = STATE.lang === 'en' ? 'Stop' : 'ఆపండి';

      if (announceChapter) {
        const first = verses[0];
        const isEn = activeAudioLang === 'en';
        const bookName = isEn ? first.bookEn : first.bookTe;
        const spokenBookName = isEn ? formatEnglishBookForSpeech(bookName) : bookName;
        updateAudioPlayerBar({
          bookTe: first.bookTe,
          bookEn: first.bookEn,
          chapter: first.chapter,
          verse: first.verse
        });
        const introRef = document.getElementById('audio-bar-ref');
        if (introRef) introRef.textContent = isEn ? `${bookName} - Chapter ${first.chapter}` : `${bookName} - అధ్యాయము ${first.chapter}`;

        const token = ++activeSpeechToken;
        const introText = isEn ? `${spokenBookName}, Chapter ${first.chapter}` : normalizeTeluguForSpeech(`${bookName}, అధ్యాయము ${first.chapter}`);
        const intro = new SpeechSynthesisUtterance(introText);
        if (bestVoice) {
          intro.voice = bestVoice;
          intro.lang = bestVoice.lang || (isEn ? 'en-US' : 'te-IN');
        } else {
          intro.lang = isEn ? 'en-US' : 'te-IN';
        }
        intro.rate = STATE.audioSpeed || 1.0;
        intro.pitch = 1.0;
        intro.onend = () => {
          if (token !== activeSpeechToken || !isAudioPlaying || isAudioPaused) return;
          audioNextTimer = setTimeout(speakNextVerse, 280);
        };
        intro.onerror = (e) => {
          if (token !== activeSpeechToken) return;
          if (e && (e.error === 'canceled' || e.error === 'interrupted')) return;
          console.warn('Speech intro error:', e && e.error);
          speakNextVerse();
        };
        audioNextTimer = setTimeout(() => {
          if (token === activeSpeechToken && isAudioPlaying && !isAudioPaused) {
            window.speechSynthesis.speak(intro);
          }
        }, 60);
      } else {
        audioNextTimer = setTimeout(speakNextVerse, 60);
      }
    }

    function listenSelectedVerses() {
      if (STATE.readerVersion === 'irv') {
        showToast(STATE.lang === 'en' ? 'Audio is not available for IRV. Switch to BSI or KJV.' : 'IRV వెర్షన్‌కు ఆడియో అందుబాటులో లేదు. BSI లేదా KJV ఎంచుకోండి.');
        return;
      }
      const selected = getSelectedVerseObjects();
      if (!selected.length) return;
      clearVerseSelection();
      startAudioQueue(selected);
    }

    function prevChapter() {
      if (STATE.chapter > 1) {
        loadChapter(STATE.bookId, STATE.chapter - 1);
      } else if (STATE.bookId > 1) {
        const prevBook = BOOKS_66.find((b) => b.id === STATE.bookId - 1);
        loadChapter(prevBook.id, prevBook.ch);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function goToNextChapterNow() {
      const currBook = BOOKS_66.find((b) => b.id === STATE.bookId);
      if (STATE.chapter < currBook.ch) {
        loadChapter(STATE.bookId, STATE.chapter + 1);
      } else if (STATE.bookId < 66) {
        loadChapter(STATE.bookId + 1, 1);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function nextChapter() {
      if (typeof isCurrentChapterMarkedRead === 'function' && !isCurrentChapterMarkedRead()) {
        const isEn = STATE.lang === 'en';
        const currBook = BOOKS_66.find((b) => b.id === STATE.bookId);
        const titleEl = document.getElementById('chapter-complete-title');
        if (titleEl) titleEl.textContent = isEn ? 'Finished this chapter?' : 'ఈ అధ్యాయం చదవడం అయిందా?';
        const yesBtn = document.querySelector('#modal-chapter-complete button[onclick="confirmCompleteAndNext(true)"]');
        if (yesBtn) yesBtn.textContent = isEn ? '✓ Mark Read & Next →' : '✓ అవును, అయిపోయింది →';
        const skipBtn = document.querySelector('#modal-chapter-complete button[onclick="confirmCompleteAndNext(false)"]');
        if (skipBtn) skipBtn.textContent = isEn ? 'Skip & Next →' : 'ఇంకా లేదు, ముందుకు వెళ్ళండి →';
        const refEl = document.getElementById('chapter-complete-ref');
        if (refEl && currBook) {
          refEl.textContent = isEn
            ? `${currBook.en} - Chapter ${STATE.chapter}`
            : `${currBook.te} - అధ్యాయము ${STATE.chapter}`;
        }
        openModal('modal-chapter-complete');
        return;
      }
      goToNextChapterNow();
    }

    function confirmCompleteAndNext(markRead) {
      closeModal('modal-chapter-complete', true);
      if (markRead && !isCurrentChapterMarkedRead()) {
        toggleCurrentChapterRead();
      }
      goToNextChapterNow();
    }

    (function initChapterSwipeGestures() {
      const readerView = document.getElementById('view-bible');
      if (!readerView) return;
      let startX = 0;
      let startY = 0;
      let startTime = 0;
      let isMultiTouch = false;

      readerView.addEventListener('touchstart', (e) => {
        if (e.touches.length !== 1) {
          isMultiTouch = true;
          return;
        }
        isMultiTouch = false;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        startTime = Date.now();
      }, { passive: true });

      readerView.addEventListener('touchend', (e) => {
        if (isMultiTouch || e.changedTouches.length !== 1) return;
        const selectedText = window.getSelection ? window.getSelection().toString().trim() : '';
        if (selectedText.length > 0) return;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        const dt = Date.now() - startTime;
        if (dt < 600 && Math.abs(dx) > 75 && Math.abs(dx) > Math.abs(dy) * 1.8) {
          if (dx < 0) nextChapter();
          else prevChapter();
        }
      }, { passive: true });
    })();

    // ==================== BOOK & CHAPTER MODAL PICKER ====================
    function openBookSelector(testament = null) {
      const currBook = BOOKS_66.find((b) => b.id === STATE.bookId);
      const activeT = testament || currBook.t;
      const isEn = STATE.lang === 'en';
      document.getElementById('picker-modal-title').textContent = isEn ? 'Select a Book (66 Books)' : 'పుస్తకమును ఎంచుకోండి (66 Books)';
      const otTab = document.getElementById('tab-ot');
      const ntTab = document.getElementById('tab-nt');
      if (otTab) otTab.textContent = isEn ? 'Old Testament (39)' : 'పాత నిబంధన (39)';
      if (ntTab) ntTab.textContent = isEn ? 'New Testament (27)' : 'క్రొత్త నిబంధన (27)';
      document.getElementById('picker-testament-tabs').classList.remove('hidden');
      renderBookList(activeT);
      openModal('modal-picker');
    }

    const BIBLE_CATEGORIES = {
      OT: [
        { id: 'law', en: 'Law', te: 'ధర్మశాస్త్రము', ids: [1, 2, 3, 4, 5], descEn: 'Creation to Mount Sinai — written by Moses (~1446–1406 BC)', descTe: 'సృష్టి నుండి సీనాయి పర్వతం వరకు — మోషే వ్రాసిన గ్రంథములు' },
        { id: 'history', en: 'History', te: 'చరిత్ర', ids: [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17], descEn: 'Entering the Promised Land, Israel’s kings, exile & return (~1400–430 BC)', descTe: 'వాగ్దాన దేశ ప్రవేశం, రాజులు, చెర మరియు తిరిగి రావడం' },
        { id: 'poetry', en: 'Poetry', te: 'కావ్యములు', ids: [19, 22], descEn: 'Inspired songs of praise, prayer, grief & faithful love', descTe: 'స్తుతి, ప్రార్థన, ఓదార్పు మరియు పవిత్ర ప్రేమ గీతాలు' },
        { id: 'wisdom', en: 'Wisdom', te: 'జ్ఞానము', ids: [18, 20, 21], descEn: 'Practical wisdom for suffering, daily choices & meaning of life', descTe: 'కష్టాలలో నమ్మకత్వం, జ్ఞానం మరియు జీవిత అర్థాన్ని నేర్పే గ్రంథములు' },
        { id: 'major', en: 'Major Prophets', te: 'పెద్ద ప్రవక్తలు', ids: [23, 24, 25, 26, 27], descEn: 'Longer prophetic books calling hearts back & foretelling the Messiah (~740–530 BC)', descTe: 'పశ్చాత్తాప పిలుపు మరియు మెస్సీయ రాకడను తెలిపే పెద్ద ప్రవక్తల గ్రంథములు' },
        { id: 'minor', en: 'Minor Prophets', te: 'చిన్న ప్రవక్తలు', ids: [28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39], descEn: '12 shorter prophetic voices of justice, mercy & hope (~840–430 BC)', descTe: 'న్యాయం, దయ మరియు నిరీక్షణను ప్రకటించే 12 చిన్న ప్రవక్తల గ్రంథములు' }
      ],
      NT: [
        { id: 'gospels', en: 'Gospels', te: 'సువార్తలు', ids: [40, 41, 42, 43], descEn: 'The life, miracles, cross & resurrection of Jesus Christ (AD 4–30)', descTe: 'యేసు క్రీస్తు జీవితము, అద్భుతాలు, సిలువ మరియు పునరుత్థానం' },
        { id: 'acts', en: 'Acts / Church History', te: 'అపొ. కార్యములు / సంఘ చరిత్ర', ids: [44], descEn: 'Birth of the early Church after Pentecost — Jerusalem to Rome (AD 30–62)', descTe: 'పెంతెకొస్తు తర్వాత ఆదిమ సంఘ ఎదుగుదల మరియు సువార్త వ్యాప్తి' },
        { id: 'pauline', en: 'Pauline Letters', te: 'పౌలు పత్రికలు', ids: [45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57], descEn: '13 letters from Paul teaching grace, faith & Christlike living (AD 48–67)', descTe: 'కృప, విశ్వాసం మరియు క్రైస్తవ జీవితంపై అపొస్తలుడైన పౌలు 13 పత్రికలు' },
        { id: 'general', en: 'General Letters', te: 'సాధారణ పత్రికలు', ids: [58, 59, 60, 61, 62, 63, 64, 65], descEn: '8 letters to all believers encouraging endurance, wisdom & love', descTe: 'సహనం, జ్ఞానం మరియు ప్రేమను ప్రోత్సహించే 8 సాధారణ పత్రికలు' },
        { id: 'prophecy', en: 'Prophecy', te: 'ప్రవచనము', ids: [66], descEn: 'John’s vision of Christ’s final victory & the new creation (~AD 95)', descTe: 'క్రీస్తు అంతిమ విజయం మరియు క్రొత్త ఆకాశం–క్రొత్త భూమి దర్శనం' }
      ]
    };

    let activeBookPickerTestament = 'OT';
    let activeBookPickerCat = 'ALL';

    function selectBookPickerCategory(catId) {
      activeBookPickerCat = catId || 'ALL';
      renderBookList(activeBookPickerTestament, true);
    }

    function renderBookList(testament, keepCategory = false) {
      if (!keepCategory || testament !== activeBookPickerTestament) {
        activeBookPickerCat = 'ALL';
      }
      activeBookPickerTestament = testament;
      const otBtn = document.getElementById('tab-ot');
      const ntBtn = document.getElementById('tab-nt');
      if (testament === 'OT') {
        otBtn.className = 'py-2 rounded-xl bg-navy-900 text-white font-bold text-sm';
        ntBtn.className = 'py-2 rounded-xl bg-white dark:bg-navy-900 text-slate-700 dark:text-slate-300 font-bold text-sm border border-slate-200 dark:border-slate-700';
      } else {
        ntBtn.className = 'py-2 rounded-xl bg-navy-900 text-white font-bold text-sm';
        otBtn.className = 'py-2 rounded-xl bg-white dark:bg-navy-900 text-slate-700 dark:text-slate-300 font-bold text-sm border border-slate-200 dark:border-slate-700';
      }

      const isEn = STATE.lang === 'en';
      const cats = BIBLE_CATEGORIES[testament] || [];
      const activeCatObj = activeBookPickerCat === 'ALL' ? null : cats.find((c) => c.id === activeBookPickerCat);
      const filtered = BOOKS_66.filter((b) => {
        if (b.t !== testament) return false;
        if (activeCatObj && !activeCatObj.ids.includes(b.id)) return false;
        return true;
      });
      const catLookup = (bookId) => cats.find((c) => c.ids.includes(bookId));

      const pillsHtml = `
        <div class="flex flex-wrap gap-1.5 mb-2.5">
          <button type="button" onclick="selectBookPickerCategory('ALL')" style="padding: 3px 9px;" class="rounded-full text-[11px] font-bold border transition ${activeBookPickerCat === 'ALL' ? 'bg-gold-500 text-navy-900 border-gold-500' : 'bg-white dark:bg-navy-900 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700'}">
            ${isEn ? `All (${testament === 'OT' ? 39 : 27})` : `అన్నీ (${testament === 'OT' ? 39 : 27})`}
          </button>
          ${cats.map((c) => `
            <button type="button" onclick="selectBookPickerCategory('${c.id}')" style="padding: 3px 9px;" class="rounded-full text-[11px] font-bold border transition ${activeBookPickerCat === c.id ? 'bg-navy-900 text-gold-400 border-navy-900' : 'bg-white dark:bg-navy-900 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700'}">
              ${isEn ? `${c.en} (${c.ids.length})` : `${c.te} (${c.ids.length})`}
            </button>
          `).join('')}
        </div>
      `;

      const catHintHtml = activeCatObj
        ? `<p style="padding: 5px 10px;" class="mb-2.5 rounded-xl bg-gold-100/60 dark:bg-navy-800 border border-gold-500/40 text-[11px] font-semibold text-navy-900 dark:text-gold-300 leading-snug">📜 ${escapeHtml(isEn ? activeCatObj.descEn : activeCatObj.descTe)}</p>`
        : '';

      const body = document.getElementById('picker-body');
      body.innerHTML = `${pillsHtml}${catHintHtml}<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${filtered.map((b) => {
          const doneList = Array.isArray(STATE.readChapters[String(b.id)]) ? STATE.readChapters[String(b.id)] : [];
          const doneCnt = doneList.length;
          const isAllDone = doneCnt >= b.ch && b.ch > 0;
          const badgeCls = isAllDone
            ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300'
            : (doneCnt > 0
              ? 'bg-gold-100 dark:bg-navy-800 text-navy-900 dark:text-gold-400'
              : 'bg-slate-100 dark:bg-navy-950 text-slate-600 dark:text-slate-300');
          const badgeTxt = isAllDone ? `✓ ${b.ch}` : (doneCnt > 0 ? `${doneCnt}/${b.ch}` : `${b.ch}`);
          const cObj = catLookup(b.id);
          const subLine = isEn
            ? (activeBookPickerCat === 'ALL' && cObj ? cObj.en : '')
            : `${b.en}${activeBookPickerCat === 'ALL' && cObj ? ` • ${cObj.te}` : ''}`;
          return `
          <button onclick="selectBookForChapterGrid(${b.id})" class="text-left p-3 rounded-xl border ${
            b.id === STATE.bookId ? 'border-gold-500 bg-gold-100/50 dark:bg-navy-800' : 'border-slate-200 dark:border-slate-800 hover:border-gold-500'
          } flex items-center justify-between gap-2">
            <div class="min-w-0">
              <p class="font-bold text-base text-navy-900 dark:text-white truncate">${isEn ? b.en : b.te}</p>
              ${subLine ? `<p class="text-[11px] text-slate-500 truncate">${escapeHtml(subLine)}</p>` : ''}
            </div>
            <span class="shrink-0 text-xs font-bold px-2 py-1 rounded ${badgeCls}">${badgeTxt}</span>
          </button>
        `;
        }).join('')}
      </div>`;
    }

    function selectBookForChapterGrid(bookId) {
      STATE.tempPickerBookId = bookId;
      openChapterGrid(bookId);
    }

    function openChapterGrid(bookId = STATE.bookId) {
      const book = BOOKS_66.find((b) => b.id === bookId);
      const isEn = STATE.lang === 'en';
      document.getElementById('picker-modal-title').textContent = isEn
        ? `${book.en} - Select Chapter`
        : `${book.te} (${book.en}) - అధ్యాయము ఎంచుకోండి`;
      document.getElementById('picker-testament-tabs').classList.add('hidden');

      if (!EXTERNAL_CHAPTER_INSIGHTS && typeof loadChapterSummariesJson === 'function') {
        const expectedBookId = book.id;
        loadChapterSummariesJson().then((loadedData) => {
          if (!loadedData) return;
          const m = document.getElementById('modal-picker');
          const titleEl = document.getElementById('picker-modal-title');
          if (m && !m.classList.contains('hidden') && titleEl && titleEl.textContent.includes(isEn ? 'Select Chapter' : 'అధ్యాయము ఎంచుకోండి')) {
            openChapterGrid(expectedBookId);
          }
        });
      }

      let hasAnySummary = false;
      let buttonsHtml = '';
      for (let i = 1; i <= book.ch; i++) {
        const key = `${book.id}:${i}`;
        const hasSum = Boolean((EXTERNAL_CHAPTER_INSIGHTS && EXTERNAL_CHAPTER_INSIGHTS[key]) || (typeof CHAPTER_INSIGHTS !== 'undefined' && CHAPTER_INSIGHTS[key]));
        if (hasSum) hasAnySummary = true;
        buttonsHtml += `
          <button onclick="openVerseGrid(${book.id}, ${i})" style="position: relative;" class="py-3 rounded-xl font-bold text-base ${
            book.id === STATE.bookId && i === STATE.chapter
              ? 'bg-gold-500 text-navy-900'
              : 'bg-ivory dark:bg-navy-950 border border-slate-200 dark:border-slate-800 hover:border-gold-500'
          }" ${hasSum ? `title="${isEn ? 'Chapter summary available' : 'అధ్యాయం సారాంశం ఉంది'}"` : ''}>${i}${hasSum ? `<span style="position: absolute; top: 2px; right: 4px; font-size: 9px; line-height: 1;" aria-hidden="true">✨</span>` : ''}</button>
        `;
      }

      const quickCh = book.id === STATE.bookId ? STATE.chapter : 1;
      document.getElementById('picker-body').innerHTML = `
        <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
          <button onclick="openBookSelector('${book.t}')" class="text-xs font-bold text-gold-600 dark:text-gold-400">${isEn ? '← All Books' : '← అన్ని పుస్తకములు'}</button>
          <div class="flex items-center gap-2">
            ${hasAnySummary ? `<span class="text-[10.5px] font-semibold text-slate-500 dark:text-slate-400">✨ ${isEn ? 'Summary' : 'సారాంశం'}</span>` : ''}
            <button onclick="chooseChapterFromPicker(${book.id}, ${quickCh})" class="px-2.5 py-1.5 rounded-xl bg-navy-900 text-gold-400 text-xs font-bold whitespace-nowrap">${isEn ? `📖 Whole Chapter (${quickCh})` : `📖 పూర్తి అధ్యాయం (${quickCh})`}</button>
          </div>
        </div>
        <div class="grid grid-cols-5 gap-2.5">${buttonsHtml}</div>
      `;
      openModal('modal-picker');
    }

    async function openVerseGrid(bookId, ch) {
      const numBookId = parseInt(bookId, 10);
      const numCh = parseInt(ch, 10) || 1;
      const book = BOOKS_66.find((b) => b.id === numBookId);
      if (!book) return;
      const isEn = STATE.lang === 'en';
      document.getElementById('picker-modal-title').textContent = isEn
        ? `${book.en} ${numCh} - Select Verse`
        : `${book.te} ${numCh} - వచనము ఎంచుకోండి`;
      document.getElementById('picker-testament-tabs').classList.add('hidden');
      const body = document.getElementById('picker-body');
      body.innerHTML = `
        <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
          <button onclick="openChapterGrid(${book.id})" class="text-xs font-bold text-gold-600 dark:text-gold-400">${isEn ? '← Chapters' : '← అధ్యాయాలు'}</button>
          <button onclick="chooseChapterFromPicker(${book.id}, ${numCh})" class="px-3 py-1.5 rounded-xl bg-navy-900 text-gold-400 text-xs font-bold">${isEn ? '📖 Whole Chapter' : '📖 పూర్తి అధ్యాయం'}</button>
        </div>
        <p class="text-xs text-slate-500 py-4 text-center">${isEn ? 'Loading verses...' : 'వచనములు లోడ్ అవుతున్నాయి...'}</p>
      `;
      openModal('modal-picker');

      let verseCount = 0;
      try {
        const data = await fetchBookData(book.id, STATE.lang);
        const chObj = data && data.chapters && data.chapters.find((c) => parseInt(c.chapter, 10) === numCh);
        if (chObj && Array.isArray(chObj.verses)) verseCount = chObj.verses.length;
      } catch (e) {}

      if (verseCount <= 0) {
        chooseChapterFromPicker(book.id, numCh);
        return;
      }

      let btns = '';
      for (let v = 1; v <= verseCount; v++) {
        btns += `<button onclick="chooseChapterFromPicker(${book.id}, ${numCh}, ${v})" class="py-2.5 rounded-xl font-bold text-sm bg-ivory dark:bg-navy-950 border border-slate-200 dark:border-slate-800 hover:border-gold-500">${v}</button>`;
      }
      body.innerHTML = `
        <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
          <button onclick="openChapterGrid(${book.id})" class="text-xs font-bold text-gold-600 dark:text-gold-400">${isEn ? '← Chapters' : '← అధ్యాయాలు'}</button>
          <button onclick="chooseChapterFromPicker(${book.id}, ${numCh})" class="px-3 py-1.5 rounded-xl bg-navy-900 text-gold-400 text-xs font-bold">${isEn ? '📖 Whole Chapter' : '📖 పూర్తి అధ్యాయం'}</button>
        </div>
        <div style="display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px;">${btns}</div>
      `;
    }

    function chooseChapterFromPicker(bookId, ch, targetVerse = null) {
      closeModal('modal-picker', true);
      STATE.bookId = parseInt(bookId, 10) || STATE.bookId;
      STATE.chapter = parseInt(ch, 10) || 1;
      switchTab('bible', !targetVerse);
      loadChapter(STATE.bookId, STATE.chapter, targetVerse);
    }

    // ==================== MULTI-VERSE SELECTION, HIGHLIGHTS & BOOKMARKS ====================
    function toggleVerseSelection(verseNum) {
      const wasEmpty = STATE.selectedVerses.size === 0;
      if (STATE.selectedVerses.has(verseNum)) {
        STATE.selectedVerses.delete(verseNum);
      } else {
        STATE.selectedVerses.add(verseNum);
      }
      if (wasEmpty && STATE.selectedVerses.size === 1 && history && history.pushState) {
        history.pushState({ tab: currentActiveTab, verseActionBar: true }, '', location.hash || '#bible');
      }
      renderVersesList();
      updateActionBar();
    }

    function clearVerseSelection(fromPopstate = false) {
      STATE.selectedVerses.clear();
      renderVersesList();
      updateActionBar();
      if (!fromPopstate && !isClosingModalFromPopstate && history && history.state && history.state.verseActionBar) {
        isClosingModalFromPopstate = true;
        history.back();
        setTimeout(() => { isClosingModalFromPopstate = false; }, 120);
      }
    }

    // Curated Cross-Reference Verses (bookId:chapter:verse -> related verse targets)
    const VERSE_CROSS_REFS = {
      '43:3:16': [
        { b: 45, c: 5, v: 8, en: 'Rom 5:8', te: 'రోమీ 5:8' },
        { b: 62, c: 4, v: 9, en: '1 Jn 4:9', te: '1 యోహా 4:9' },
        { b: 49, c: 2, v: 8, en: 'Eph 2:8', te: 'ఎఫె 2:8' }
      ],
      '45:8:28': [
        { b: 24, c: 29, v: 11, en: 'Jer 29:11', te: 'యిర్మీ 29:11' },
        { b: 1, c: 50, v: 20, en: 'Gen 50:20', te: 'ఆది 50:20' },
        { b: 45, c: 8, v: 38, en: 'Rom 8:38', te: 'రోమీ 8:38' }
      ],
      '19:23:1': [
        { b: 43, c: 10, v: 11, en: 'Jn 10:11', te: 'యోహా 10:11' },
        { b: 23, c: 40, v: 11, en: 'Isa 40:11', te: 'యెష 40:11' },
        { b: 50, c: 4, v: 19, en: 'Phil 4:19', te: 'ఫిలి 4:19' }
      ],
      '50:4:13': [
        { b: 23, c: 40, v: 31, en: 'Isa 40:31', te: 'యెష 40:31' },
        { b: 47, c: 12, v: 9, en: '2 Cor 12:9', te: '2 కొరిం 12:9' },
        { b: 6, c: 1, v: 9, en: 'Josh 1:9', te: 'యెహో 1:9' }
      ],
      '20:3:5': [
        { b: 19, c: 37, v: 5, en: 'Ps 37:5', te: 'కీర్త 37:5' },
        { b: 59, c: 1, v: 5, en: 'Jas 1:5', te: 'యాకో 1:5' },
        { b: 24, c: 17, v: 7, en: 'Jer 17:7', te: 'యిర్మీ 17:7' }
      ],
      '23:41:10': [
        { b: 6, c: 1, v: 9, en: 'Josh 1:9', te: 'యెహో 1:9' },
        { b: 19, c: 27, v: 1, en: 'Ps 27:1', te: 'కీర్త 27:1' },
        { b: 55, c: 1, v: 7, en: '2 Tim 1:7', te: '2 తిమో 1:7' }
      ],
      '6:1:9': [
        { b: 5, c: 31, v: 6, en: 'Deut 31:6', te: 'ద్వితీ 31:6' },
        { b: 23, c: 41, v: 10, en: 'Isa 41:10', te: 'యెష 41:10' },
        { b: 40, c: 28, v: 20, en: 'Mt 28:20', te: 'మత్త 28:20' }
      ],
      '24:29:11': [
        { b: 45, c: 8, v: 28, en: 'Rom 8:28', te: 'రోమీ 8:28' },
        { b: 20, c: 3, v: 5, en: 'Prov 3:5', te: 'సామె 3:5' },
        { b: 19, c: 138, v: 8, en: 'Ps 138:8', te: 'కీర్త 138:8' }
      ],
      '40:11:28': [
        { b: 19, c: 55, v: 22, en: 'Ps 55:22', te: 'కీర్త 55:22' },
        { b: 60, c: 5, v: 7, en: '1 Pet 5:7', te: '1 పేతు 5:7' },
        { b: 43, c: 14, v: 27, en: 'Jn 14:27', te: 'యోహా 14:27' }
      ],
      '43:14:6': [
        { b: 44, c: 4, v: 12, en: 'Acts 4:12', te: 'అపొ 4:12' },
        { b: 54, c: 2, v: 5, en: '1 Tim 2:5', te: '1 తిమో 2:5' },
        { b: 43, c: 11, v: 25, en: 'Jn 11:25', te: 'యోహా 11:25' }
      ],
      '43:14:27': [
        { b: 50, c: 4, v: 7, en: 'Phil 4:7', te: 'ఫిలి 4:7' },
        { b: 23, c: 26, v: 3, en: 'Isa 26:3', te: 'యెష 26:3' },
        { b: 43, c: 16, v: 33, en: 'Jn 16:33', te: 'యోహా 16:33' }
      ],
      '45:3:23': [
        { b: 45, c: 6, v: 23, en: 'Rom 6:23', te: 'రోమీ 6:23' },
        { b: 62, c: 1, v: 9, en: '1 Jn 1:9', te: '1 యోహా 1:9' },
        { b: 43, c: 3, v: 16, en: 'Jn 3:16', te: 'యోహా 3:16' }
      ],
      '45:6:23': [
        { b: 43, c: 3, v: 16, en: 'Jn 3:16', te: 'యోహా 3:16' },
        { b: 49, c: 2, v: 8, en: 'Eph 2:8', te: 'ఎఫె 2:8' },
        { b: 45, c: 5, v: 8, en: 'Rom 5:8', te: 'రోమీ 5:8' }
      ],
      '45:12:2': [
        { b: 49, c: 4, v: 23, en: 'Eph 4:23', te: 'ఎఫె 4:23' },
        { b: 51, c: 3, v: 2, en: 'Col 3:2', te: 'కొల 3:2' },
        { b: 20, c: 3, v: 6, en: 'Prov 3:6', te: 'సామె 3:6' }
      ],
      '49:2:8': [
        { b: 45, c: 3, v: 24, en: 'Rom 3:24', te: 'రోమీ 3:24' },
        { b: 56, c: 3, v: 5, en: 'Titus 3:5', te: 'తీతు 3:5' },
        { b: 43, c: 3, v: 16, en: 'Jn 3:16', te: 'యోహా 3:16' }
      ],
      '48:5:22': [
        { b: 46, c: 13, v: 4, en: '1 Cor 13:4', te: '1 కొరిం 13:4' },
        { b: 51, c: 3, v: 12, en: 'Col 3:12', te: 'కొల 3:12' },
        { b: 50, c: 4, v: 7, en: 'Phil 4:7', te: 'ఫిలి 4:7' }
      ],
      '46:13:4': [
        { b: 62, c: 4, v: 8, en: '1 Jn 4:8', te: '1 యోహా 4:8' },
        { b: 51, c: 3, v: 14, en: 'Col 3:14', te: 'కొల 3:14' },
        { b: 43, c: 13, v: 34, en: 'Jn 13:34', te: 'యోహా 13:34' }
      ],
      '19:91:1': [
        { b: 19, c: 46, v: 1, en: 'Ps 46:1', te: 'కీర్త 46:1' },
        { b: 19, c: 121, v: 7, en: 'Ps 121:7', te: 'కీర్త 121:7' },
        { b: 20, c: 18, v: 10, en: 'Prov 18:10', te: 'సామె 18:10' }
      ],
      '19:119:105': [
        { b: 20, c: 6, v: 23, en: 'Prov 6:23', te: 'సామె 6:23' },
        { b: 43, c: 8, v: 12, en: 'Jn 8:12', te: 'యోహా 8:12' },
        { b: 55, c: 3, v: 16, en: '2 Tim 3:16', te: '2 తిమో 3:16' }
      ],
      '58:11:1': [
        { b: 47, c: 5, v: 7, en: '2 Cor 5:7', te: '2 కొరిం 5:7' },
        { b: 45, c: 10, v: 17, en: 'Rom 10:17', te: 'రోమీ 10:17' },
        { b: 58, c: 11, v: 6, en: 'Heb 11:6', te: 'హెబ్రీ 11:6' }
      ],
      '59:1:5': [
        { b: 20, c: 2, v: 6, en: 'Prov 2:6', te: 'సామె 2:6' },
        { b: 40, c: 7, v: 7, en: 'Mt 7:7', te: 'మత్త 7:7' },
        { b: 20, c: 3, v: 5, en: 'Prov 3:5', te: 'సామె 3:5' }
      ],
      '60:5:7': [
        { b: 19, c: 55, v: 22, en: 'Ps 55:22', te: 'కీర్త 55:22' },
        { b: 50, c: 4, v: 6, en: 'Phil 4:6', te: 'ఫిలి 4:6' },
        { b: 40, c: 6, v: 25, en: 'Mt 6:25', te: 'మత్త 6:25' }
      ],
      '66:21:4': [
        { b: 23, c: 25, v: 8, en: 'Isa 25:8', te: 'యెష 25:8' },
        { b: 43, c: 14, v: 2, en: 'Jn 14:2', te: 'యోహా 14:2' },
        { b: 66, c: 7, v: 17, en: 'Rev 7:17', te: 'ప్రక 7:17' }
      ],
      '1:1:1': [
        { b: 43, c: 1, v: 1, en: 'Jn 1:1', te: 'యోహా 1:1' },
        { b: 58, c: 11, v: 3, en: 'Heb 11:3', te: 'హెబ్రీ 11:3' },
        { b: 19, c: 33, v: 6, en: 'Ps 33:6', te: 'కీర్త 33:6' }
      ],
      '19:46:1': [
        { b: 19, c: 91, v: 1, en: 'Ps 91:1', te: 'కీర్త 91:1' },
        { b: 23, c: 41, v: 10, en: 'Isa 41:10', te: 'యెష 41:10' },
        { b: 45, c: 8, v: 31, en: 'Rom 8:31', te: 'రోమీ 8:31' }
      ],
      '19:121:1': [
        { b: 19, c: 46, v: 1, en: 'Ps 46:1', te: 'కీర్త 46:1' },
        { b: 19, c: 121, v: 7, en: 'Ps 121:7', te: 'కీర్త 121:7' },
        { b: 20, c: 3, v: 5, en: 'Prov 3:5', te: 'సామె 3:5' }
      ],
      '20:18:10': [
        { b: 19, c: 91, v: 2, en: 'Ps 91:2', te: 'కీర్త 91:2' },
        { b: 19, c: 46, v: 1, en: 'Ps 46:1', te: 'కీర్త 46:1' }
      ],
      '23:40:31': [
        { b: 50, c: 4, v: 13, en: 'Phil 4:13', te: 'ఫిలి 4:13' },
        { b: 19, c: 27, v: 14, en: 'Ps 27:14', te: 'కీర్త 27:14' },
        { b: 47, c: 12, v: 9, en: '2 Cor 12:9', te: '2 కొరిం 12:9' }
      ],
      '23:53:5': [
        { b: 60, c: 2, v: 24, en: '1 Pet 2:24', te: '1 పేతు 2:24' },
        { b: 45, c: 4, v: 25, en: 'Rom 4:25', te: 'రోమీ 4:25' },
        { b: 40, c: 8, v: 17, en: 'Mt 8:17', te: 'మత్త 8:17' }
      ],
      '40:5:3': [
        { b: 42, c: 6, v: 20, en: 'Lk 6:20', te: 'లూకా 6:20' },
        { b: 23, c: 66, v: 2, en: 'Isa 66:2', te: 'యెష 66:2' }
      ],
      '40:6:33': [
        { b: 42, c: 12, v: 31, en: 'Lk 12:31', te: 'లూకా 12:31' },
        { b: 19, c: 37, v: 4, en: 'Ps 37:4', te: 'కీర్త 37:4' },
        { b: 50, c: 4, v: 19, en: 'Phil 4:19', te: 'ఫిలి 4:19' }
      ],
      '40:28:19': [
        { b: 41, c: 16, v: 15, en: 'Mk 16:15', te: 'మార్కు 16:15' },
        { b: 44, c: 1, v: 8, en: 'Acts 1:8', te: 'అపొ 1:8' }
      ],
      '43:1:1': [
        { b: 1, c: 1, v: 1, en: 'Gen 1:1', te: 'ఆది 1:1' },
        { b: 62, c: 1, v: 1, en: '1 Jn 1:1', te: '1 యోహా 1:1' },
        { b: 51, c: 1, v: 16, en: 'Col 1:16', te: 'కొల 1:16' }
      ],
      '43:8:12': [
        { b: 43, c: 1, v: 4, en: 'Jn 1:4', te: 'యోహా 1:4' },
        { b: 19, c: 119, v: 105, en: 'Ps 119:105', te: 'కీర్త 119:105' },
        { b: 40, c: 5, v: 14, en: 'Mt 5:14', te: 'మత్త 5:14' }
      ],
      '43:10:11': [
        { b: 19, c: 23, v: 1, en: 'Ps 23:1', te: 'కీర్త 23:1' },
        { b: 58, c: 13, v: 20, en: 'Heb 13:20', te: 'హెబ్రీ 13:20' },
        { b: 23, c: 40, v: 11, en: 'Isa 40:11', te: 'యెష 40:11' }
      ],
      '44:16:31': [
        { b: 43, c: 3, v: 16, en: 'Jn 3:16', te: 'యోహా 3:16' },
        { b: 45, c: 10, v: 9, en: 'Rom 10:9', te: 'రోమీ 10:9' }
      ],
      '45:8:31': [
        { b: 19, c: 46, v: 1, en: 'Ps 46:1', te: 'కీర్త 46:1' },
        { b: 45, c: 8, v: 28, en: 'Rom 8:28', te: 'రోమీ 8:28' },
        { b: 19, c: 118, v: 6, en: 'Ps 118:6', te: 'కీర్త 118:6' }
      ],
      '45:10:9': [
        { b: 44, c: 16, v: 31, en: 'Acts 16:31', te: 'అపొ 16:31' },
        { b: 43, c: 3, v: 16, en: 'Jn 3:16', te: 'యోహా 3:16' }
      ],
      '47:12:9': [
        { b: 50, c: 4, v: 13, en: 'Phil 4:13', te: 'ఫిలి 4:13' },
        { b: 23, c: 40, v: 29, en: 'Isa 40:29', te: 'యెష 40:29' }
      ],
      '49:6:10': [
        { b: 50, c: 4, v: 13, en: 'Phil 4:13', te: 'ఫిలి 4:13' },
        { b: 6, c: 1, v: 9, en: 'Josh 1:9', te: 'యెహో 1:9' }
      ],
      '50:4:6': [
        { b: 60, c: 5, v: 7, en: '1 Pet 5:7', te: '1 పేతు 5:7' },
        { b: 40, c: 6, v: 25, en: 'Mt 6:25', te: 'మత్త 6:25' },
        { b: 43, c: 14, v: 27, en: 'Jn 14:27', te: 'యోహా 14:27' }
      ],
      '55:1:7': [
        { b: 23, c: 41, v: 10, en: 'Isa 41:10', te: 'యెష 41:10' },
        { b: 45, c: 8, v: 15, en: 'Rom 8:15', te: 'రోమీ 8:15' }
      ],
      '62:1:9': [
        { b: 20, c: 28, v: 13, en: 'Prov 28:13', te: 'సామె 28:13' },
        { b: 19, c: 32, v: 5, en: 'Ps 32:5', te: 'కీర్త 32:5' }
      ],
      '62:4:8': [
        { b: 43, c: 3, v: 16, en: 'Jn 3:16', te: 'యోహా 3:16' },
        { b: 46, c: 13, v: 4, en: '1 Cor 13:4', te: '1 కొరిం 13:4' }
      ]
    };

    async function openCrossRefPreview(bookId, ch, v) {
      const isEn = STATE.lang === 'en';
      const scriptLang = (STATE.readerVersion === 'kjv' || isEn) ? 'en' : 'te';
      const isEnRef = scriptLang === 'en';
      const meta = BOOKS_66.find((b) => b.id === bookId);
      const eyebrowEl = document.getElementById('cross-ref-modal-eyebrow');
      const titleEl = document.getElementById('cross-ref-modal-title');
      const bodyEl = document.getElementById('cross-ref-modal-body');
      const openBtn = document.getElementById('btn-cross-ref-open-chapter');
      const closeBtn = document.getElementById('btn-cross-ref-close');
      if (!titleEl || !bodyEl) return;

      if (eyebrowEl) eyebrowEl.textContent = isEnRef ? '🔗 Cross-Reference' : '🔗 సంబంధిత వాక్యము';
      if (closeBtn) closeBtn.textContent = isEnRef ? 'Close' : 'మూసివేయండి';
      const refTitle = meta
        ? (isEnRef ? `${meta.en} ${ch}:${v}` : `${meta.te} ${ch}:${v}`)
        : `${bookId} ${ch}:${v}`;
      titleEl.textContent = refTitle;
      bodyEl.innerHTML = `<p class="text-xs text-slate-500">${isEnRef ? 'Loading verse...' : 'వాక్యము లోడ్ అవుతోంది...'}</p>`;
      if (openBtn) {
        openBtn.textContent = isEnRef ? '📖 Open Chapter →' : '📖 ఆ అధ్యాయం తెరవండి →';
        openBtn.onclick = () => {
          closeModal('modal-cross-ref', true);
          clearVerseSelection();
          chooseChapterFromPicker(bookId, ch, v);
        };
      }
      openModal('modal-cross-ref');

      try {
        const data = await fetchBookData(bookId, scriptLang);
        const chObj = data && data.chapters && data.chapters.find((c) => parseInt(c.chapter, 10) === ch);
        const vObj = chObj && chObj.verses && chObj.verses.find((x) => parseInt(x.verse, 10) === v);
        if (vObj && vObj.text) {
          bodyEl.innerHTML = `<p class="telugu-scripture text-base text-navy-950 dark:text-white leading-relaxed">${escapeHtml(vObj.text)}</p>`;
        } else {
          bodyEl.innerHTML = `<p class="text-xs text-slate-500">${isEnRef ? 'Verse text not available offline.' : 'ఈ వాక్యము ఆఫ్‌లైన్‌లో అందుబాటులో లేదు.'}</p>`;
        }
      } catch (e) {
        bodyEl.innerHTML = `<p class="text-xs text-slate-500">${isEnRef ? 'Connect to internet to preview this verse.' : 'ఈ వాక్యము చూడటానికి ఇంటర్నెట్ అవసరం.'}</p>`;
      }
    }

    async function openCrossRefListModal(bookId, ch, v) {
      const refs = VERSE_CROSS_REFS[`${bookId}:${ch}:${v}`];
      if (!refs || !refs.length) return;
      const isEn = STATE.lang === 'en';
      const scriptLang = (STATE.readerVersion === 'kjv' || isEn) ? 'en' : 'te';
      const isEnRef = scriptLang === 'en';
      const meta = BOOKS_66.find((b) => b.id === bookId);
      const eyebrowEl = document.getElementById('cross-ref-modal-eyebrow');
      const titleEl = document.getElementById('cross-ref-modal-title');
      const bodyEl = document.getElementById('cross-ref-modal-body');
      const openBtn = document.getElementById('btn-cross-ref-open-chapter');
      const closeBtn = document.getElementById('btn-cross-ref-close');
      if (!titleEl || !bodyEl) return;

      if (eyebrowEl) eyebrowEl.textContent = isEnRef ? '🔗 Cross-References' : '🔗 సంబంధిత వాక్యాలు';
      if (closeBtn) closeBtn.textContent = isEnRef ? 'Close' : 'మూసివేయండి';
      titleEl.textContent = meta
        ? (isEnRef ? `${meta.en} ${ch}:${v}` : `${meta.te} ${ch}:${v}`)
        : `${ch}:${v}`;
      if (openBtn) {
        openBtn.textContent = isEnRef ? '📖 Open First →' : '📖 మొదటిది తెరవండి →';
        openBtn.onclick = () => {
          closeModal('modal-cross-ref', true);
          chooseChapterFromPicker(refs[0].b, refs[0].c, refs[0].v);
        };
      }
      bodyEl.innerHTML = `<p class="text-xs text-slate-500">${isEnRef ? 'Loading related verses...' : 'సంబంధిత వాక్యాలు లోడ్ అవుతున్నాయి...'}</p>`;
      openModal('modal-cross-ref');

      const cards = await Promise.all(refs.map(async (r) => {
        let text = isEnRef ? 'Tap Open to read this verse.' : 'చదవడానికి తెరవండి నొక్కండి.';
        try {
          const data = await fetchBookData(r.b, scriptLang);
          const chObj = data && data.chapters && data.chapters.find((c) => parseInt(c.chapter, 10) === r.c);
          const vObj = chObj && chObj.verses && chObj.verses.find((x) => parseInt(x.verse, 10) === r.v);
          if (vObj && vObj.text) text = vObj.text;
        } catch (e) {}
        const rMeta = BOOKS_66.find((b) => b.id === r.b);
        const fullRefLabel = rMeta
          ? (isEnRef ? `${rMeta.en} ${r.c}:${r.v}` : `${rMeta.te} ${r.c}:${r.v}`)
          : (isEnRef ? r.en : r.te);
        return `
          <div class="p-3 rounded-2xl bg-ivory dark:bg-navy-950 border border-slate-200 dark:border-slate-800 space-y-1">
            <div class="flex items-center justify-between gap-2">
              <span class="font-bold text-xs text-gold-600 dark:text-gold-400">🔗 ${escapeHtml(fullRefLabel)}</span>
              <button type="button" onclick="closeModal('modal-cross-ref', true); chooseChapterFromPicker(${r.b}, ${r.c}, ${r.v})" class="text-[11px] font-bold text-navy-900 dark:text-gold-300 hover:underline">${isEnRef ? 'Open →' : 'తెరవండి →'}</button>
            </div>
            <p class="telugu-scripture text-sm text-navy-950 dark:text-slate-100 leading-relaxed">${escapeHtml(text)}</p>
          </div>`;
      }));
      bodyEl.innerHTML = cards.join('');
    }

    function updateActionBar() {
      const bar = document.getElementById('verse-action-bar');
      if (!bar) return;
      if (STATE.selectedVerses.size === 0) {
        bar.classList.add('hidden');
        bar.style.bottom = '';
      } else {
        bar.classList.remove('hidden');
        const audioBar = document.getElementById('audio-player-bar');
        if (audioBar && !audioBar.classList.contains('hidden')) {
          const audioHeight = audioBar.offsetHeight || 156;
          bar.style.bottom = `${70 + audioHeight + 8}px`;
        } else {
          bar.style.bottom = '74px';
        }
        const count = STATE.selectedVerses.size;
        document.getElementById('selected-count-label').textContent =
          STATE.lang === 'en'
            ? (count === 1 ? '1 verse' : `${count} verses`)
            : (count === 1 ? '1 వాక్యం' : `${count} వాక్యాలు`);
        const crossEl = document.getElementById('verse-cross-refs');
        if (crossEl) {
          const firstV = Array.from(STATE.selectedVerses).sort((a, b) => a - b)[0];
          const refs = STATE.selectedVerses.size === 1 ? VERSE_CROSS_REFS[`${STATE.bookId}:${STATE.chapter}:${firstV}`] : null;
          if (refs && refs.length) {
            const isEn = STATE.lang === 'en';
            crossEl.innerHTML = `<span class="text-slate-300 font-semibold">${isEn ? '🔗 Related:' : '🔗 సంబంధిత:'}</span>` +
              refs.map((r) => `<button type="button" onclick="openCrossRefPreview(${r.b}, ${r.c}, ${r.v})" class="px-2 py-0.5 rounded-full bg-white/15 hover:bg-gold-500 hover:text-navy-900 text-gold-300 font-bold transition">${escapeHtml(isEn ? r.en : r.te)}</button>`).join('');
            crossEl.classList.remove('hidden');
          } else {
            crossEl.innerHTML = '';
            crossEl.classList.add('hidden');
          }
        }
      }
    }

    function getSelectedVerseObjects() {
      const nums = Array.from(STATE.selectedVerses).sort((a, b) => a - b);
      return STATE.currentVerses.filter((v) => nums.includes(v.verse));
    }

    function formatVersesForShare(verseObjs) {
      if (!verseObjs.length) return '';
      const first = verseObjs[0];
      const range = formatVerseRange(verseObjs);
      const body = verseObjs.map((v) => `${v.verse}. ${v.text}`).join('\n');
      return `${body}\n\n— ${first.bookTe} ${first.chapter}:${range} (తెలుగు పరిశుద్ధ బైబిల్)`;
    }

    async function copyTextSafely(text, successMsg) {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        }
        showToast(successMsg);
      } catch (e) {
        showToast(STATE.lang === 'en' ? 'Copy failed. Please try again.' : 'కాపీ చేయడంలో సమస్య ఏర్పడింది');
      }
    }

    let _pendingSharePayload = null;

    function openShareChoiceModal(payload) {
      if (!payload || !payload.text) return;
      _pendingSharePayload = payload;
      openModal('modal-share-choice');
    }

    function confirmShareAsText() {
      const p = _pendingSharePayload;
      closeModal('modal-share-choice', true);
      if (p && p.text) shareTextSafely(p.text);
    }

    async function confirmShareAsImage() {
      const p = _pendingSharePayload;
      closeModal('modal-share-choice', true);
      if (!p) return;
      const isEn = STATE.lang === 'en';
      STATE.statusCardPayload = {
        header: p.header || (isEn ? '✝ Holy Bible' : '✝ పరిశుద్ధ బైబిల్'),
        date: p.date || '',
        textTe: p.textTe || p.imgText || p.text,
        textEn: p.textEn || '',
        refTe: p.refTe || p.ref || '',
        refEn: p.refEn || '',
        text: p.imgText || p.text,
        ref: p.ref || ''
      };
      try {
        await renderStatusCanvas(p.theme || 'photo:sunrise');
        const canvas = document.getElementById('verse-canvas');
        const blob = await new Promise((res) => canvas.toBlob(res, 'image/png'));
        if (blob) {
          const file = new File([blob], p.fileName || 'holy_bible_share.png', { type: 'image/png' });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({ files: [file], title: isEn ? 'Holy Bible' : 'పరిశుద్ధ బైబిల్', text: p.caption || p.text });
            return;
          }
          // Fallback: open Status Card preview modal so user can download/share PNG
          openModal('modal-status-card');
          showToast(isEn ? 'Image ready — tap Download or Share' : 'చిత్రం సిద్ధంగా ఉంది — డౌన్‌లోడ్ లేదా షేర్ చేయండి');
          return;
        }
      } catch (e) {
        if (e && e.name === 'AbortError') return;
      }
      shareTextSafely(p.text);
    }

    async function shareTextSafely(text) {
      if (navigator.share) {
        try {
          await navigator.share({ text });
          return;
        } catch (e) {
          if (e && e.name === 'AbortError') return;
        }
      }
      window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
    }

    function highlightSelected(hexColor) {
      const selected = getSelectedVerseObjects();
      selected.forEach((v) => {
        const key = `${v.bookId}:${v.chapter}:${v.verse}`;
        if (hexColor) STATE.highlights[key] = hexColor;
        else delete STATE.highlights[key];
      });
      safeStorageSet('tb_highlights', JSON.stringify(STATE.highlights));
      if (window.CloudSync) window.CloudSync.saveUserPrefs({ highlights: STATE.highlights });
      clearVerseSelection();
      showToast(STATE.lang === 'en'
        ? (hexColor ? 'Verse highlighted' : 'Highlight removed')
        : (hexColor ? 'వాక్యము హైలైట్ చేయబడింది' : 'హైలైట్ తొలగించబడింది'));
    }

    function copySelectedVerses() {
      const text = formatVersesForShare(getSelectedVerseObjects());
      clearVerseSelection();
      copyTextSafely(text, 'వాక్యము కాపీ చేయబడింది 📋');
    }

    function shareSelectedVerses() {
      const selected = getSelectedVerseObjects();
      if (!selected.length) return;
      const text = formatVersesForShare(selected);
      const first = selected[0];
      const range = formatVerseRange(selected);
      const ref = STATE.lang === 'en' ? `${first.bookEn} ${first.chapter}:${range}` : `${first.bookTe} ${first.chapter}:${range}`;
      const bodyOnly = selected.map((v) => v.text).join(' ');
      clearVerseSelection(true);
      openShareChoiceModal({
        header: STATE.lang === 'en' ? '✝ Holy Bible' : '✝ పరిశుద్ధ బైబిల్',
        text,
        imgText: bodyOnly,
        textTe: STATE.lang === 'en' ? '' : bodyOnly,
        textEn: STATE.lang === 'en' ? bodyOnly : '',
        ref,
        refTe: ref,
        theme: 'photo:sunrise',
        fileName: 'bible_verse.png'
      });
    }

    function openBookmarkModal() {
      const selected = getSelectedVerseObjects();
      if (!selected.length) return;
      const first = selected[0];
      const range = formatVerseRange(selected);
      const existing = STATE.bookmarks.find((bm) => bm.bookId === first.bookId && bm.chapter === first.chapter && bm.verseRange === range);
      document.getElementById('bm-modal-preview').textContent = formatVersesForShare(selected);
      document.getElementById('bm-note').value = existing && existing.note ? existing.note : '';
      if (existing && existing.category) {
        const catEl = document.getElementById('bm-category');
        if (catEl) catEl.value = existing.category;
      }
      openModal('modal-bookmark');
    }

    function confirmSaveBookmark() {
      const selected = getSelectedVerseObjects();
      if (!selected.length) return;
      const first = selected[0];
      const range = formatVerseRange(selected);

      STATE.bookmarks.unshift({
        id: Date.now(),
        bookId: first.bookId,
        bookTe: first.bookTe,
        chapter: first.chapter,
        verseRange: range,
        text: selected.map((v) => `${v.verse}. ${v.text}`).join(' '),
        category: document.getElementById('bm-category').value,
        note: document.getElementById('bm-note').value.trim()
      });
      safeStorageSet('tb_bookmarks', JSON.stringify(STATE.bookmarks));
      if (window.CloudSync) window.CloudSync.saveBookmarkDoc(STATE.bookmarks[0]);
      renderBookmarksList(STATE.activeBookmarkFilter);
      closeModal('modal-bookmark');
      clearVerseSelection();
      showToast(STATE.lang === 'en' ? 'Verse & note saved 🔖' : 'వాక్యము & గమనిక సేవ్ చేయబడ్డాయి 🔖');
    }

    // Merge incoming Firebase Firestore bookmarks with local cache
    window.mergeCloudBookmarks = function (cloudBookmarks) {
      const mergedMap = new Map();
      STATE.bookmarks.forEach((b) => mergedMap.set(String(b.id), b));
      cloudBookmarks.forEach((b) => mergedMap.set(String(b.id), b));
      STATE.bookmarks = Array.from(mergedMap.values()).sort((a, b) => (b.id || 0) - (a.id || 0));
      safeStorageSet('tb_bookmarks', JSON.stringify(STATE.bookmarks));
      renderBookmarksList(STATE.activeBookmarkFilter);
    };

    // Merge incoming Firebase Firestore highlights, readChapters & plans
    window.mergeCloudUserPrefs = function (cloudPrefs) {
      if (!cloudPrefs || typeof cloudPrefs !== 'object') return;
      if (cloudPrefs.highlights && typeof cloudPrefs.highlights === 'object') {
        STATE.highlights = { ...STATE.highlights, ...cloudPrefs.highlights };
        safeStorageSet('tb_highlights', JSON.stringify(STATE.highlights));
        if (STATE.currentVerses.length > 0) renderVersesList();
      }
      if (cloudPrefs.readChapters && typeof cloudPrefs.readChapters === 'object') {
        Object.keys(cloudPrefs.readChapters).forEach((bKey) => {
          const localArr = Array.isArray(STATE.readChapters[bKey]) ? STATE.readChapters[bKey] : [];
          const cloudArr = Array.isArray(cloudPrefs.readChapters[bKey]) ? cloudPrefs.readChapters[bKey] : [];
          STATE.readChapters[bKey] = Array.from(new Set([...localArr, ...cloudArr])).sort((a, b) => a - b);
        });
        safeStorageSet('tb_read_chapters', JSON.stringify(STATE.readChapters));
      }
    };

    // Apply incremental Firestore bookmark additions, updates, and deletions
    window.applyCloudBookmarkChanges = function (changes) {
      const map = new Map(STATE.bookmarks.map((b) => [String(b.id), b]));
      changes.forEach(({ type, data }) => {
        if (!data || data.id == null) return;
        const key = String(data.id);
        if (type === 'removed') map.delete(key);
        else map.set(key, data);
      });
      STATE.bookmarks = Array.from(map.values()).sort((a, b) => (b.id || 0) - (a.id || 0));
      safeStorageSet('tb_bookmarks', JSON.stringify(STATE.bookmarks));
      renderBookmarksList(STATE.activeBookmarkFilter);
    };

    /**
     * Updates the contextual Cloudinary illustration banner at the top of each chapter
     * to help readers visualize the biblical setting (Creation/Law, Psalms/Wisdom, Gospels, Epistles).
     */
    function updateChapterVisualBanner(bookMeta, chapterNum = 1) {
      const imgEl = document.getElementById('chapter-banner-img');
      const pillEl = document.getElementById('chapter-theme-pill');
      if (!imgEl || !pillEl) return;

      const id = bookMeta.id;
      const isEn = STATE.lang === 'en';
      let imgPath = './images/creation.jpg';
      let categoryLabel = isEn ? 'Creation & Beginnings' : 'సృష్టి & ఆది చరిత్ర';

      if (id === 1) {
        if (chapterNum >= 6 && chapterNum <= 9) {
          imgPath = './images/noah.jpg';
          categoryLabel = isEn ? 'Genesis • Noah & Covenant' : 'ఆదికాండము • నోవహు నిబంధన';
        } else if (chapterNum <= 11) {
          imgPath = './images/creation.jpg';
          categoryLabel = isEn ? 'Genesis • Creation & Beginnings' : 'ఆదికాండము • సృష్టి & ఆరంభము';
        } else {
          imgPath = './images/sunrise.jpg';
          categoryLabel = isEn ? 'Genesis • Patriarchs & Promise' : 'ఆదికాండము • పితరుల వాగ్దానము';
        }
      } else if (id >= 2 && id <= 5) {
        imgPath = './images/exodus.jpg';
        categoryLabel = isEn ? 'Deliverance & Law' : 'విమోచన & ధర్మశాస్త్రము';
      } else if (id >= 6 && id <= 17) {
        imgPath = './images/kingdom.jpg';
        categoryLabel = isEn ? 'History of Israel & Temple' : 'ఇశ్రాయేలు చరిత్ర & దేవాలయము';
      } else if (id >= 18 && id <= 22) {
        imgPath = './images/shepherd.jpg';
        categoryLabel = isEn ? 'Psalms & Wisdom Books' : 'కీర్తనలు & జ్ఞాన గ్రంథములు';
      } else if (id >= 23 && id <= 39) {
        if (id === 23 && chapterNum === 53) {
          imgPath = './images/cross.jpg';
          categoryLabel = isEn ? 'Isaiah 53 • Messianic Prophecy' : 'యెషయా 53 • మెస్సీయ ప్రవచనము';
        } else {
          imgPath = './images/sunrise.jpg';
          categoryLabel = isEn ? 'The Prophets' : 'ప్రవక్తల గ్రంథములు';
        }
      } else if (id >= 40 && id <= 43) {
        const isNativity = (id === 40 && chapterNum <= 2) || (id === 42 && chapterNum <= 2);
        const isSermon = (id === 40 && chapterNum >= 5 && chapterNum <= 7) || (id === 42 && chapterNum === 6);
        const isPassion =
          (id === 40 && chapterNum >= 26) ||
          (id === 41 && chapterNum >= 14) ||
          (id === 42 && chapterNum >= 22) ||
          (id === 43 && chapterNum >= 18);

        if (isPassion) {
          imgPath = './images/cross.jpg';
          categoryLabel = isEn ? 'Gospels • Cross & Resurrection' : 'సువార్తలు • సిలువ & పునరుత్థానము';
        } else if (isNativity) {
          imgPath = './images/nativity.jpg';
          categoryLabel = isEn ? 'Gospels • Birth of Jesus' : 'సువార్తలు • యేసు జననము';
        } else if (id === 43 && chapterNum === 10) {
          imgPath = './images/flock.jpg';
          categoryLabel = isEn ? 'Gospels • The Good Shepherd' : 'సువార్తలు • మంచి కాపరి';
        } else if (isSermon) {
          imgPath = './images/sermon.jpg';
          categoryLabel = isEn ? 'Gospels • Sermon on the Mount' : 'సువార్తలు • కొండమీది ప్రసంగము';
        } else {
          imgPath = './images/galilee.jpg';
          categoryLabel = isEn ? 'Gospels • Life of Jesus Christ' : 'సువార్తలు • యేసు క్రీస్తు జీవితము';
        }
      } else if (id === 44) {
        imgPath = chapterNum <= 2 ? './images/pentecost.jpg' : './images/sermon.jpg';
        categoryLabel = isEn ? 'Acts • Early Church & Spirit' : 'అపొస్తలుల కార్యములు • పరిశుద్ధాత్మ & సంఘము';
      } else if (id === 60) {
        imgPath = './images/flock.jpg';
        categoryLabel = isEn ? 'Grace, Faith & Epistles' : 'కృప, విశ్వాసము & పత్రికలు';
      } else if (id >= 45 && id <= 65) {
        imgPath = './images/cross.jpg';
        categoryLabel = isEn ? 'Grace, Faith & Epistles' : 'కృప, విశ్వాసము & పత్రికలు';
      } else if (id === 66) {
        imgPath = './images/revelation.jpg';
        categoryLabel = isEn ? 'Revelation • New Jerusalem' : 'ప్రకటన • నూతన యెరూషలేము';
      }

      imgEl.src = imgPath;
      pillEl.textContent = categoryLabel;
    }

    // ==================== SEARCH ENGINE (ACROSS CACHED & POPULAR BOOKS) ====================
    let searchDebounceTimer;
    let searchRequestToken = 0;
    let activeRecognition = null;

    function resetVoiceSearchBtn() {
      const btn = document.getElementById('btn-voice-search');
      const statusEl = document.getElementById('search-status');
      if (btn) {
        btn.className = 'px-3.5 py-3 rounded-2xl bg-navy-900 hover:bg-navy-800 text-gold-400 font-bold text-base shrink-0 flex items-center justify-center shadow-sm transition';
        btn.textContent = '🎤';
      }
      if (statusEl && statusEl.textContent.startsWith('🎤')) {
        statusEl.textContent = '';
      }
      activeRecognition = null;
    }

    function toggleVoiceSearch() {
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRec) {
        showToast(STATE.lang === 'en' ? 'Voice search is not supported in this browser' : 'ఈ బ్రౌజర్‌లో వాయిస్ సెర్చ్ అందుబాటులో లేదు');
        return;
      }

      if (activeRecognition) {
        try { activeRecognition.stop(); } catch (e) {}
        resetVoiceSearchBtn();
        return;
      }

      const rec = new SpeechRec();
      activeRecognition = rec;
      rec.lang = STATE.lang === 'en' ? 'en-IN' : 'te-IN';
      rec.interimResults = false;
      rec.maxAlternatives = 1;

      const btn = document.getElementById('btn-voice-search');
      const statusEl = document.getElementById('search-status');
      if (btn) {
        btn.className = 'px-3.5 py-3 rounded-2xl bg-red-600 text-white font-bold text-base shrink-0 flex items-center justify-center shadow-sm animate-pulse';
        btn.textContent = '⏹️';
      }
      if (statusEl) {
        statusEl.textContent = STATE.lang === 'en' ? '🎤 Listening... Speak now' : '🎤 వింటోంది... ఇప్పుడు మాట్లాడండి';
      }

      rec.onresult = (event) => {
        const transcript = event.results && event.results[0] && event.results[0][0] ? event.results[0][0].transcript : '';
        if (transcript) {
          document.getElementById('search-input').value = transcript.replace(/[.,!?]+$/g, '').trim();
          performSearch();
        }
      };

      rec.onerror = (event) => {
        const err = event && event.error;
        if (err && err !== 'aborted') {
          let msgTe = 'స్వరం స్పష్టంగా వినబడలేదు. దయచేసి మళ్ళీ ప్రయత్నించండి.';
          let msgEn = 'Could not hear clearly. Please try again.';
          if (err === 'not-allowed' || err === 'service-not-allowed') {
            msgTe = 'మైక్రోఫోన్ అనుమతి ఇవ్వండి (Allow Microphone)';
            msgEn = 'Microphone permission denied. Please allow mic access.';
          } else if (err === 'network') {
            msgTe = 'వాయిస్ సెర్చ్ కోసం ఇంటర్నెట్ అవసరం';
            msgEn = 'Internet connection required for voice search.';
          }
          showToast(STATE.lang === 'en' ? msgEn : msgTe);
        }
        resetVoiceSearchBtn();
      };

      rec.onend = () => resetVoiceSearchBtn();

      try {
        rec.start();
      } catch (e) {
        resetVoiceSearchBtn();
      }
    }

    function debouncedSearch() {
      clearTimeout(searchDebounceTimer);
      searchDebounceTimer = setTimeout(() => performSearch(), 220);
    }

    function quickSearch(word) {
      clearTimeout(searchDebounceTimer);
      document.getElementById('search-input').value = word;
      performSearch();
    }

    function clearSearch() {
      clearTimeout(searchDebounceTimer);
      searchRequestToken += 1;
      document.getElementById('search-input').value = '';
      document.getElementById('search-results-list').innerHTML = '';
      document.getElementById('search-status').textContent = '';
    }

    const TENGLISH_SEARCH_MAP = {
      yesu: { te: ['యేసు'], en: ['Jesus'] },
      jesus: { te: ['యేసు'], en: ['Jesus'] },
      prema: { te: ['ప్రేమ'], en: ['love', 'charity'] },
      love: { te: ['ప్రేమ'], en: ['love', 'charity'] },
      deva: { te: ['దేవు', 'దేవా'], en: ['God'] },
      devudu: { te: ['దేవుడు'], en: ['God'] },
      god: { te: ['దేవుడు'], en: ['God'] },
      yehova: { te: ['యెహోవా'], en: ['LORD'] },
      lord: { te: ['ప్రభువు', 'యెహోవా'], en: ['LORD', 'Lord'] },
      prabhu: { te: ['ప్రభు'], en: ['Lord'] },
      prardhana: { te: ['ప్రార్థన'], en: ['prayer', 'pray'] },
      prayer: { te: ['ప్రార్థన'], en: ['prayer', 'pray'] },
      viswasam: { te: ['విశ్వాస'], en: ['faith', 'believe'] },
      viswasamu: { te: ['విశ్వాసము'], en: ['faith'] },
      faith: { te: ['విశ్వాస'], en: ['faith'] },
      samadhanam: { te: ['సమాధాన'], en: ['peace'] },
      samadhanamu: { te: ['సమాధానము'], en: ['peace'] },
      peace: { te: ['సమాధాన'], en: ['peace'] },
      krupa: { te: ['కృప'], en: ['grace'] },
      grace: { te: ['కృప'], en: ['grace'] },
      aatma: { te: ['ఆత్మ'], en: ['Spirit', 'spirit'] },
      atma: { te: ['ఆత్మ'], en: ['Spirit', 'spirit'] },
      spirit: { te: ['ఆత్మ'], en: ['Spirit'] },
      siluva: { te: ['సిలువ'], en: ['cross'] },
      cross: { te: ['సిలువ'], en: ['cross'] },
      rakshana: { te: ['రక్షణ'], en: ['salvation'] },
      salvation: { te: ['రక్షణ'], en: ['salvation'] },
      swargam: { te: ['స్వర్గ', 'పరలోక'], en: ['heaven'] },
      paraloka: { te: ['పరలోక'], en: ['heaven'] },
      heaven: { te: ['పరలోక'], en: ['heaven'] },
      velugu: { te: ['వెలుగు'], en: ['light'] },
      light: { te: ['వెలుగు'], en: ['light'] },
      jeevam: { te: ['జీవ'], en: ['life'] },
      life: { te: ['జీవ'], en: ['life'] },
      satyam: { te: ['సత్య'], en: ['truth'] },
      truth: { te: ['సత్య'], en: ['truth'] },
      kreesthu: { te: ['క్రీస్తు'], en: ['Christ'] },
      christ: { te: ['క్రీస్తు'], en: ['Christ'] },
      stuti: { te: ['స్తుతి'], en: ['praise'] },
      praise: { te: ['స్తుతి'], en: ['praise'] },
      kapari: { te: ['కాపరి'], en: ['shepherd'] },
      shepherd: { te: ['కాపరి'], en: ['shepherd'] },
      papam: { te: ['పాప'], en: ['sin'] },
      sin: { te: ['పాప'], en: ['sin'] },
      daya: { te: ['దయ', 'కనికర'], en: ['mercy'] },
      mercy: { te: ['దయ', 'కనికర'], en: ['mercy'] },
      neeti: { te: ['నీతి'], en: ['righteousness'] },
      vakyam: { te: ['వాక్య'], en: ['word'] },
      keertana: { te: ['కీర్తన'], en: ['psalm'] },
      yohanu: { te: ['యోహాను'], en: ['John'] },
      mattayi: { te: ['మత్తయి'], en: ['Matthew'] },
      daaveedu: { te: ['దావీదు'], en: ['David'] }
    };

    function buildSearchTerms(rawQuery) {
      const qLower = rawQuery.toLowerCase();
      const mapped = TENGLISH_SEARCH_MAP[qLower];
      const teTerms = new Set();
      const enTerms = new Set();

      if (/[\u0C00-\u0C7F]/.test(rawQuery)) {
        teTerms.add(rawQuery);
      } else {
        enTerms.add(rawQuery);
      }

      if (mapped) {
        (mapped.te || []).forEach((t) => teTerms.add(t));
        (mapped.en || []).forEach((e) => enTerms.add(e));
      } else if (!/[\u0C00-\u0C7F]/.test(rawQuery)) {
        // Prefix match in Tenglish map for partial typing (e.g., "viswa" -> viswasam)
        Object.keys(TENGLISH_SEARCH_MAP).forEach((key) => {
          if (key.startsWith(qLower) && qLower.length >= 3) {
            (TENGLISH_SEARCH_MAP[key].te || []).forEach((t) => teTerms.add(t));
            (TENGLISH_SEARCH_MAP[key].en || []).forEach((e) => enTerms.add(e));
          }
        });
      }

      return { teTerms: Array.from(teTerms), enTerms: Array.from(enTerms) };
    }

    function openSearchResult(bookId, chapter, verse, resultLang) {
      if (resultLang && resultLang !== STATE.lang) {
        STATE.lang = resultLang;
        STATE.englishLabels = resultLang === 'en';
        safeStorageSet('tb_lang', STATE.lang);
        safeStorageSet('tb_english', STATE.englishLabels);
        applyEnglishLabelVisibility();
        initDailyVerse();
        updateContinueReadingCard();
        renderRecentHistory();
        renderBookmarksList(STATE.activeBookmarkFilter);
        updateOfflineBooksStatus();
      }
      chooseChapterFromPicker(bookId, chapter, verse);
    }

    const BOOK_ALIAS_MAP = {
      mathew: 40, matt: 40, mattayi: 40, mattai: 40, matthai: 40, mathai: 40, 'మత్తై': 40, 'మత్తయ': 40, 'మత్తయ్య': 40,
      marku: 41, mark: 41, 'మార్క్': 41,
      luka: 42, looka: 42, luke: 42, 'లూక్': 42,
      yohanu: 43, johanu: 43, john: 43, 'యోహాన్': 43,
      acts: 44, apostalula: 44, apostalulu: 44,
      romiyulaku: 45, romiyulu: 45, romans: 45,
      keertana: 19, keertanalu: 19, kirtana: 19, kirtanalu: 19, psalm: 19, psalms: 19, 'కీర్తనలు': 19, 'కీర్తన': 19,
      sametalu: 20, samethalu: 20, proverb: 20, proverbs: 20,
      adikandam: 1, adikandamu: 1, genesis: 1,
      nirgamakandam: 2, nirgamakandamu: 2, exodus: 2,
      yesaya: 23, isaiah: 23,
      daniyelu: 27, daniel: 27, 'దానియేల్': 27,
      prakatan: 66, prakatana: 66, revelations: 66, revelation: 66, 'ప్రకటన': 66
    };

    const SPOKEN_NUMBER_WORDS = {
      // Telugu script
      'ఒకటి': '1', 'ఒక': '1', 'రెండు': '2', 'మూడు': '3', 'నాలుగు': '4', 'ఐదు': '5',
      'ఆరు': '6', 'ఏడు': '7', 'ఎనిమిది': '8', 'తొమ్మిది': '9', 'పది': '10',
      'పదకొండు': '11', 'పన్నెండు': '12', 'పదమూడు': '13', 'పదునాలుగు': '14', 'పదిహేను': '15',
      'పదహారు': '16', 'పదిహేడు': '17', 'పద్దెనిమిది': '18', 'పందొమ్మిది': '19', 'ఇరవై': '20',
      'ముప్పై': '30', 'నలభై': '40', 'యాభై': '50',
      // Tenglish
      okati: '1', oka: '1', rendu: '2', mudu: '3', moodu: '3', nalugu: '4', aidu: '5', aidhu: '5',
      aaru: '6', aru: '6', edu: '7', yedu: '7', enimidi: '8', tommidi: '9',
      padi: '10', padhi: '10', padakondu: '11', padakundu: '11', padikundu: '11', pathakondu: '11', padhakondu: '11',
      pannendu: '12', padamudu: '13', padamoodu: '13', padanalugu: '14', padihenu: '15',
      padaharu: '16', palaharu: '16', padihedu: '17', parikhedu: '17', parihedu: '17', paddenimidi: '18', paddhenimidi: '18', pandommidi: '19',
      iravai: '20', muppai: '30', nalabhai: '40', yabhai: '50',
      // English
      one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9', ten: '10',
      eleven: '11', twelve: '12', thirteen: '13', fourteen: '14', fifteen: '15', sixteen: '16', seventeen: '17',
      eighteen: '18', nineteen: '19', twenty: '20', thirty: '30', forty: '40', fifty: '50'
    };

    function convertSpokenNumbersToDigits(str) {
      return str
        .split(/\s+/)
        .map((tok) => {
          const clean = tok.replace(/[.,!?;:]+$/g, '');
          const lower = clean.toLowerCase();
          return SPOKEN_NUMBER_WORDS[lower] || SPOKEN_NUMBER_WORDS[clean] || clean;
        })
        .join(' ');
    }

    function normalizeTeluguFuzzy(str) {
      return String(str || '')
        .replace(/ీ/g, 'ి')
        .replace(/ూ/g, 'ు')
        .replace(/ే/g, 'ె')
        .replace(/ో/g, 'ొ')
        .replace(/ై/g, 'యి')
        .replace(/ౌ/g, 'వు')
        .replace(/[ఖ]/g, 'క')
        .replace(/[ఘ]/g, 'గ')
        .replace(/[ఛ]/g, 'చ')
        .replace(/[ఝ]/g, 'జ')
        .replace(/[ఠ]/g, 'ట')
        .replace(/[ఢ]/g, 'డ')
        .replace(/[థ]/g, 'త')
        .replace(/[ధ]/g, 'ద')
        .replace(/[ఫ]/g, 'ప')
        .replace(/[భ]/g, 'బ')
        .replace(/[శష]/g, 'స');
    }

    function normalizeEnglishFuzzy(str) {
      return String(str || '')
        .toLowerCase()
        .replace(/ph/g, 'f')
        .replace(/([a-z])\1+/g, '$1')
        .replace(/s$/g, '')
        .replace(/[^a-z0-9]/g, '');
    }

    function normalizeTeluguSkeleton(str) {
      return normalizeTeluguFuzzy(str)
        .replace(/[\u0C3E-\u0C4D\u0C01-\u0C03\s,.:;!?]/g, '');
    }

    function normalizeOrdinalsAndFillers(str) {
      return String(str || '')
        .replace(/[,.:;!?]+/g, ' ')
        .replace(/\b(?:first|1st|modati|modhati|madhauti|madhati)\b/gi, '1')
        .replace(/\b(?:second|2nd|rendava|rendova)\b/gi, '2')
        .replace(/\b(?:third|3rd|mudava|moodava)\b/gi, '3')
        .replace(/(?:మొదటి|1వ)/g, '1')
        .replace(/(?:రెండవ|రెండో|2వ)/g, '2')
        .replace(/(?:మూడవ|మూడో|3వ)/g, '3')
        .replace(/\b(?:suvarta|suvartha|grandham|grandhamu|kandam|kandamu|gospel|epistle|letter|book|of|to|the)\b/gi, '')
        .replace(/(?:సువార్త|గ్రంథము|కాండము|రాసిన|వ్రాసిన|పత్రిక)/g, '')
        .replace(/\b(?:yulaku|ulaku|laku|ku)\b/gi, '')
        .replace(/\s+/g, ' ')
        .trim();
    }

    function isSubsequence(needle, hay) {
      let i = 0;
      for (let j = 0; j < hay.length && i < needle.length; j++) {
        if (needle[i] === hay[j]) i++;
      }
      return i === needle.length;
    }

    function bigramSimilarity(a, b) {
      if (!a || !b) return 0;
      if (a === b) return 1;
      const getBigrams = (s) => {
        const set = new Set();
        for (let i = 0; i < s.length - 1; i++) set.add(s.slice(i, i + 2));
        return set;
      };
      const bgA = getBigrams(a);
      const bgB = getBigrams(b);
      if (!bgA.size || !bgB.size) return 0;
      let hit = 0;
      bgA.forEach((g) => { if (bgB.has(g)) hit++; });
      return (2 * hit) / (bgA.size + bgB.size);
    }

    function normalizeEnglishSkeleton(str) {
      const s = normalizeEnglishFuzzy(str).replace(/k/g, 'c').replace(/q/g, 'c').replace(/z/g, 's').replace(/y/g, 'i');
      if (!s) return '';
      return s[0] + s.slice(1).replace(/[aeiou]/g, '');
    }

    function scoreBookMatch(rawQuery, book) {
      const cleaned = normalizeOrdinalsAndFillers(rawQuery);
      const q = cleaned.toLowerCase();
      if (!q) return 0;
      if (BOOK_ALIAS_MAP[q] === book.id || BOOK_ALIAS_MAP[cleaned] === book.id) return 1.0;
      if (book.te === cleaned || book.en.toLowerCase() === q) return 1.0;
      if (book.te.includes(cleaned) || book.en.toLowerCase().startsWith(q)) return 0.92;

      const fuzzyTe = normalizeTeluguFuzzy(cleaned);
      const skelQ = normalizeTeluguSkeleton(cleaned);
      const skelB = normalizeTeluguSkeleton(book.te);
      const fuzzyEnQ = normalizeEnglishFuzzy(cleaned);
      const fuzzyEnB = normalizeEnglishFuzzy(book.en);
      const skelEnQ = normalizeEnglishSkeleton(cleaned);
      const skelEnB = normalizeEnglishSkeleton(book.en);

      let score = 0;
      if (normalizeTeluguFuzzy(book.te).includes(fuzzyTe)) score = Math.max(score, 0.88);
      if (skelQ.length >= 3 && skelB.includes(skelQ)) score = Math.max(score, 0.85);
      if (fuzzyEnQ.length >= 3 && fuzzyEnB.includes(fuzzyEnQ)) score = Math.max(score, 0.85);

      // Subsequence & bigram similarity for STT variations
      if (skelQ.length >= 3) {
        const leadMatch = /^[123]/.test(skelQ) ? (skelB[0] === skelQ[0] ? 0.2 : -0.35) : 0;
        if (isSubsequence(skelQ, skelB)) score = Math.max(score, 0.72 + leadMatch);
        score = Math.max(score, bigramSimilarity(skelQ, skelB) + leadMatch);
      }
      if (fuzzyEnQ.length >= 3) {
        const leadMatch = /^[123]/.test(fuzzyEnQ) ? (fuzzyEnB[0] === fuzzyEnQ[0] ? 0.2 : -0.2) : 0;
        if (isSubsequence(fuzzyEnQ, fuzzyEnB)) score = Math.max(score, 0.72 + leadMatch);
        score = Math.max(score, bigramSimilarity(fuzzyEnQ, fuzzyEnB) + leadMatch);
        if (skelEnQ.length >= 3) {
          score = Math.max(score, bigramSimilarity(skelEnQ, skelEnB) + leadMatch);
          if (isSubsequence(skelEnQ, skelEnB)) score = Math.max(score, 0.68 + leadMatch);
        }
      }
      return score;
    }

    function findTopMatchingBooks(bookQuery, limit = 3) {
      return BOOKS_66
        .map((book) => ({ book, score: scoreBookMatch(bookQuery, book) }))
        .filter((x) => x.score >= 0.42)
        .sort((a, b) => b.score - a.score)
        .slice(0, limit)
        .map((x) => x.book);
    }

    function findBookByQuery(bookQuery) {
      const top = findTopMatchingBooks(bookQuery, 1);
      return top.length ? top[0] : null;
    }

    function parseScriptureReference(rawQuery) {
      // Normalize spoken words like "chapter", "verse", "అధ్యాయము", "వచనము" and spoken number words
      let normalized = rawQuery
        .replace(/[\u0C66-\u0C6F]/g, (d) => String(d.charCodeAt(0) - 0x0C66))
        .replace(/[.,!?]+$/g, '')
        .replace(/\b(?:chapters?|ch|verses?|vs|v)\b/gi, ' ')
        .replace(/(?:అధ్యాయము|అధ్యాయం|వచనము|వచనం)/g, ' ');
      normalized = convertSpokenNumbersToDigits(normalized).replace(/\s+/g, ' ').trim();
      const m = normalized.match(/^(.+?)\s+(\d{1,4})(?:[:/\s.,-]+(\d{1,3}))?$/);
      if (!m) return null;
      const book = findBookByQuery(m[1]);
      if (!book) return null;

      let ch = parseInt(m[2], 10);
      let v = m[3] ? parseInt(m[3], 10) : null;

      // Handle speech recognition merging chapter + verse into one number (e.g. "1012" -> 10:12, "316" -> 3:16)
      if (!v && ch > book.ch && m[2].length >= 3) {
        const s = m[2];
        const ch2 = parseInt(s.slice(0, 2), 10);
        const v2 = parseInt(s.slice(2), 10);
        const ch1 = parseInt(s.slice(0, 1), 10);
        const v1 = parseInt(s.slice(1), 10);
        if (ch2 >= 1 && ch2 <= book.ch && v2 >= 1) {
          ch = ch2;
          v = v2;
        } else if (ch1 >= 1 && ch1 <= book.ch && v1 >= 1) {
          ch = ch1;
          v = v1;
        }
      }

      ch = Math.max(1, Math.min(ch, book.ch));
      return { book, ch, v, bookQuery: m[1] };
    }

    function getSearchHistory() {
      return safeJsonParse(localStorage.getItem('tb_search_history'), []);
    }

    function saveSearchHistory(term) {
      const clean = (term || '').trim();
      if (clean.length < 2) return;
      const list = getSearchHistory().filter((x) => x.toLowerCase() !== clean.toLowerCase());
      list.unshift(clean);
      safeStorageSet('tb_search_history', JSON.stringify(list.slice(0, 6)));
      renderSearchHistory();
    }

    function clearSearchHistory() {
      localStorage.removeItem('tb_search_history');
      renderSearchHistory();
    }

    function renderSearchHistory() {
      const wrap = document.getElementById('search-history-wrap');
      if (!wrap) return;
      const list = getSearchHistory();
      if (!list.length) {
        wrap.classList.add('hidden');
        wrap.innerHTML = '';
        return;
      }
      const isEn = STATE.lang === 'en';
      wrap.classList.remove('hidden');
      wrap.innerHTML = `
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-bold text-slate-500 uppercase tracking-wider">${isEn ? 'Recent Searches' : 'ఇటీవలి శోధనలు'}</span>
          <button onclick="clearSearchHistory()" class="text-[11px] font-semibold text-slate-400 hover:text-crimson-600">${isEn ? 'Clear' : 'తొలగించు'}</button>
        </div>
        <div class="flex flex-wrap gap-1.5">
          ${list.map((term) => `<button onclick="quickSearch(${JSON.stringify(term)})" class="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-navy-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-navy-900 dark:text-slate-200 hover:border-gold-500 transition">🕒 ${escapeHtml(term)}</button>`).join('')}
        </div>
      `;
    }

    async function performSearch() {
      const token = ++searchRequestToken;
      const q = fixTeluguUnicodeOrder(document.getElementById('search-input').value.replace(/[.,!?]+$/g, '').trim());
      const btn = document.getElementById('btn-voice-search');
      const statusEl = document.getElementById('search-status');
      const listEl = document.getElementById('search-results-list');

      if (q.length < 2) {
        statusEl.textContent = '';
        listEl.innerHTML = '';
        renderSearchHistory();
        return;
      }
      saveSearchHistory(q);

      const isEnUI = STATE.lang === 'en';

      // 0. Check direct Book + Chapter (+ Verse) reference (e.g., "మత్తయి 10 11", "Matthew 10:11", "John 3 16")
      const refMatch = parseScriptureReference(q);
      if (refMatch) {
        statusEl.textContent = isEnUI ? 'Loading verse reference...' : 'వాక్యమును లోడ్ చేస్తోంది...';
        const { book, ch, v } = refMatch;
        const [teBook, enBook] = await Promise.all([
          fetchBookData(book.id, 'te').catch(() => null),
          fetchBookData(book.id, 'en').catch(() => null)
        ]);
        if (token !== searchRequestToken) return;

        const refCards = [];
        const addRefCard = (langKey, bData) => {
          if (!bData) return;
          const chObj = bData.chapters.find((c) => parseInt(c.chapter, 10) === ch);
          if (!chObj) return;
          const targetVerses = v
            ? chObj.verses.filter((vo) => parseInt(vo.verse, 10) === v)
            : chObj.verses.slice(0, 3);
          targetVerses.forEach((vo) => {
            refCards.push({
              lang: langKey,
              bookId: book.id,
              bookName: langKey === 'en' ? book.en : `${book.te} (${book.en})`,
              chapter: ch,
              verse: parseInt(vo.verse, 10),
              text: vo.text
            });
          });
        };

        if (STATE.lang === 'en') {
          addRefCard('en', enBook);
          addRefCard('te', teBook);
        } else {
          addRefCard('te', teBook);
          addRefCard('en', enBook);
        }

        if (refCards.length > 0) {
          const altBooks = findTopMatchingBooks(refMatch.bookQuery || '', 4).filter((b) => b.id !== book.id);
          statusEl.textContent = isEnUI
            ? `Found: ${book.en} ${ch}${v ? ':' + v : ''}`
            : `కనుగొనబడింది: ${book.te} (${book.en}) ${ch}${v ? ':' + v : ''}`;
          listEl.innerHTML = `
            <div class="flex flex-wrap gap-2 mb-2">
              <button onclick="chooseChapterFromPicker(${book.id}, ${ch}, ${v || 'null'})" class="px-3.5 py-2 rounded-xl bg-navy-900 text-gold-400 text-xs font-bold">
                📖 ${escapeHtml(isEnUI ? `Open ${book.en} ${ch}${v ? ':' + v : ''}` : `${book.te} (${book.en}) ${ch}${v ? ':' + v : ''} తెరవండి`)} →
              </button>
              ${altBooks.map((b) => `
                <button onclick="chooseChapterFromPicker(${b.id}, ${Math.min(ch, b.ch)}, ${v || 'null'})" class="px-3 py-2 rounded-xl bg-gold-100 dark:bg-navy-800 text-navy-900 dark:text-gold-400 text-xs font-bold">
                  ${escapeHtml(isEnUI ? b.en : `${b.te} (${b.en})`)} →
                </button>
              `).join('')}
            </div>
            ${refCards.map((m) => `
              <div role="button" tabindex="0" onclick="openSearchResult(${m.bookId}, ${m.chapter}, ${m.verse}, '${m.lang}')" class="cursor-pointer p-4 rounded-2xl bg-white dark:bg-navy-900 border border-gold-500/60 hover:border-gold-500 transition">
                <div class="flex items-center justify-between gap-2 mb-1">
                  <p class="font-bold text-sm text-navy-900 dark:text-gold-400">${escapeHtml(m.bookName)} ${m.chapter}:${m.verse}</p>
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gold-100 dark:bg-navy-800 text-navy-900 dark:text-gold-400">${m.lang === 'en' ? 'EN' : 'తెలుగు'}</span>
                </div>
                <p class="telugu-scripture text-base">${escapeHtml(m.text)}</p>
              </div>
            `).join('')}
          `;
          return;
        }
      }

      const { teTerms, enTerms } = buildSearchTerms(q);

      // 1. Check matching Book Names across Telugu, English & Tenglish terms (with universal fuzzy similarity)
      const strippedBookPart = convertSpokenNumbersToDigits(q).replace(/\s+\d+.*$/, '').trim();
      const matchedBooks = findTopMatchingBooks(strippedBookPart || q, 6)
        .filter((b) => STATE.searchTestamentFilter === 'ALL' || b.t === STATE.searchTestamentFilter)
        .slice(0, 4);

      // 2. Load ALL 66 books (from IndexedDB or network) in active language + cached books in other language
      const activeLang = STATE.lang;
      const otherLang = activeLang === 'en' ? 'te' : 'en';
      statusEl.textContent = isEnUI ? 'Loading all 66 books for search...' : 'అన్ని 66 పుస్తకములలో శోధిస్తోంది...';
      await Promise.all([BookDB.loadAll('te'), BookDB.loadAll('en')]);
      const isOfflineSearch = !navigator.onLine;
      if (!isOfflineSearch) {
        const missingIds = BOOKS_66.map((b) => b.id).filter((id) => !BOOK_CACHE[activeLang][id]);
        for (let i = 0; i < missingIds.length; i += 12) {
          if (token !== searchRequestToken) return;
          const batch = missingIds.slice(i, i + 12);
          await Promise.all(batch.map((id) => fetchBookData(id, activeLang).catch(() => null)));
          statusEl.textContent = isEnUI
            ? `Searching all 66 books (${Object.keys(BOOK_CACHE[activeLang]).length}/66)...`
            : `66 పుస్తకములలో వెతుకుతోంది (${Object.keys(BOOK_CACHE[activeLang]).length}/66)...`;
        }
      } else {
        statusEl.textContent = isEnUI
          ? `Offline search across ${Object.keys(BOOK_CACHE[activeLang]).length} cached books...`
          : `ఆఫ్‌లైన్ శోధన (${Object.keys(BOOK_CACHE[activeLang]).length} సేవ్ అయిన పుస్తకాలలో)...`;
      }
      if (token !== searchRequestToken) return;

      const matches = [];
      const scanLangCache = (langKey, terms, caseInsensitive, useFuzzyFallback = false) => {
        if (!terms.length) return;
        const langCache = BOOK_CACHE[langKey] || {};
        const lowerTerms = caseInsensitive ? terms.map((t) => t.toLowerCase()) : terms;
        const fuzzyTerms = useFuzzyFallback
          ? terms.map((t) => (langKey === 'en' ? normalizeEnglishFuzzy(t) : normalizeTeluguFuzzy(t))).filter((t) => t.length >= 3)
          : [];

        Object.keys(langCache).forEach((bIdStr) => {
          const bId = parseInt(bIdStr, 10);
          const meta = BOOKS_66.find((b) => b.id === bId);
          const bData = langCache[bId];
          if (!meta || !bData) return;
          if (STATE.searchTestamentFilter !== 'ALL' && meta.t !== STATE.searchTestamentFilter) return;

          bData.chapters.forEach((chObj) => {
            chObj.verses.forEach((vObj) => {
              if (matches.length >= 90) return;
              const hay = caseInsensitive ? vObj.text.toLowerCase() : vObj.text;
              let matchedTerm = terms.find((_, idx) => hay.includes(lowerTerms[idx]));
              if (!matchedTerm && useFuzzyFallback && fuzzyTerms.length) {
                const fuzzyHay = langKey === 'en' ? normalizeEnglishFuzzy(vObj.text) : normalizeTeluguFuzzy(vObj.text);
                const fIdx = fuzzyTerms.findIndex((ft) => fuzzyHay.includes(ft));
                if (fIdx !== -1) matchedTerm = terms[fIdx] || q;
              }
              if (matchedTerm) {
                matches.push({
                  lang: langKey,
                  bookId: bId,
                  bookName: langKey === 'en' ? meta.en : `${meta.te} (${meta.en})`,
                  chapter: parseInt(chObj.chapter, 10),
                  verse: parseInt(vObj.verse, 10),
                  text: vObj.text,
                  matchedTerm
                });
              }
            });
          });
        });
      };

      // Exact/term scan across all 66 books in active language + cached books in other language
      scanLangCache(activeLang, activeLang === 'en' ? enTerms : teTerms, activeLang === 'en', false);
      scanLangCache(otherLang, otherLang === 'en' ? enTerms : teTerms, otherLang === 'en', false);
      // If few exact matches, run universal fuzzy fallback across all 66 books
      if (matches.length < 5) {
        scanLangCache(activeLang, activeLang === 'en' ? enTerms : teTerms, activeLang === 'en', true);
      }

      const totalBooksSearched = Object.keys(BOOK_CACHE.te || {}).length + Object.keys(BOOK_CACHE.en || {}).length;
      const offlineNote = isOfflineSearch ? (isEnUI ? ' • Offline' : ' • ఆఫ్‌లైన్') : '';
      statusEl.textContent = isEnUI
        ? `Results: ${matches.length} verses (Telugu + English${offlineNote})`
        : `ఫలితాలు: ${matches.length} వాక్యములు (తెలుగు + ఇంగ్లీష్ • ${totalBooksSearched} పుస్తక కాపీలు${offlineNote})`;

      let html = '';
      if (matchedBooks.length > 0) {
        html += `<div class="flex flex-wrap gap-2 mb-2">
          ${matchedBooks.map((b) => `
            <button onclick="chooseChapterFromPicker(${b.id}, 1)" class="px-3 py-1.5 rounded-xl bg-navy-900 text-gold-400 text-xs font-bold">
              📖 ${escapeHtml(isEnUI ? b.en : `${b.te} (${b.en})`)} →
            </button>
          `).join('')}
        </div>`;
      }

      html += matches.map((m) => {
        const safeTerm = escapeHtml(m.matchedTerm).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(`(${safeTerm})`, m.lang === 'en' ? 'gi' : 'g');
        const highlighted = escapeHtml(m.text).replace(
          regex,
          '<mark class="bg-gold-400/60 text-navy-900 font-bold px-1 rounded">$1</mark>'
        );
        const badge = m.lang === 'en' ? 'EN' : 'తెలుగు';
        return `
          <div role="button" tabindex="0" onclick="openSearchResult(${m.bookId}, ${m.chapter}, ${m.verse}, '${m.lang}')" class="cursor-pointer p-4 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 hover:border-gold-500 transition">
            <div class="flex items-center justify-between gap-2 mb-1">
              <p class="font-bold text-sm text-navy-900 dark:text-gold-400">${escapeHtml(m.bookName)} ${m.chapter}:${m.verse}</p>
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gold-100 dark:bg-navy-800 text-navy-900 dark:text-gold-400">${badge}</span>
            </div>
            <p class="telugu-scripture text-base">${highlighted}</p>
          </div>
        `;
      }).join('');

      listEl.innerHTML = html || `<p class="text-sm text-slate-500">${isEnUI ? 'No results found.' : 'ఫలితాలు కనుగొనబడలేదు.'}</p>`;
    }

    // ==================== BOOKMARKS & HISTORY ====================
    function renderBookmarksList(filterCat = STATE.activeBookmarkFilter || 'ALL') {
      STATE.activeBookmarkFilter = filterCat;
      document.querySelectorAll('.bm-filter-btn').forEach((btn) => {
        const active = btn.getAttribute('data-cat') === filterCat;
        btn.className = active
          ? 'bm-filter-btn px-2.5 py-1 rounded-full bg-navy-900 text-white text-xs font-bold shrink-0'
          : 'bm-filter-btn px-2.5 py-1 rounded-full bg-white dark:bg-navy-900 border border-slate-300 dark:border-slate-700 text-xs font-bold shrink-0';
      });

      const container = document.getElementById('bookmarks-list');
      const items = filterCat === 'ALL'
        ? STATE.bookmarks
        : STATE.bookmarks.filter((b) => b.category === filterCat);

      const isEn = STATE.lang === 'en';
      if (!items.length) {
        container.innerHTML = `
          <div class="text-center py-12 bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-slate-800">
            <p class="text-slate-500">${isEn ? 'No verses saved yet. Tap any verse while reading to save it.' : 'ఇంకా ఏ వాక్యములు సేవ్ చేయబడలేదు. బైబిల్ చదువుతున్నప్పుడు వాక్యమును తాకి సేవ్ చేయండి.'}</p>
          </div>`;
        return;
      }

      const catEnMap = { 'ప్రార్థన': 'Prayer', 'వాగ్దానములు': 'Promises', 'విశ్వాసము': 'Faith', 'స్తుతి': 'Praise', 'బలం': 'Strength' };
      container.innerHTML = items.map((bm) => {
        const bMeta = BOOKS_66.find((b) => b.id === Number(bm.bookId));
        const bmBookLabel = isEn && bMeta ? bMeta.en : (bMeta ? bMeta.te : bm.bookTe);
        return `
        <div class="p-4 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 space-y-2">
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-gold-100 dark:bg-navy-800 text-navy-900 dark:text-gold-400">${escapeHtml(isEn ? (catEnMap[bm.category] || bm.category) : bm.category)}</span>
            <div class="flex items-center gap-2.5 shrink-0">
              <button onclick="editBookmarkNote(${Number(bm.id)})" class="text-xs text-navy-700 dark:text-gold-400 font-bold hover:underline">${isEn ? (bm.note ? '✏️ Edit Note' : '➕ Note') : (bm.note ? '✏️ గమనిక మార్చు' : '➕ గమనిక')}</button>
              <button onclick="deleteBookmark(${Number(bm.id)})" class="text-xs text-red-500 font-bold">${isEn ? 'Delete' : 'తొలగించు'}</button>
            </div>
          </div>
          <p onclick="chooseChapterFromPicker(${Number(bm.bookId)}, ${Number(bm.chapter)}, ${parseInt(String(bm.verseRange).split(/[-,]/)[0], 10) || 'null'})" class="cursor-pointer font-bold text-navy-900 dark:text-gold-400">
            ${escapeHtml(bmBookLabel)} ${Number(bm.chapter)}:${escapeHtml(bm.verseRange)}
          </p>
          <p id="bm-text-${Number(bm.id)}" class="telugu-scripture text-base">${escapeHtml(bm.text)}</p>
          ${bm.note ? `<p class="text-xs bg-ivory dark:bg-navy-950 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">🙏 ${isEn ? 'Note' : 'గమనిక'}: ${escapeHtml(bm.note)}</p>` : ''}
        </div>
      `;
      }).join('');

      // Dynamically hydrate saved bookmark verse text in the active language (TE/EN)
      const targetLang = STATE.lang;
      items.forEach((bm) => {
        const bId = Number(bm.bookId);
        const chNum = Number(bm.chapter);
        if (!bId || !chNum) return;
        const verseNums = new Set();
        String(bm.verseRange || '').split(',').forEach((part) => {
          const r = part.trim().split('-').map((n) => parseInt(n, 10));
          if (r.length === 2 && !isNaN(r[0]) && !isNaN(r[1])) {
            for (let i = Math.min(r[0], r[1]); i <= Math.max(r[0], r[1]); i++) verseNums.add(i);
          } else if (!isNaN(r[0])) {
            verseNums.add(r[0]);
          }
        });
        if (!verseNums.size) return;
        fetchBookData(bId, targetLang).then((bookData) => {
          if (STATE.lang !== targetLang || !bookData || !Array.isArray(bookData.chapters)) return;
          const chObj = bookData.chapters.find((c) => parseInt(c.chapter, 10) === chNum);
          if (!chObj || !Array.isArray(chObj.verses)) return;
          const matched = chObj.verses.filter((vo) => verseNums.has(parseInt(vo.verse, 10)));
          if (!matched.length) return;
          const el = document.getElementById(`bm-text-${Number(bm.id)}`);
          if (el) el.textContent = matched.map((vo) => `${vo.verse}. ${vo.text}`).join(' ');
        }).catch(() => {});
      });
    }

    function filterBookmarks(cat) {
      const nextCat = cat || 'ALL';
      if (history && history.pushState && currentActiveTab === 'bookmarks') {
        const targetHash = nextCat === 'ALL' ? '#bookmarks' : `#bookmarks/${encodeURIComponent(nextCat)}`;
        if (location.hash !== targetHash) {
          history.replaceState({ tab: 'bookmarks', bmCat: nextCat }, '', targetHash);
        }
      }
      renderBookmarksList(nextCat);
    }

    function editBookmarkNote(id) {
      const bm = STATE.bookmarks.find((b) => Number(b.id) === Number(id));
      if (!bm) return;
      const isEn = STATE.lang === 'en';
      const updated = window.prompt(
        isEn ? 'Add or edit your reflection note:' : 'మీ గమనికను వ్రాయండి లేదా మార్చండి:',
        bm.note || ''
      );
      if (updated === null) return;
      bm.note = updated.trim();
      safeStorageSet('tb_bookmarks', JSON.stringify(STATE.bookmarks));
      if (window.CloudSync && typeof window.CloudSync.upsertBookmark === 'function') {
        window.CloudSync.upsertBookmark(bm);
      }
      renderBookmarksList(STATE.activeBookmarkFilter);
      showToast(isEn ? (bm.note ? 'Note saved ✅' : 'Note cleared') : (bm.note ? 'గమనిక సేవ్ చేయబడింది ✅' : 'గమనిక తొలగించబడింది'));
    }

    function updateSavedProgressStrip() {
      const textEl = document.getElementById('saved-progress-text');
      const barEl = document.getElementById('saved-progress-bar');
      if (!textEl || !barEl) return;
      const isEn = STATE.lang === 'en';
      const totalChaptersAll = BOOKS_66.reduce((sum, b) => sum + b.ch, 0);
      let readCount = 0;
      if (STATE.readChapters && typeof STATE.readChapters === 'object') {
        Object.values(STATE.readChapters).forEach((arr) => {
          if (Array.isArray(arr)) readCount += arr.length;
        });
      }
      const pct = totalChaptersAll ? Math.round((readCount / totalChaptersAll) * 100) : 0;
      const streak = typeof getReadingStreak === 'function' ? getReadingStreak() : 0;
      const parts = [];
      if (streak > 0) parts.push(isEn ? `🔥 ${streak}d streak` : `🔥 ${streak} రోజుల వరుస`);
      parts.push(isEn ? `📖 ${readCount}/${totalChaptersAll} chapters (${pct}%)` : `📖 ${readCount}/${totalChaptersAll} అధ్యాయాలు (${pct}%)`);
      textEl.textContent = parts.join(' • ');
      barEl.style.width = `${Math.max(readCount > 0 ? 2 : 0, pct)}%`;
      barEl.style.background = pct >= 100 ? '#10b981' : '#d4af37';
    }

    function deleteBookmark(id) {
      STATE.bookmarks = STATE.bookmarks.filter((b) => b.id !== id);
      safeStorageSet('tb_bookmarks', JSON.stringify(STATE.bookmarks));
      if (window.CloudSync) window.CloudSync.deleteBookmarkDoc(id);
      renderBookmarksList(STATE.activeBookmarkFilter);
      showToast(STATE.lang === 'en' ? 'Bookmark removed' : 'బుక్‌మార్క్ తొలగించబడింది');
    }

    function getTodayIsoDate() {
      const d = new Date();
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }

    function recordReadingStreak() {
      const today = getTodayIsoDate();
      const streak = safeJsonParse(localStorage.getItem('tb_reading_streak'), { count: 0, lastDate: '' });
      if (streak.lastDate === today) return streak;
      const yesterdayD = new Date();
      yesterdayD.setDate(yesterdayD.getDate() - 1);
      const yesterday = `${yesterdayD.getFullYear()}-${String(yesterdayD.getMonth() + 1).padStart(2, '0')}-${String(yesterdayD.getDate()).padStart(2, '0')}`;
      const nextCount = streak.lastDate === yesterday ? (streak.count || 0) + 1 : 1;
      const updated = { count: nextCount, lastDate: today };
      safeStorageSet('tb_reading_streak', JSON.stringify(updated));
      return updated;
    }

    function getReadingStreak() {
      const streak = safeJsonParse(localStorage.getItem('tb_reading_streak'), { count: 0, lastDate: '' });
      const today = getTodayIsoDate();
      const yesterdayD = new Date();
      yesterdayD.setDate(yesterdayD.getDate() - 1);
      const yesterday = `${yesterdayD.getFullYear()}-${String(yesterdayD.getMonth() + 1).padStart(2, '0')}-${String(yesterdayD.getDate()).padStart(2, '0')}`;
      if (streak.lastDate !== today && streak.lastDate !== yesterday) return 0;
      return streak.count || 0;
    }

    function recordHistory(bookMeta, ch) {
      recordReadingStreak();
      const key = `${bookMeta.id}:${ch}`;
      STATE.history = STATE.history.filter((h) => h.key !== key);
      STATE.history.unshift({ key, bookId: bookMeta.id, te: bookMeta.te, ch });
      STATE.history = STATE.history.slice(0, 8);
      safeStorageSet('tb_history', JSON.stringify(STATE.history));
      renderRecentHistory();
    }

    function updateBilingualButtonUI() {
      const btn = document.getElementById('btn-bilingual-mode');
      if (!btn) return;
      btn.className = STATE.bilingualMode
        ? 'px-2 py-1.5 rounded-xl bg-gold-500 text-navy-900 text-[11px] sm:text-xs font-bold shadow-sm transition whitespace-nowrap shrink-0'
        : 'px-2 py-1.5 rounded-xl bg-white dark:bg-navy-900 border border-slate-300 dark:border-slate-700 text-navy-900 dark:text-slate-200 text-[11px] sm:text-xs font-bold shadow-sm transition whitespace-nowrap shrink-0';
    }

    async function toggleBilingualVerseMode() {
      STATE.bilingualMode = !STATE.bilingualMode;
      safeStorageSet('tb_bilingual', String(STATE.bilingualMode));
      updateBilingualButtonUI();

      // If current chapter is already loaded, toggle bilingual lines in-place so audio playback never stops or resets
      if (STATE.currentVerses && STATE.currentVerses.length) {
        const curBookId = STATE.bookId;
        const curChapter = STATE.chapter;
        if (STATE.bilingualMode && !STATE.currentVerses.some((v) => v.altText)) {
          const activeVer = STATE.lang === 'en' ? 'kjv' : (STATE.irvMode ? 'irv' : 'bsi');
        STATE.readerVersion = activeVer;
          const otherLang = activeVer === 'kjv' ? 'te' : 'en';
          try {
            const altBookJson = await fetchBookData(curBookId, otherLang);
            if (STATE.bookId !== curBookId || STATE.chapter !== curChapter) return;
            const altChapterObj = altBookJson && Array.isArray(altBookJson.chapters)
              ? altBookJson.chapters.find((c) => parseInt(c.chapter, 10) === curChapter)
              : null;
            const altVerseMap = new Map();
            if (altChapterObj && Array.isArray(altChapterObj.verses)) {
              altChapterObj.verses.forEach((av) => altVerseMap.set(parseInt(av.verse, 10), av.text));
            }
            STATE.currentVerses.forEach((v) => {
              v.altText = altVerseMap.get(v.verse) || '';
            });
          } catch (e) {}
        }
        renderVersesList();
        return;
      }
      loadChapter(STATE.bookId, STATE.chapter);
    }

    function updateIrvButtonUI() {
      const ver = STATE.readerVersion || (STATE.lang === 'en' ? 'kjv' : (STATE.irvMode ? 'irv' : 'bsi'));
      const teRow = document.getElementById('telugu-version-row');
      if (teRow) teRow.classList.toggle('hidden', STATE.lang === 'en');
      ['bsi', 'irv'].forEach((k) => {
        const sBtn = document.getElementById(`btn-reader-ver-${k}`);
        if (!sBtn) return;
        const active = (STATE.lang !== 'en' && ver === k) || (STATE.lang === 'en' && STATE.irvMode === (k === 'irv'));
        sBtn.className = active
          ? 'px-2.5 py-0.5 rounded-lg bg-navy-900 text-gold-400 transition'
          : 'px-2.5 py-0.5 rounded-lg text-navy-900 dark:text-slate-200 transition';
      });
      ['bsi', 'irv', 'kjv'].forEach((k) => {
        const btn = document.getElementById(`btn-ver-${k}`);
        if (!btn) return;
        btn.className = k === ver
          ? 'px-2 sm:px-3 py-1 rounded-lg bg-navy-900 text-gold-400 transition'
          : 'px-2 sm:px-3 py-1 rounded-lg text-navy-900 dark:text-slate-200 transition';
      });
      const isIrv = ver === 'irv';
      const noAudioMsg = STATE.lang === 'en'
        ? 'Audio not available for IRV (switch to BSI or KJV)'
        : 'IRV వెర్షన్‌కు ఆడియో లేదు (BSI లేదా KJV ఎంచుకోండి)';
      const audioBtn = document.getElementById('btn-audio-read');
      if (audioBtn) {
        audioBtn.disabled = isIrv;
        audioBtn.setAttribute('aria-disabled', String(isIrv));
        audioBtn.title = isIrv ? noAudioMsg : (STATE.lang === 'en' ? 'Listen to chapter' : 'అధ్యాయము వినండి');
        audioBtn.style.opacity = isIrv ? '0.4' : '';
        audioBtn.style.cursor = isIrv ? 'not-allowed' : '';
        const iconSpan = audioBtn.querySelector('span:first-child');
        if (iconSpan) iconSpan.textContent = isIrv ? '🔇' : '🔊';
      }
      const selListenBtn = document.getElementById('btn-selected-listen');
      if (selListenBtn) {
        selListenBtn.disabled = isIrv;
        selListenBtn.setAttribute('aria-disabled', String(isIrv));
        selListenBtn.title = isIrv ? noAudioMsg : (STATE.lang === 'en' ? 'Listen' : 'వినండి');
        selListenBtn.style.opacity = isIrv ? '0.4' : '';
        selListenBtn.style.cursor = isIrv ? 'not-allowed' : '';
        const selIcon = document.getElementById('btn-selected-listen-icon');
        if (selIcon) selIcon.textContent = isIrv ? '🔇' : '🔊';
      }
    }

    function setReaderVersion(ver) {
      if (ver === 'irv' && isAudioPlaying) {
        stopChapterAudio();
      }
      STATE.readerVersion = ver;
      STATE.irvMode = ver === 'irv';
      safeStorageSet('tb_reader_version', ver);
      safeStorageSet('tb_irv_mode', String(STATE.irvMode));
      updateIrvButtonUI();
      loadChapter(STATE.bookId, STATE.chapter);
    }

    function toggleIrvChapterMode() {
      setReaderVersion(STATE.readerVersion === 'irv' ? 'bsi' : 'irv');
    }

    function isCurrentChapterMarkedRead() {
      const list = STATE.readChapters[String(STATE.bookId)];
      return Array.isArray(list) && list.includes(STATE.chapter);
    }

    const CHAPTER_INSIGHTS = {
      '1:1': {
        te: 'దేవుడు తన మాట ద్వారా ఆకాశమును, భూమిని, సమస్త జీవులను సృష్టించాడు.',
        en: 'God speaks creation into being and declares everything He made good.',
        rTe: 'ఈ రోజు సృష్టికర్త అయిన దేవుని గొప్పతనాన్ని గుర్తుచేసుకుని కృతజ్ఞత చెప్పండి.',
        rEn: 'Today: Pause and thank the Creator for one gift in His world.'
      },
      '2:20': {
        te: 'దేవుడు తన ప్రజలను ప్రేమ మరియు న్యాయంతో జీవించడానికి పది ఆజ్ఞలను ఇచ్చాడు.',
        en: 'God gives the Ten Commandments to guide His people in love and faithfulness.',
        rTe: 'ఈ రోజు దేవునికి మరియు ఇతరులకు ప్రేమ చూపే ఒక మార్గాన్ని ఎంచుకోండి.',
        rEn: 'Today: Choose one way to honor God and show love to someone.'
      },
      '19:1': {
        te: 'దేవుని వాక్యాన్ని ధ్యానించే వ్యక్తి నదీతీరమున నాటబడిన చెట్టువలె వర్ధిల్లుతాడు.',
        en: 'The one who delights in God’s Word flourishes like a tree planted by streams of water.',
        rTe: 'రోజుకు కనీసం 5 నిమిషాలు దేవుని వాక్యాన్ని శాంతంగా ధ్యానించండి.',
        rEn: 'Today: Spend 5 quiet minutes reflecting on a verse that spoke to you.'
      },
      '19:23': {
        te: 'యెహోవా మన మంచి కాపరి; చీకటి లోయలో కూడా ఆయన మనతో ఉంటాడు.',
        en: 'The LORD is our Shepherd who restores our soul and stays with us in every valley.',
        rTe: 'ఈ రోజు ఏ భయాన్ని అయినా మీ కాపరి అయిన దేవుని చేతులలో ఉంచండి.',
        rEn: 'Today: Surrender one worry to the Good Shepherd who walks beside you.'
      },
      '19:91': {
        te: 'దేవుని ఆశ్రయంలో ఉండేవారికి ఆయన సురక్షితమైన కోట మరియు రక్షణ.',
        en: 'Those who dwell in God’s shelter rest safely under the shadow of the Almighty.',
        rTe: 'మీ కుటుంబాన్ని దేవుని రక్షణకు అప్పగించి చిన్న ప్రార్థన చేయండి.',
        rEn: 'Today: Pray Psalm 91 protection over yourself and your family.'
      },
      '19:121': {
        te: 'నిద్రపోకుండా కాపాడే దేవుని యొద్ద నుండే మన సహాయం వస్తుంది.',
        en: 'Our help comes from the Maker of heaven and earth, who never slumbers.',
        rTe: 'సహాయం అవసరమైన ప్రతి విషయాన్ని ఈ రోజు దేవుని వైపు చూడండి.',
        rEn: 'Today: Lift your eyes to God for help instead of carrying stress alone.'
      },
      '20:3': {
        te: 'పూర్ణహృదయముతో దేవుని నమ్ముకున్నప్పుడు ఆయన మన మార్గాలను సరాళము చేస్తాడు.',
        en: 'Trusting the LORD with all your heart invites Him to make your paths straight.',
        rTe: 'ఈ రోజు ఒక నిర్ణయంలో మీ సొంత ఆలోచనకంటే దేవుని జ్ఞానాన్ని అడగండి.',
        rEn: 'Today: Ask God for wisdom before making one important decision.'
      },
      '23:40': {
        te: 'అలసిపోయినవారికి దేవుడు నూతన బలాన్ని ఇస్తాడు; వారు పక్షిరాజులవలె ఎగురుతారు.',
        en: 'God renews the strength of those who hope in Him so they soar on wings like eagles.',
        rTe: 'మీరు అలసిపోతే దేవునిపై నమ్మకముంచి ఆయన బలం కోసం ప్రార్థించండి.',
        rEn: 'Today: Rest in God’s promise to renew your strength when you feel tired.'
      },
      '23:41': {
        te: 'భయపడకుము, నేను నీకు తోడైయున్నాను అని దేవుడు తన ప్రజలను బలపరుస్తాడు.',
        en: 'God reassures us: “Do not fear, for I am with you and will uphold you.”',
        rTe: 'ఈ రోజు “దేవుడు నాతో ఉన్నాడు” అని మూడుసార్లు గుర్తుచేసుకోండి.',
        rEn: 'Today: Whenever fear rises, repeat: “God is with me right now.”'
      },
      '23:53': {
        te: 'మన పాపముల కొరకు బాధపడి మనకు స్వస్థతను తెచ్చే రక్షకుని గురించిన ప్రవచనం.',
        en: 'A prophetic portrait of Jesus, wounded for our sins to bring us healing and peace.',
        rTe: 'సిలువలో యేసు చూపిన ప్రేమకు ఈ రోజు హృదయపూర్వక కృతజ్ఞత చెప్పండి.',
        rEn: 'Today: Thank Jesus for the healing and forgiveness won on the cross.'
      },
      '40:5': {
        te: 'పర్వత ప్రసంగం: దీనులకు, శాంతిపరులకు దేవుని రాజ్యపు ఆశీర్వాదాలు.',
        en: 'The Sermon on the Mount: Jesus reveals the blessed life of mercy, purity, and peace.',
        rTe: 'ఈ రోజు ఒకరితో దయగా మరియు ఓర్పుగా వ్యవహరించండి.',
        rEn: 'Today: Practice gentleness and kindness toward someone who tests your patience.'
      },
      '40:6': {
        te: 'యేసు పరలోకపు ప్రార్థనను నేర్పి, ముందుగా దేవుని రాజ్యాన్ని వెదకమన్నాడు.',
        en: 'Jesus teaches the Lord’s Prayer and calls us to seek God’s kingdom above worry.',
        rTe: 'ఈ రోజు పరలోకపు ప్రార్థనను నెమ్మదిగా అర్థం చేసుకుంటూ చేయండి.',
        rEn: 'Today: Pray the Lord’s Prayer slowly, pausing on each line.'
      },
      '40:7': {
        te: 'దేవుని వాక్యం అనే బండపై జీవితాన్ని కట్టుకున్నవారు తుఫానులలో కూడా నిలబడతారు.',
        en: 'Building life on Jesus’ teachings gives unshakeable strength during life’s storms.',
        rTe: 'విన్న వాక్యాన్ని ఈ రోజు ఒక చిన్న పనిలో ఆచరించండి.',
        rEn: 'Today: Put one teaching of Jesus into action today.'
      },
      '40:28': {
        te: 'యేసు మరణాన్ని జయించి తిరిగి లేచాడు; యుగసమాప్తి వరకు మనతో ఉంటాడు.',
        en: 'Jesus is risen! He commissions His followers with the promise to be with us always.',
        rTe: 'ఈ రోజు ఒకరికి ఆశను, ప్రోత్సాహాన్ని ఇచ్చే మాట చెప్పండి.',
        rEn: 'Today: Share a word of encouragement and hope with one person.'
      },
      '42:15': {
        te: 'తప్పిపోయిన ప్రతి వ్యక్తిని దేవుడు ఎంత ప్రేమతో వెతికి ఆహ్వానిస్తాడో చెప్పే ఉపమానాలు.',
        en: 'Three parables showing God’s extravagant joy whenever the lost return home.',
        rTe: 'దేవుని కృప ప్రతి ఒక్కరికీ తెరిచి ఉందని గుర్తుచేసుకోండి.',
        rEn: 'Today: Remember that God’s arms are always open — no one is too far.'
      },
      '43:1': {
        te: 'ఆదియందు ఉన్న వాక్యమైన యేసు మన మధ్యకు కృపాసత్యములతో వచ్చాడు.',
        en: 'The eternal Word, Jesus Christ, became flesh to bring light and grace to humanity.',
        rTe: 'మీ జీవితంలోని చీకటి ప్రాంతాలలో యేసు వెలుగును ఆహ్వానించండి.',
        rEn: 'Today: Invite the Light of Christ into one area that feels uncertain.'
      },
      '43:3': {
        te: 'దేవుడు లోకమును ఎంతో ప్రేమించి తన కుమారుని ద్వారా నిత్యజీవమును అనుగ్రహించాడు.',
        en: 'God loved the world so deeply that He gave His Son for eternal life and new birth.',
        rTe: 'దేవుడు మిమ్మల్ని ఎంతగా ప్రేమిస్తున్నాడో మర్చిపోకండి.',
        rEn: 'Today: Rest in John 3:16 — God’s love is personal and meant for you.'
      },
      '43:10': {
        te: 'యేసు మంచి కాపరి; ఆయన గొర్రెలు ఆయన స్వరాన్ని విని అనుసరిస్తాయి.',
        en: 'Jesus is the Good Shepherd who knows His sheep by name and offers abundant life.',
        rTe: 'నిశ్శబ్దంగా ఉండి యేసు నడిపింపు కోసం ప్రార్థించండి.',
        rEn: 'Today: Take a quiet moment to listen for God’s gentle leading.'
      },
      '43:14': {
        te: 'యేసు మార్గము, సత్యము, జీవము — మనకు తన సమాధానమును అనుగ్రహించాడు.',
        en: 'Jesus comforts troubled hearts as the Way, the Truth, and the Life, promising peace.',
        rTe: 'ఈ రోజు మీ హృదయ కలవరాన్ని యేసు సమాధానంతో మార్చుకోండి.',
        rEn: 'Today: Let not your heart be troubled — receive Christ’s peace.'
      },
      '43:15': {
        te: 'ద్రాక్షావల్లియైన యేసులో నిలిచియున్నవారు బహుగా ఫలిస్తారు.',
        en: 'Staying connected to Jesus the True Vine produces lasting spiritual fruit and joy.',
        rTe: 'రోజు మధ్యలో ఒక్క నిమిషం యేసుతో సంభాషించండి.',
        rEn: 'Today: Pause midway through the day just to stay close to Jesus.'
      },
      '45:8': {
        te: 'క్రీస్తు యేసునందు మనకు ఏ శిక్షావిధి లేదు; ఆయన ప్రేమ నుండి ఏదీ మనలను వేరుచేయలేదు.',
        en: 'No condemnation in Christ, and nothing in all creation can separate us from God’s love.',
        rTe: 'ఈ రోజు “దేవుని ప్రేమ నుండి నన్ను ఏదీ వేరుచేయలేదు” అని గుర్తుంచుకోండి.',
        rEn: 'Today: Walk confidently knowing nothing can separate you from God’s love.'
      },
      '45:12': {
        te: 'దేవుని కృపను బట్టి మన జీవితాన్ని సజీవయాగముగా సమర్పించి ప్రేమతో జీవించాలి.',
        en: 'A practical guide to transformed minds, sincere love, and overcoming evil with good.',
        rTe: 'చెడును మంచితో జయించే ఒక చిన్న ప్రయత్నం ఈ రోజు చేయండి.',
        rEn: 'Today: Overcome one frustrating moment with kindness and grace.'
      },
      '46:13': {
        te: 'విశ్వాసము, నిరీక్షణ, ప్రేమ — వీటిలో శ్రేష్ఠమైనది ప్రేమ.',
        en: 'The love chapter: patient, kind, humble, and enduring — the greatest gift of all.',
        rTe: 'ఈ రోజు మీ కుటుంబ సభ్యులతో మరింత ఓర్పుగా మరియు ప్రేమగా మాట్లాడండి.',
        rEn: 'Today: Show patient love to someone close to you.'
      },
      '48:5': {
        te: 'ఆత్మ ఫలములు: ప్రేమ, సంతోషము, సమాధానము, దీర్ఘశాంతము, దయాళుత్వము.',
        en: 'Freedom in Christ empowers us to walk by the Spirit and grow lasting inner fruit.',
        rTe: 'ఈ రోజు ఆత్మ ఫలములో ఒకదానిని (శాంతం / దయ) ఆచరించండి.',
        rEn: 'Today: Focus on growing one fruit of the Spirit — patience, joy, or kindness.'
      },
      '49:6': {
        te: 'దేవుని సర్వాంగకవచమును ధరించుకుని ప్రార్థనలో స్థిరంగా నిలబడాలి.',
        en: 'Stand strong by putting on the full armor of God — truth, faith, peace, and His Word.',
        rTe: 'మీ మనస్సును విశ్వాసంతో మరియు ప్రార్థనతో బలపరచుకోండి.',
        rEn: 'Today: Protect your peace with truth, faith, and steady prayer.'
      },
      '50:4': {
        te: 'దేనిని గూర్చి చింతపడకుండా ప్రార్థన చేయండి; క్రీస్తు మనలను బలపరుస్తాడు.',
        en: 'Pray instead of worrying, think on what is good, and rely on Christ who strengthens you.',
        rTe: 'ఈ రోజు చింతకు బదులు కృతజ్ఞతతో కూడిన ప్రార్థన చేయండి.',
        rEn: 'Today: Trade one worry for a prayer of thanksgiving.'
      },
      '58:11': {
        te: 'విశ్వాసం ద్వారా కష్టాలను జయించిన బైబిల్ వీరుల స్ఫూర్తిదాయక గాథలు.',
        en: 'The Hall of Faith: ordinary people who trusted God’s promises even before seeing them.',
        rTe: 'దేవుని వాగ్దానాలను ఈ రోజు విశ్వాసంతో నమ్మండి.',
        rEn: 'Today: Take one small step of faith trusting God’s unseen plan.'
      },
      '59:1': {
        te: 'జ్ఞానము కొదువగా ఉంటే దేవుని అడగండి; వాక్యాన్ని వినడమే కాదు, ఆచరించండి.',
        en: 'Ask God for wisdom in trials, and be a doer of the Word — not just a hearer.',
        rTe: 'ఈ రోజు విన్న వాక్యాన్ని ఒక చిన్న క్రియలో చూపించండి.',
        rEn: 'Today: Put one verse you read into practical action.'
      },
      '66:21': {
        te: 'క్రొత్త ఆకాశము, క్రొత్త భూమి — దేవుడు ప్రతి కన్నీటిని తుడిచివేస్తాడు.',
        en: 'God makes all things new and promises to wipe away every tear forever.',
        rTe: 'మన భవిష్యత్తు దేవుని చేతులలో నిరీక్షణతో ఉందని సంతోషించండి.',
        rEn: 'Today: Hold onto hope — God’s story ends in joy and peace.'
      }
    };

    const BOOK_SUMMARIES = {
      1: { en: 'Creation, humanity’s beginning, the fall, the flood, and God’s covenant promises to Abraham, Isaac, Jacob, and Joseph.', te: 'సృష్టి, మానవ ఆరంభం, పాపపతనం, జలప్రళయం మరియు అబ్రాహాము, ఇస్సాకు, యాకోబు, యోసేపులతో దేవుని నిబంధన వాగ్దానాలు.' },
      2: { en: 'God rescues Israel from slavery in Egypt through Moses, gives the Ten Commandments, and dwells among His people.', te: 'మోషే ద్వారా ఐగుప్తు బానిసత్వం నుండి ఇశ్రాయేలు విడుదల, పది ఆజ్ఞలు మరియు దేవుని సన్నిధి గురించిన పుస్తకం.' },
      3: { en: 'God’s instructions for worship, sacrifices, holiness, and living set apart as His people.', te: 'దేవుని ఆరాధన, బలులు మరియు పరిశుద్ధ జీవితం గురించిన దేవుని నియమాలు.' },
      4: { en: 'Israel’s 40-year wilderness journey — testing their faith while showing God’s patient provision.', te: 'అరణ్యంలో ఇశ్రాయేలు 40 ఏళ్ల ప్రయాణం — విశ్వాస పరీక్షలు మరియు దేవుని నమ్మకమైన పోషణ.' },
      5: { en: 'Moses’ final speeches reminding a new generation to love, remember, and obey God in the Promised Land.', te: 'వాగ్దాన దేశంలో ప్రవేశించేముందు దేవుని ప్రేమించి విధేయత చూపాలని మోషే చేసిన తుది ఉపదేశాలు.' },
      6: { en: 'Joshua leads Israel into the Promised Land, witnessing Jericho fall and God’s promises fulfilled.', te: 'యెహోషువ నాయకత్వంలో వాగ్దాన దేశ ప్రవేశం, యెరికో విజయం మరియు దేవుని వాగ్దానాల నెరవేర్పు.' },
      7: { en: 'A cycle of disobedience, oppression, repentance, and deliverance through leaders like Deborah, Gideon, and Samson.', te: 'దెబోరా, గిద్యోను, సంసోను వంటి న్యాయాధిపతుల ద్వారా దేవుడు ఇశ్రాయేలును రక్షించిన చరిత్ర.' },
      8: { en: 'A touching story of loyalty, kindness, and redemption showing Ruth welcomed into King David’s family line.', te: 'విశ్వాసం, ప్రేమ మరియు విమోచనకు నిదర్శనమైన రూతు మరియు బోయజుల హృదయస్పర్శి కథ.' },
      9: { en: 'Israel’s transition from judges to kings — the calling of Samuel, Saul’s rise and fall, and young David’s faith.', te: 'సమూయేలు పిలుపు, సౌలు పాలన మరియు యవ్వన దావీదు విశ్వాస విజయాల చరిత్ర.' },
      10: { en: 'King David’s reign, his victories, honest repentance after failure, and God’s eternal covenant promise.', te: 'రాజు దావీదు పాలన, విజయాలు, పశ్చాత్తాపం మరియు దేవుని నిత్య నిబంధన వాగ్దానం.' },
      11: { en: 'Solomon’s wisdom and temple, followed by the kingdom dividing into Israel and Judah and Elijah’s bold stand.', te: 'సొలొమోను జ్ఞానం, దేవాలయ నిర్మాణం, రాజ్య విభజన మరియు ఏలీయా ప్రవక్త ధైర్యమైన సేవ.' },
      12: { en: 'Elisha’s miracles, the prophets’ warnings, and the eventual exile of both Israel and Judah.', te: 'ఎలీషా అద్భుతాలు, ప్రవక్తల హెచ్చరికలు మరియు ఇశ్రాయేలు–యూదా రాజ్యాల చెర చరిత్ర.' },
      13: { en: 'A priestly retelling of David’s lineage, temple worship preparations, and covenant hope.', te: 'దావీదు వంశావళి మరియు దేవుని ఆరాధన ఏర్పాట్లపై దృష్టి సారించే చరిత్ర గ్రంథం.' },
      14: { en: 'Solomon’s temple dedication and the spiritual highs and lows of Judah’s kings calling hearts back to God.', te: 'సొలొమోను దేవాలయ ప్రతిష్ఠ మరియు యూదా రాజుల ఆత్మీయ ఉజ్జీవం–పతనాల చరిత్ర.' },
      15: { en: 'God moves exiles back to Jerusalem to rebuild the temple and restore faithful worship.', te: 'చెర నుండి తిరిగి వచ్చి యెరూషలేము దేవాలయాన్ని పునర్నిర్మించిన ఎజ్రా చరిత్ర.' },
      16: { en: 'Nehemiah leads the rebuilding of Jerusalem’s walls in 52 days through prayer, courage, and teamwork.', te: 'ప్రార్థన, ధైర్యం మరియు ఐక్యతతో 52 రోజుల్లో యెరూషలేము ప్రాకారాన్ని నిర్మించిన నెహెమ్యా కథ.' },
      17: { en: 'Queen Esther risks her life to save her people, revealing God’s unseen providence at the perfect time.', te: 'తన ప్రజలను రక్షించడానికి ప్రాణాలకు తెగించిన రాణి ఎస్తేరు — దేవుని అదృశ్య నడిపింపు కథ.' },
      18: { en: 'A deep look at suffering, honesty in pain, and trusting God’s wisdom when life makes no sense.', te: 'కష్టాలలో నమ్మకత్వం, దుఃఖంలో నిజాయితీ మరియు దేవుని జ్ఞానంపై విశ్వాసం నేర్పే యోబు గ్రంథం.' },
      19: { en: '150 inspired prayers and songs covering every human emotion — praise, fear, grief, gratitude, and hope.', te: 'స్తుతి, భయం, దుఃఖం, కృతజ్ఞత మరియు నిరీక్షణను తెలిపే 150 ఆత్మీయ ప్రార్థన గీతాలు.' },
      20: { en: 'Short, timeless sayings offering practical wisdom for family, work, words, money, and faithful living.', te: 'కుటుంబం, పని, మాటలు మరియు నిజాయితీతో కూడిన జీవితానికి ఆచరణాత్మక జ్ఞానోపదేశాలు.' },
      21: { en: 'A candid reflection showing that lasting meaning and joy are found only in honoring God.', te: 'నిజమైన సంతోషం మరియు జీవిత అర్థం దేవుని యందు భయభక్తులు కలిగి ఉండటంలోనే ఉందని తెలిపే గ్రంథం.' },
      22: { en: 'A poetic celebration of faithful love, beauty, and devotion between bride and bridegroom.', te: 'పవిత్ర ప్రేమ మరియు నిబద్ధతను అందంగా వర్ణించే కావ్య గ్రంథం.' },
      23: { en: 'Warnings against pride alongside soaring promises of comfort, strength, and the coming Messiah.', te: 'గమ్యాన్ని చూపే ప్రవచనాలు, ఓదార్పు వాగ్దానాలు మరియు రాబోయే రక్షకుని (మెస్సీయ) ప్రకటన.' },
      24: { en: 'The weeping prophet’s urgent plea for Judah to return to God, crowned by the promise of a New Covenant.', te: 'యూదా పశ్చాత్తాపం కోసం ప్రవక్త యిర్మీయా పిలుపు మరియు క్రొత్త నిబంధన వాగ్దానం.' },
      25: { en: 'Grief poured out over fallen Jerusalem, anchored by the mercy of God that is new every morning.', te: 'యెరూషలేము పతనంపై విలాపం మధ్యలో ప్రతి ఉదయం నూతనమయ్యే దేవుని కృపపై నిరీక్షణ.' },
      26: { en: 'Dramatic visions assuring exiles that God has not abandoned them and will breathe new life into dry bones.', te: 'చెరలో ఉన్న ప్రజలను దేవుడు విడవలేదని, ఎండిన ఎముకలకు జీవం పోస్తాడని చూపే దర్శనాలు.' },
      27: { en: 'Daniel and his friends stand firm in Babylon — from the fiery furnace and lions’ den to end-times visions.', te: 'బబులోనులో దానియేలు ధైర్యమైన విశ్వాసం — అగ్నిగుండం, సింహాల గుహ మరియు అంత్యకాల దర్శనాలు.' },
      28: { en: 'A striking picture of God’s relentless, forgiving love pursuing His people even when they wander.', te: 'తప్పిపోయిన ప్రజలను సైతం క్షమించి ప్రేమించే దేవుని అంతులేని ప్రేమకు చిత్రణ.' },
      29: { en: 'A call to heartfelt repentance accompanied by the promise that God will pour out His Spirit on all people.', te: 'పశ్చాత్తాపానికి పిలుపు మరియు సర్వశరీరుల మీద దేవుని ఆత్మను కుమ్మరించే వాగ్దానం.' },
      30: { en: 'A shepherd-prophet calls for genuine justice, mercy, and integrity over empty religion.', te: 'ఖాళీ ఆచారాలకంటే న్యాయం, దయ మరియు నిజాయితీని కోరే ఆమోసు ప్రవక్త సందేశం.' },
      31: { en: 'The shortest OT book: pride falls, justice prevails, and God’s kingdom triumphs.', te: 'పాత నిబంధనలో అతి చిన్న పుస్తకం — అహంకారం కూలి దేవుని రాజ్యం జయిస్తుంది.' },
      32: { en: 'A runaway prophet inside a great fish discovers that God’s compassion reaches even his enemies.', te: 'చేప కడుపు నుండి ప్రార్థించిన యోనా — శత్రువులపై కూడా దేవుని అపార కనికరం.' },
      33: { en: 'God calls us to act justly, love mercy, and walk humbly — foretelling Bethlehem as the Messiah’s birthplace.', te: 'న్యాయం, దయ మరియు వినయంతో నడవమని పిలుపు; బేత్లెహేములో క్రీస్తు జనన ప్రవచనం.' },
      34: { en: 'Comfort for the oppressed: God sees every injustice and holds evil empires accountable.', te: 'అణగారిన వారికి ఓదార్పు — దేవుడు ప్రతి అన్యాయాన్ని గమనించి న్యాయం చేస్తాడు.' },
      35: { en: 'Honest questions about why evil seems to win, ending in fearless joy: “Yet I will rejoice in the LORD!”', te: '“ఎందుకు?” అనే ప్రశ్నల నుండి “అయినను నేను యెహోవాయందు ఆనందింతును” అనే విశ్వాస గీతం.' },
      36: { en: 'A sober warning of judgment giving way to a tender song of God rejoicing over His restored people.', te: 'తీర్పు హెచ్చరికతో పాటు తన ప్రజలను బట్టి ఆనందించే దేవుని ప్రేమ గీతం.' },
      37: { en: 'An urging to stop putting personal comfort first and rebuild God’s house with courage.', te: 'స్వలాభం కంటే దేవుని మందిరాన్ని ముందుంచాలని ప్రోత్సహించే హగ్గయి సందేశం.' },
      38: { en: 'Hopeful visions of Jerusalem’s future peace and the coming humble King riding on a donkey.', te: 'యెరూషలేము సమాధానం మరియు దీనుడైన రక్షకుని (క్రీస్తు) రాకడను చూపే దర్శనాలు.' },
      39: { en: 'The closing OT book calling for sincere worship and announcing the dawn of the Sun of Righteousness.', te: 'పాత నిబంధన చివరి పుస్తకం — నిజమైన ఆరాధనకు పిలుపు మరియు క్రీస్తు రాకడ వాగ్దానం.' },
      40: { en: 'Presents Jesus as the promised King and Messiah — featuring the Sermon on the Mount and the Great Commission.', te: 'వాగ్దానం చేయబడిన రాజుగా యేసు క్రీస్తు — పర్వత ప్రసంగం మరియు మహా ఆదేశం.' },
      41: { en: 'A fast-paced, action-filled Gospel showing Jesus as the powerful Servant who came to serve and save.', te: 'వేగవంతమైన, అద్భుతాలతో నిండిన సువార్త — సేవకుడైన రక్షకునిగా యేసు.' },
      42: { en: 'A compassionate portrait of Jesus welcoming the poor, outcast, and lost — full of beloved parables.', te: 'దరిద్రులు, రోగులు మరియు తప్పిపోయినవారిని ప్రేమించే కరుణామయుడైన యేసు చిత్రణ.' },
      43: { en: 'Focuses on Jesus’ divine identity, seven miraculous signs, and eternal life through believing in Him.', te: 'యేసు దైవత్వం, ఏడు అద్భుతాలు మరియు ఆయనను నమ్మడం ద్వారా లభించే నిత్యజీవం.' },
      44: { en: 'The thrilling birth of the early Church after Pentecost as the Gospel spreads from Jerusalem to Rome.', te: 'పెంతెకొస్తు తర్వాత ఆదిమ సంఘం ఎదుగుదల మరియు ప్రపంచవ్యాప్తంగా సువార్త వ్యాప్తి.' },
      45: { en: 'Paul’s masterpiece explaining the Gospel: grace through faith, life in the Spirit, and unbreakable love.', te: 'విశ్వాసం ద్వారా కృప, ఆత్మలో జీవితం మరియు దేవుని విడదీయరాని ప్రేమను వివరించే గ్రంథం.' },
      46: { en: 'Practical wisdom for a divided church — unity, spiritual gifts, the Love Chapter, and resurrection hope.', te: 'సంఘ ఐక్యత, ఆత్మ వరాలు, ప్రేమ అధ్యాయం (13) మరియు పునరుత్థాన నిరీక్షణ.' },
      47: { en: 'Paul’s heartfelt letter on comfort in suffering, generous giving, and God’s strength in our weakness.', te: 'శ్రమలలో ఓదార్పు, ఉదార దానం మరియు బలహీనతలో పరిపూర్ణమయ్యే దేవుని బలం.' },
      48: { en: 'A passionate defense of true freedom in Christ — saved by grace, walking by the Spirit.', te: 'క్రీస్తులో నిజమైన స్వాతంత్ర్యం — కృప ద్వారా రక్షణ మరియు ఆత్మ ఫలములు.' },
      49: { en: 'Reveals our rich identity in Christ, unity in the Church, loving relationships, and the armor of God.', te: 'క్రీస్తులో మన గుర్తింపు, కుటుంబ ప్రేమ మరియు దేవుని సర్వాంగకవచం.' },
      50: { en: 'Written from prison, overflowing with joy, humility, peace over anxiety, and strength in Christ.', te: 'చెరసాల నుండి వ్రాయబడినా ఆనందం, వినయం మరియు క్రీస్తులో బలంతో నిండిన పత్రిక.' },
      51: { en: 'Celebrates the supremacy of Jesus above all things and calls believers to live wholeheartedly for Him.', te: 'సమస్తానికి పైన ఉన్న యేసు క్రీస్తు ఔన్నత్యాన్ని చాటిచెప్పే పత్రిక.' },
      52: { en: 'Warm encouragement for young believers to grow in hope, purity, and readiness for Christ’s return.', te: 'క్రొత్త విశ్వాసులకు ప్రోత్సాహం, పరిశుద్ధత మరియు క్రీస్తు రాకడపై నిరీక్షణ.' },
      53: { en: 'Steadies anxious hearts during hardship with clarity about Christ’s victory and steady faithful work.', te: 'శ్రమలలో స్థిరత్వం, క్రీస్తు విజయం మరియు నమ్మకమైన పరిచర్యపై ధైర్యం.' },
      54: { en: 'Mentoring guidance for young leader Timothy on sound teaching, character, prayer, and caring for others.', te: 'సరైన బోధ, ప్రార్థన మరియు సత్ప్రవర్తనపై యవ్వన నాయకుడైన తిమోతికి పౌలు ఉపదేశాలు.' },
      55: { en: 'Paul’s final letter passing the torch of faith: stand bold, guard the Gospel, and finish the race.', te: 'పౌలు చివరి పత్రిక — ధైర్యంగా విశ్వాసాన్ని కాపాడుకుని పరుగును పూర్తిచేయాలని పిలుపు.' },
      56: { en: 'Practical advice on healthy church leadership and letting God’s grace train us to do good.', te: 'మంచి నాయకత్వం మరియు సత్క్రియలతో కూడిన క్రైస్తవ జీవితంపై సూచనలు.' },
      57: { en: 'A short personal appeal for forgiveness and reconciliation in Christ as brothers.', te: 'క్రీస్తులో క్షమాపణ మరియు సమాధానానికి ఒక అందమైన వ్యక్తిగత లేఖ.' },
      58: { en: 'Shows how Jesus is greater than every old shadow — our perfect High Priest, anchor, and Hall of Faith.', te: 'యేసు అందరికంటే శ్రేష్ఠుడు — మన ప్రధానయాజకుడు మరియు విశ్వాస వీరుల గాథలు.' },
      59: { en: 'Down-to-earth wisdom on faith in action, taming the tongue, patience in trials, and praying boldly.', te: 'క్రియలతో కూడిన విశ్వాసం, నాలుకను అదుపులో ఉంచడం మరియు ఆచరణాత్మక జ్ఞానం.' },
      60: { en: 'Gives living hope and steady grace to believers facing unfair suffering and misunderstanding.', te: 'కష్టాలు మరియు నిందల మధ్య సజీవ నిరీక్షణను అందించే పేతురు పత్రిక.' },
      61: { en: 'Encourages growing in knowledge of Christ and standing firm against false teaching.', te: 'క్రీస్తు జ్ఞానంలో ఎదుగుతూ అబద్ధ బోధలకు దూరంగా స్థిరంగా ఉండమని హెచ్చరిక.' },
      62: { en: 'A tender letter emphasizing fellowship with God, walking in the light, and genuine love for one another.', te: 'దేవునితో సహవాసం, వెలుగులో నడవడం మరియు ఒకరినొకరు ప్రేమించుకోవడం గురించిన లేఖ.' },
      63: { en: 'A brief note balancing warm Christian love with standing firmly in the truth of Christ.', te: 'సత్యంలో నడుస్తూ ప్రేమను చూపించమని ఒక చిన్న ప్రోత్సాహ లేఖ.' },
      64: { en: 'Commends generous hospitality toward faithful believers and warns against selfish pride.', te: 'విశ్వాసులకు ఆతిథ్యం మరియు మంచి నడతను ప్రోత్సహించే పత్రిక.' },
      65: { en: 'A short, urgent call to contend for the true faith while keeping yourself in God’s love.', te: 'నిజమైన విశ్వాసాన్ని కాపాడుకుంటూ దేవుని ప్రేమలో నిలవమని హెచ్చరిక.' },
      66: { en: 'A grand vision of Jesus’ final triumph over evil, wiping away every tear, and making all things new.', te: 'చెడుపై క్రీస్తు అంతిమ విజయం, ప్రతి కన్నీటిని తుడిచివేసే క్రొత్త ఆకాశం–క్రొత్త భూమి దర్శనం.' }
    };

    let EXTERNAL_CHAPTER_INSIGHTS = null;
    let _chapterSummariesPromise = null;
    function loadChapterSummariesJson() {
      if (_chapterSummariesPromise) return _chapterSummariesPromise;
      _chapterSummariesPromise = fetch('./chapter-summaries.json')
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (data && typeof data === 'object') {
            EXTERNAL_CHAPTER_INSIGHTS = data;
            if (typeof updateChapterInsightCards === 'function' && STATE.currentVerses && STATE.currentVerses.length) {
              updateChapterInsightCards(STATE.bookId, STATE.chapter);
            }
          }
          return data;
        })
        .catch(() => null);
      return _chapterSummariesPromise;
    }

    function getChapterInsight(bookId, ch) {
      const key = `${bookId}:${ch}`;
      if (EXTERNAL_CHAPTER_INSIGHTS && EXTERNAL_CHAPTER_INSIGHTS[key]) return EXTERNAL_CHAPTER_INSIGHTS[key];
      if (!EXTERNAL_CHAPTER_INSIGHTS) loadChapterSummariesJson();
      return CHAPTER_INSIGHTS[key] || null;
    }

    function toggleBookOverview() {
      const body = document.getElementById('book-overview-body');
      const arrow = document.getElementById('book-overview-arrow');
      if (!body) return;
      const isHidden = body.classList.toggle('hidden');
      if (arrow) arrow.textContent = isHidden ? '▸' : '▾';
    }

    function toggleChapterSummary() {
      const txt = document.getElementById('chapter-summary-text');
      const arrow = document.getElementById('chapter-summary-arrow');
      if (!txt) return;
      const isHidden = txt.classList.toggle('hidden');
      if (arrow) arrow.textContent = isHidden ? '▸' : '▾';
    }

    function updateChapterInsightCards(bookId, ch) {
      const isEn = STATE.lang === 'en';
      const bookCard = document.getElementById('book-overview-card');
      const bookHead = document.getElementById('book-overview-heading');
      const bookBody = document.getElementById('book-overview-body');
      const bookMeta = BOOKS_66.find((b) => b.id === Number(bookId));
      const bookSum = BOOK_SUMMARIES[Number(bookId)];
      const introMeta = typeof BOOK_INTRO_META !== 'undefined' ? BOOK_INTRO_META[Number(bookId)] : null;
      if (bookCard && bookHead && bookBody) {
        if (Number(ch) === 1 && bookMeta && bookSum) {
          bookHead.textContent = isEn
            ? `📘 About ${bookMeta.en} (${bookMeta.ch} Chapters)`
            : `📘 ${bookMeta.te} గురించి (${bookMeta.ch} అధ్యాయాలు)`;
          const metaGrid = introMeta ? `
            <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px;">
              <div style="padding: 6px 8px;" class="rounded-xl bg-white dark:bg-navy-950 border border-slate-200 dark:border-slate-800">
                <p class="text-[10px] font-bold text-slate-500">${isEn ? 'Author' : 'రచయిత'}</p>
                <p class="text-xs font-bold text-navy-900 dark:text-gold-400">${escapeHtml(isEn ? introMeta.aEn : introMeta.aTe)}</p>
              </div>
              <div style="padding: 6px 8px;" class="rounded-xl bg-white dark:bg-navy-950 border border-slate-200 dark:border-slate-800">
                <p class="text-[10px] font-bold text-slate-500">${isEn ? 'Date Written' : 'వ్రాసిన కాలం'}</p>
                <p class="text-xs font-bold text-navy-900 dark:text-gold-400">${escapeHtml(isEn ? introMeta.dEn : introMeta.dTe)}</p>
              </div>
              <div style="grid-column: 1 / -1; padding: 6px 8px;" class="rounded-xl bg-gold-100/60 dark:bg-navy-900 border border-gold-500/40">
                <p class="text-[10px] font-bold text-navy-800 dark:text-gold-300">${isEn ? 'Main Theme' : 'ముఖ్యాంశం'}</p>
                <p class="text-xs font-bold text-navy-900 dark:text-white">${escapeHtml(isEn ? introMeta.tEn : introMeta.tTe)}</p>
              </div>
            </div>
          ` : '';
          bookBody.innerHTML = `${metaGrid}
            <div style="padding: 7px 9px;" class="rounded-xl bg-white dark:bg-navy-950 border border-slate-200 dark:border-slate-800">
              <p class="text-[10px] font-bold text-slate-500 mb-0.5">📝 ${isEn ? 'Overview' : 'పరిచయం'}</p>
              <p class="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">${escapeHtml(isEn ? bookSum.en : bookSum.te)}</p>
            </div>`;
          bookBody.classList.remove('hidden');
          const arrow = document.getElementById('book-overview-arrow');
          if (arrow) arrow.textContent = '▾';
          bookCard.classList.remove('hidden');
        } else {
          bookCard.classList.add('hidden');
        }
      }

      const sumCard = document.getElementById('chapter-summary-card');
      const sumHead = document.getElementById('chapter-summary-heading');
      const sumTxt = document.getElementById('chapter-summary-text');
      const refCard = document.getElementById('chapter-reflection-card');
      const refHead = document.getElementById('chapter-reflection-heading');
      const refTxt = document.getElementById('chapter-reflection-text');
      const insight = getChapterInsight(bookId, ch);
      if (!insight) {
        if (sumCard) sumCard.classList.add('hidden');
        if (refCard) refCard.classList.add('hidden');
        return;
      }
      if (sumCard && sumHead && sumTxt) {
        sumHead.textContent = isEn ? '💡 Chapter Summary' : '💡 ఈ అధ్యాయం సారాంశం';
        sumTxt.textContent = isEn ? insight.en : insight.te;
        sumCard.classList.remove('hidden');
      }
      if (refCard && refHead && refTxt) {
        refHead.textContent = isEn ? '🔥 Why This Matters Today' : '🔥 ఈ రోజుకు ఒక చిన్న ధ్యానం';
        refTxt.textContent = isEn ? insight.rEn : insight.rTe;
        refCard.classList.remove('hidden');
      }
    }

    const BOOK_INTRO_META = {
      1: { aEn: 'Moses', aTe: 'మోషే', dEn: '~1446–1406 BC', dTe: 'క్రీ.పూ. 1446–1406', tEn: 'Beginnings & Covenant Promises', tTe: 'ఆరంభాలు & నిబంధన వాగ్దానాలు' },
      2: { aEn: 'Moses', aTe: 'మోషే', dEn: '~1446–1406 BC', dTe: 'క్రీ.పూ. 1446–1406', tEn: 'Redemption & God’s Law', tTe: 'విమోచన & దేవుని ధర్మశాస్త్రం' },
      3: { aEn: 'Moses', aTe: 'మోషే', dEn: '~1445 BC', dTe: 'క్రీ.పూ. 1445', tEn: 'Holiness & Worship', tTe: 'పరిశుద్ధత & ఆరాధన' },
      4: { aEn: 'Moses', aTe: 'మోషే', dEn: '~1445–1406 BC', dTe: 'క్రీ.పూ. 1445–1406', tEn: 'Wilderness Journey & Faithfulness', tTe: 'అరణ్య ప్రయాణం & దేవుని నమ్మకత్వం' },
      5: { aEn: 'Moses', aTe: 'మోషే', dEn: '~1406 BC', dTe: 'క్రీ.పూ. 1406', tEn: 'Remember & Obey God', tTe: 'జ్ఞాపకం ఉంచుకుని విధేయత చూపడం' },
      6: { aEn: 'Joshua', aTe: 'యెహోషువ', dEn: '~1400–1375 BC', dTe: 'క్రీ.పూ. 1400–1375', tEn: 'Entering the Promised Land', tTe: 'వాగ్దాన దేశ ప్రవేశం' },
      7: { aEn: 'Samuel (trad.)', aTe: 'సమూయేలు (సంప్రదాయం)', dEn: '~1050–1000 BC', dTe: 'క్రీ.పూ. 1050–1000', tEn: 'Deliverance Through Mercy', tTe: 'పశ్చాత్తాపం & దైవ రక్షణ' },
      8: { aEn: 'Unknown / Samuel', aTe: 'సమూయేలు (సంప్రదాయం)', dEn: '~1010 BC', dTe: 'క్రీ.పూ. 1010', tEn: 'Loyalty & Redemption', tTe: 'విశ్వాసం & విమోచన' },
      9: { aEn: 'Samuel, Nathan & Gad', aTe: 'సమూయేలు, నాతాను, గాదు', dEn: '~930 BC', dTe: 'క్రీ.పూ. 930', tEn: 'Israel’s First Kings', tTe: 'ఇశ్రాయేలు మొదటి రాజులు' },
      10: { aEn: 'Nathan & Gad (trad.)', aTe: 'నాతాను & గాదు (సంప్రదాయం)', dEn: '~930 BC', dTe: 'క్రీ.పూ. 930', tEn: 'King David’s Reign & Covenant', tTe: 'దావీదు పాలన & నిత్య నిబంధన' },
      11: { aEn: 'Jeremiah (trad.)', aTe: 'యిర్మీయా (సంప్రదాయం)', dEn: '~560 BC', dTe: 'క్రీ.పూ. 560', tEn: 'Temple & Divided Kingdom', tTe: 'దేవాలయం & విభజించబడిన రాజ్యం' },
      12: { aEn: 'Jeremiah (trad.)', aTe: 'యిర్మీయా (సంప్రదాయం)', dEn: '~560 BC', dTe: 'క్రీ.పూ. 560', tEn: 'Prophets’ Warnings & Exile', tTe: 'ప్రవక్తల హెచ్చరికలు & చెర' },
      13: { aEn: 'Ezra (trad.)', aTe: 'ఎజ్రా (సంప్రదాయం)', dEn: '~450–425 BC', dTe: 'క్రీ.పూ. 450–425', tEn: 'David’s Line & Worship', tTe: 'దావీదు వంశం & ఆరాధన' },
      14: { aEn: 'Ezra (trad.)', aTe: 'ఎజ్రా (సంప్రదాయం)', dEn: '~450–425 BC', dTe: 'క్రీ.పూ. 450–425', tEn: 'Seeking God in Revival', tTe: 'ఆత్మీయ ఉజ్జీవం & పునరుద్ధరణ' },
      15: { aEn: 'Ezra', aTe: 'ఎజ్రా', dEn: '~450 BC', dTe: 'క్రీ.పూ. 450', tEn: 'Rebuilding the Temple', tTe: 'దేవాలయ పునర్నిర్మాణం' },
      16: { aEn: 'Nehemiah', aTe: 'నెహెమ్యా', dEn: '~430 BC', dTe: 'క్రీ.పూ. 430', tEn: 'Prayerful Leadership & Restoration', tTe: 'ప్రార్థనతో కూడిన నాయకత్వం' },
      17: { aEn: 'Mordecai (trad.)', aTe: 'మొర్దెకై (సంప్రదాయం)', dEn: '~460 BC', dTe: 'క్రీ.పూ. 460', tEn: 'God’s Hidden Providence', tTe: 'దేవుని అదృశ్య నడిపింపు' },
      18: { aEn: 'Unknown', aTe: 'తెలియదు', dEn: 'Patriarchal era', dTe: 'పురాతన కాలం', tEn: 'Trusting God in Suffering', tTe: 'శ్రమలలో దేవునిపై నమ్మకం' },
      19: { aEn: 'David, Asaph, Moses & others', aTe: 'దావీదు, ఆసాపు, మోషే & ఇతరులు', dEn: '~1400–450 BC', dTe: 'క్రీ.పూ. 1400–450', tEn: 'Songs of Prayer & Praise', tTe: 'ప్రార్థన & స్తుతి గీతాలు' },
      20: { aEn: 'Solomon, Agur & Lemuel', aTe: 'సొలొమోను, ఆగూరు, లెమూయేలు', dEn: '~950–700 BC', dTe: 'క్రీ.పూ. 950–700', tEn: 'Wisdom for Daily Life', tTe: 'అనుదిన జీవిత జ్ఞానం' },
      21: { aEn: 'Solomon (trad.)', aTe: 'సొలొమోను (సంప్రదాయం)', dEn: '~935 BC', dTe: 'క్రీ.పూ. 935', tEn: 'Finding Meaning in God', tTe: 'దేవునిలో నిజమైన అర్థం' },
      22: { aEn: 'Solomon', aTe: 'సొలొమోను', dEn: '~960 BC', dTe: 'క్రీ.పూ. 960', tEn: 'Faithful Love & Devotion', tTe: 'పవిత్ర ప్రేమ & నిబద్ధత' },
      23: { aEn: 'Isaiah', aTe: 'యెషయా', dEn: '~740–680 BC', dTe: 'క్రీ.పూ. 740–680', tEn: 'Salvation & Coming Messiah', tTe: 'రక్షణ & రాబోయే మెస్సీయ' },
      24: { aEn: 'Jeremiah', aTe: 'యిర్మీయా', dEn: '~627–585 BC', dTe: 'క్రీ.పూ. 627–585', tEn: 'Repentance & New Covenant', tTe: 'పశ్చాత్తాపం & క్రొత్త నిబంధన' },
      25: { aEn: 'Jeremiah', aTe: 'యిర్మీయా', dEn: '~586 BC', dTe: 'క్రీ.పూ. 586', tEn: 'Grief & Morning Mercies', tTe: 'దుఃఖంలో నూతన కృప' },
      26: { aEn: 'Ezekiel', aTe: 'యెహెజ్కేలు', dEn: '~593–571 BC', dTe: 'క్రీ.పూ. 593–571', tEn: 'God’s Glory & New Life', tTe: 'దేవుని మహిమ & నూతన జీవం' },
      27: { aEn: 'Daniel', aTe: 'దానియేలు', dEn: '~535 BC', dTe: 'క్రీ.పూ. 535', tEn: 'Faithful Stand & God’s Kingdom', tTe: 'ధైర్యమైన విశ్వాసం & దైవ రాజ్యం' },
      28: { aEn: 'Hosea', aTe: 'హోషేయ', dEn: '~715 BC', dTe: 'క్రీ.పూ. 715', tEn: 'God’s Forgiving Love', tTe: 'క్షమించే దేవుని ప్రేమ' },
      29: { aEn: 'Joel', aTe: 'యోవేలు', dEn: '~835–500 BC', dTe: 'క్రీ.పూ. 835–500', tEn: 'Repentance & the Spirit', tTe: 'పశ్చాత్తాపం & పవిత్రాత్మ' },
      30: { aEn: 'Amos', aTe: 'ఆమోసు', dEn: '~760 BC', dTe: 'క్రీ.పూ. 760', tEn: 'Justice & True Worship', tTe: 'న్యాయం & నిజమైన ఆరాధన' },
      31: { aEn: 'Obadiah', aTe: 'ఓబద్యా', dEn: '~586 BC', dTe: 'క్రీ.పూ. 586', tEn: 'Pride Falls, God Reigns', tTe: 'అహంకార పతనం, దేవుని విజయం' },
      32: { aEn: 'Jonah', aTe: 'యోనా', dEn: '~760 BC', dTe: 'క్రీ.పూ. 760', tEn: 'Mercy for All Nations', tTe: 'అన్ని జాతులపై దేవుని కనికరం' },
      33: { aEn: 'Micah', aTe: 'మీకా', dEn: '~735–700 BC', dTe: 'క్రీ.పూ. 735–700', tEn: 'Justice, Mercy & Humility', tTe: 'న్యాయం, దయ & వినయం' },
      34: { aEn: 'Nahum', aTe: 'నహూము', dEn: '~650 BC', dTe: 'క్రీ.పూ. 650', tEn: 'God Defends the Oppressed', tTe: 'అణగారిన వారికి న్యాయం' },
      35: { aEn: 'Habakkuk', aTe: 'హబక్కూకు', dEn: '~607 BC', dTe: 'క్రీ.పూ. 607', tEn: 'Joyful Faith in Hard Times', tTe: 'కష్టాలలో విశ్వాస ఆనందం' },
      36: { aEn: 'Zephaniah', aTe: 'జెఫన్యా', dEn: '~630 BC', dTe: 'క్రీ.పూ. 630', tEn: 'Day of the Lord & Restoration', tTe: 'ప్రభువు దినం & పునరుద్ధరణ' },
      37: { aEn: 'Haggai', aTe: 'హగ్గయి', dEn: '520 BC', dTe: 'క్రీ.పూ. 520', tEn: 'Put God First', tTe: 'దేవుని మొదటి స్థానంలో ఉంచడం' },
      38: { aEn: 'Zechariah', aTe: 'జెకర్యా', dEn: '~520–480 BC', dTe: 'క్రీ.పూ. 520–480', tEn: 'Hope of the Coming King', tTe: 'రాబోయే రక్షకుని నిరీక్షణ' },
      39: { aEn: 'Malachi', aTe: 'మలాకీ', dEn: '~430 BC', dTe: 'క్రీ.పూ. 430', tEn: 'Sincere Hearts & Honor', tTe: 'నిజాయితీ హృదయంతో ఆరాధన' },
      40: { aEn: 'Matthew', aTe: 'మత్తయి', dEn: '~AD 55–65', dTe: 'క్రీ.శ. 55–65', tEn: 'Jesus the Promised King', tTe: 'వాగ్దాన రాజు అయిన యేసు' },
      41: { aEn: 'John Mark', aTe: 'మార్కు', dEn: '~AD 55–65', dTe: 'క్రీ.శ. 55–65', tEn: 'Jesus the Servant Savior', tTe: 'సేవకుడైన రక్షకుడు యేసు' },
      42: { aEn: 'Luke', aTe: 'లూకా', dEn: '~AD 60–62', dTe: 'క్రీ.శ. 60–62', tEn: 'Jesus’ Compassion for All', tTe: 'అందరిపై యేసు కనికరం' },
      43: { aEn: 'Apostle John', aTe: 'అపొ. యోహాను', dEn: '~AD 85–90', dTe: 'క్రీ.శ. 85–90', tEn: 'Believe & Have Eternal Life', tTe: 'విశ్వాసం ద్వారా నిత్యజీవం' },
      44: { aEn: 'Luke', aTe: 'లూకా', dEn: '~AD 62–64', dTe: 'క్రీ.శ. 62–64', tEn: 'Spirit-Empowered Church', tTe: 'ఆత్మ శక్తితో సంఘ వ్యాప్తి' },
      45: { aEn: 'Apostle Paul', aTe: 'అపొ. పౌలు', dEn: '~AD 57', dTe: 'క్రీ.శ. 57', tEn: 'Righteousness by Faith', tTe: 'విశ్వాసం ద్వారా నీతి' },
      46: { aEn: 'Apostle Paul', aTe: 'అపొ. పౌలు', dEn: '~AD 55', dTe: 'క్రీ.శ. 55', tEn: 'Unity, Love & Resurrection', tTe: 'ఐక్యత, ప్రేమ & పునరుత్థానం' },
      47: { aEn: 'Apostle Paul', aTe: 'అపొ. పౌలు', dEn: '~AD 55–56', dTe: 'క్రీ.శ. 55–56', tEn: 'Strength in Weakness', tTe: 'బలహీనతలో దేవుని బలం' },
      48: { aEn: 'Apostle Paul', aTe: 'అపొ. పౌలు', dEn: '~AD 49', dTe: 'క్రీ.శ. 49', tEn: 'Freedom by Grace in Christ', tTe: 'కృప ద్వారా స్వాతంత్ర్యం' },
      49: { aEn: 'Apostle Paul', aTe: 'అపొ. పౌలు', dEn: '~AD 60–62', dTe: 'క్రీ.శ. 60–62', tEn: 'Identity & Armor in Christ', tTe: 'క్రీస్తులో గుర్తింపు & కవచం' },
      50: { aEn: 'Apostle Paul', aTe: 'అపొ. పౌలు', dEn: '~AD 61', dTe: 'క్రీ.శ. 61', tEn: 'Unshakable Joy in Christ', tTe: 'క్రీస్తులో నిత్య ఆనందం' },
      51: { aEn: 'Apostle Paul', aTe: 'అపొ. పౌలు', dEn: '~AD 60–62', dTe: 'క్రీ.శ. 60–62', tEn: 'Jesus Above All Things', tTe: 'సమస్తానికి పైన ఉన్న యేసు' },
      52: { aEn: 'Apostle Paul', aTe: 'అపొ. పౌలు', dEn: '~AD 51', dTe: 'క్రీ.శ. 51', tEn: 'Hope in Christ’s Return', tTe: 'క్రీస్తు రాకడపై నిరీక్షణ' },
      53: { aEn: 'Apostle Paul', aTe: 'అపొ. పౌలు', dEn: '~AD 51–52', dTe: 'క్రీ.శ. 51–52', tEn: 'Stand Firm in Trials', tTe: 'శ్రమలలో స్థిరంగా నిలబడండి' },
      54: { aEn: 'Apostle Paul', aTe: 'అపొ. పౌలు', dEn: '~AD 63–65', dTe: 'క్రీ.శ. 63–65', tEn: 'Sound Teaching & Leadership', tTe: 'సరైన బోధ & నాయకత్వం' },
      55: { aEn: 'Apostle Paul', aTe: 'అపొ. పౌలు', dEn: '~AD 66–67', dTe: 'క్రీ.శ. 66–67', tEn: 'Finish the Race Faithfully', tTe: 'విశ్వాస పరుగును పూర్తిచేయడం' },
      56: { aEn: 'Apostle Paul', aTe: 'అపొ. పౌలు', dEn: '~AD 63–65', dTe: 'క్రీ.శ. 63–65', tEn: 'Grace That Shapes Good Deeds', tTe: 'సత్క్రియలకు ప్రేరేపించే కృప' },
      57: { aEn: 'Apostle Paul', aTe: 'అపొ. పౌలు', dEn: '~AD 60–62', dTe: 'క్రీ.శ. 60–62', tEn: 'Forgiveness & Reconciliation', tTe: 'క్షమాపణ & సమాధానం' },
      58: { aEn: 'Unknown', aTe: 'తెలియదు', dEn: '~AD 64–69', dTe: 'క్రీ.శ. 64–69', tEn: 'Jesus Our Greater High Priest', tTe: 'శ్రేష్ఠుడైన ప్రధానయాజకుడు యేసు' },
      59: { aEn: 'James (Jesus’ brother)', aTe: 'యాకోబు', dEn: '~AD 45–49', dTe: 'క్రీ.శ. 45–49', tEn: 'Living Faith in Action', tTe: 'క్రియలతో కూడిన విశ్వాసం' },
      60: { aEn: 'Apostle Peter', aTe: 'అపొ. పేతురు', dEn: '~AD 62–64', dTe: 'క్రీ.శ. 62–64', tEn: 'Living Hope Through Suffering', tTe: 'శ్రమల మధ్య సజీవ నిరీక్షణ' },
      61: { aEn: 'Apostle Peter', aTe: 'అపొ. పేతురు', dEn: '~AD 65–68', dTe: 'క్రీ.శ. 65–68', tEn: 'Grow in Truth & Guard Faith', tTe: 'సత్యంలో ఎదుగుదల' },
      62: { aEn: 'Apostle John', aTe: 'అపొ. యోహాను', dEn: '~AD 85–95', dTe: 'క్రీ.శ. 85–95', tEn: 'Walk in Light & Love', tTe: 'వెలుగులో & ప్రేమలో నడవడం' },
      63: { aEn: 'Apostle John', aTe: 'అపొ. యోహాను', dEn: '~AD 85–95', dTe: 'క్రీ.శ. 85–95', tEn: 'Truth Joined with Love', tTe: 'సత్యం & ప్రేమ సమతుల్యత' },
      64: { aEn: 'Apostle John', aTe: 'అపొ. యోహాను', dEn: '~AD 85–95', dTe: 'క్రీ.శ. 85–95', tEn: 'Generous Hospitality', tTe: 'ఉదార ఆతిథ్యం & మంచి నడత' },
      65: { aEn: 'Jude (Jesus’ brother)', aTe: 'యూదా', dEn: '~AD 65–80', dTe: 'క్రీ.శ. 65–80', tEn: 'Stand for the True Faith', tTe: 'నిజ విశ్వాసాన్ని కాపాడుకోవడం' },
      66: { aEn: 'Apostle John', aTe: 'అపొ. యోహాను', dEn: '~AD 95', dTe: 'క్రీ.శ. 95', tEn: 'Christ’s Final Victory', tTe: 'క్రీస్తు అంతిమ విజయం' }
    };

    function updateMarkChapterReadBtn() {
      const btn = document.getElementById('btn-mark-chapter-read');
      if (!btn) return;
      const isEn = STATE.lang === 'en';
      const done = isCurrentChapterMarkedRead();
      btn.textContent = done
        ? (isEn ? '✓ Chapter Completed' : '✓ చదవడం పూర్తయింది')
        : (isEn ? '○ Mark Chapter as Read' : '○ చదవడం అయిపోయింది');
      btn.className = done
        ? 'px-5 py-2.5 rounded-2xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300 border border-emerald-400 font-bold text-xs sm:text-sm transition flex items-center gap-1.5'
        : 'px-5 py-2.5 rounded-2xl bg-white dark:bg-navy-900 text-navy-900 dark:text-gold-400 border border-gold-500/50 font-bold text-xs sm:text-sm hover:border-gold-500 transition flex items-center gap-1.5';
    }

    function getReadChapterMeta() {
      return safeJsonParse(localStorage.getItem('tb_read_meta'), {});
    }

    function saveReadChapterMeta(meta) {
      safeStorageSet('tb_read_meta', JSON.stringify(meta || {}));
    }

    function formatCompletionDateTime(iso, isEn) {
      if (!iso) return '';
      const d = new Date(iso);
      if (isNaN(d.getTime())) return '';
      try {
        return d.toLocaleString(isEn ? 'en-IN' : 'te-IN', {
          day: 'numeric', month: 'short', year: 'numeric',
          hour: 'numeric', minute: '2-digit', hour12: true
        });
      } catch (e) {
        return iso.slice(0, 16).replace('T', ' ');
      }
    }

    function toggleCurrentChapterRead() {
      const bKey = String(STATE.bookId);
      const list = Array.isArray(STATE.readChapters[bKey]) ? STATE.readChapters[bKey] : [];
      const idx = list.indexOf(STATE.chapter);
      const isEn = STATE.lang === 'en';
      const meta = getReadChapterMeta();
      const metaKey = `${STATE.bookId}:${STATE.chapter}`;
      if (idx >= 0) {
        list.splice(idx, 1);
        delete meta[metaKey];
        saveReadChapterMeta(meta);
        showToast(isEn ? 'Removed from read chapters' : 'చదివిన జాబితా నుండి తొలగించబడింది');
      } else {
        list.push(STATE.chapter);
        list.sort((a, b) => a - b);
        const endMs = Date.now();
        const startMs = (window._chReadStartKey === metaKey && window._chReadStartMs) ? window._chReadStartMs : endMs;
        const durationSec = Math.max(0, Math.round((endMs - startMs) / 1000));
        meta[metaKey] = {
          startTs: new Date(startMs).toISOString(),
          endTs: new Date(endMs).toISOString(),
          durationSec
        };
        saveReadChapterMeta(meta);
        recordReadingStreak();
        STATE.readChapters[bKey] = list;
        const bookMeta = BOOKS_66.find((b) => b.id === STATE.bookId);
        let totalReadNow = 0;
        Object.values(STATE.readChapters).forEach((arr) => { if (Array.isArray(arr)) totalReadNow += arr.length; });
        const finishedBook = bookMeta && list.length >= bookMeta.ch;
        const milestones = new Set([1, 5, 10, 25, 50, 100, 200, 300, 500, 1189]);
        if (finishedBook) {
          showToast(isEn
            ? `🏆 Praise God! You completed ${bookMeta.en}!`
            : `🏆 దేవునికి స్తోత్రం! ${bookMeta.te} పుస్తకము పూర్తయింది!`);
        } else if (milestones.has(totalReadNow)) {
          showToast(isEn
            ? `🌟 Milestone! ${totalReadNow} chapters read — keep shining in His Word!`
            : `🌟 అభినందనలు! ${totalReadNow} అధ్యాయాలు పూర్తయ్యాయి — దేవుని వాక్యంలో కొనసాగండి!`);
        } else {
          const msgsEn = [
            '✨ Well done! His Word is a lamp to your feet.',
            '🙏 Blessed time in Scripture — keep going!',
            '📖 Faith comes by hearing His Word. Great reading!',
            '💛 Stay rooted in His promises today.',
            '🌿 Great consistency! Your spirit is growing stronger.',
            '🕊️ May this chapter bring you peace today.'
          ];
          const msgsTe = [
            '✨ చాలా బాగుంది! ఆయన వాక్యము మీ పాదములకు దీపము.',
            '🙏 దేవుని వాక్యంలో ఆశీర్వదించబడిన సమయం — కొనసాగండి!',
            '📖 విశ్వాసము వాక్యమును వినుట వలన కలుగును. అభినందనలు!',
            '💛 ఈ రోజు ఆయన వాగ్దానాలలో స్థిరంగా ఉండండి.',
            '🌿 అద్భుతమైన నిరంతరత! ఆత్మలో బలపడుతున్నారు.',
            '🕊️ ఈ అధ్యాయం మీకు సమాధానం కలిగించును గాక.'
          ];
          const pool = isEn ? msgsEn : msgsTe;
          showToast(pool[totalReadNow % pool.length]);
        }
      }
      STATE.readChapters[bKey] = list;
      safeStorageSet('tb_read_chapters', JSON.stringify(STATE.readChapters));
      if (window.CloudSync) window.CloudSync.saveUserPrefs({ readChapters: STATE.readChapters });
      updateMarkChapterReadBtn();
      if (typeof updateContinueReadingCard === 'function') updateContinueReadingCard();
    }

    function setSearchTestamentFilter(filter) {
      STATE.searchTestamentFilter = (filter === 'OT' || filter === 'NT') ? filter : 'ALL';
      ['ALL', 'OT', 'NT'].forEach((k) => {
        const el = document.getElementById(`search-filter-${k.toLowerCase()}`);
        if (!el) return;
        el.className = k === STATE.searchTestamentFilter
          ? 'px-3 py-1 rounded-full bg-navy-900 text-gold-400 text-xs font-bold border border-navy-900 transition'
          : 'px-3 py-1 rounded-full bg-white dark:bg-navy-900 text-slate-700 dark:text-slate-300 text-xs font-bold border border-slate-300 dark:border-slate-700 transition';
      });
      const inp = document.getElementById('search-input');
      if (inp && inp.value.trim().length >= 2) performSearch();
    }

    function ensureReadChaptersSeeded() {
      if (Object.keys(STATE.readChapters).length === 0 && STATE.history.length > 0) {
        STATE.history.forEach((h) => {
          const bKey = String(h.bookId);
          const list = Array.isArray(STATE.readChapters[bKey]) ? STATE.readChapters[bKey] : [];
          if (!list.includes(h.ch)) list.push(h.ch);
          STATE.readChapters[bKey] = list.sort((a, b) => a - b);
        });
        safeStorageSet('tb_read_chapters', JSON.stringify(STATE.readChapters));
      }
    }

    let progressActiveTestament = null;
    let progressExpandedDate = null;
    let progressStartDate = '';
    let progressEndDate = '';

    function setProgressDateFilter(kind, val) {
      if (kind === 'start') progressStartDate = val || '';
      else if (kind === 'end') progressEndDate = val || '';
      renderReadingProgressModal();
    }

    function clearProgressDateFilter() {
      progressStartDate = '';
      progressEndDate = '';
      renderReadingProgressModal();
    }

    function toggleProgressTestament(t) {
      progressActiveTestament = progressActiveTestament === t ? null : t;
      renderReadingProgressModal();
    }

    function toggleProgressDate(dateKey) {
      progressExpandedDate = progressExpandedDate === dateKey ? null : dateKey;
      renderReadingProgressModal();
    }

    function formatProgressDateLabel(dateKey, isEn) {
      if (!dateKey) return '';
      const [y, m, d] = dateKey.split('-').map(Number);
      const dt = new Date(y, (m || 1) - 1, d || 1);
      try {
        return dt.toLocaleDateString(isEn ? 'en-IN' : 'te-IN', { day: 'numeric', month: 'short', year: 'numeric' });
      } catch (e) {
        return dateKey;
      }
    }

    function formatDurationShort(sec, isEn) {
      const s = Math.max(0, Math.round(Number(sec) || 0));
      if (s < 60) return isEn ? `${s}s` : `${s}సె`;
      const m = Math.floor(s / 60);
      const rem = s % 60;
      if (m < 60) return isEn ? (rem ? `${m}m ${rem}s` : `${m}m`) : (rem ? `${m}ని ${rem}సె` : `${m}ని`);
      const h = Math.floor(m / 60);
      const rm = m % 60;
      return isEn ? `${h}h ${rm}m` : `${h}గం ${rm}ని`;
    }

    function normalizeReadMetaEntry(val) {
      if (!val) return null;
      if (typeof val === 'string') return { startTs: '', endTs: val, durationSec: 0 };
      if (typeof val === 'object' && (val.endTs || val.startTs)) return val;
      return null;
    }

    function formatProgressTimeOnly(iso, isEn) {
      if (!iso) return '';
      const d = new Date(iso);
      if (isNaN(d.getTime())) return '';
      try {
        return d.toLocaleTimeString(isEn ? 'en-IN' : 'te-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
      } catch (e) {
        return iso.slice(11, 19);
      }
    }

    function openReadingProgressModal() {
      ensureReadChaptersSeeded();
      progressActiveTestament = null;
      progressExpandedDate = null;
      renderReadingProgressModal();
      openModal('modal-reading-progress');
    }

    function clearBookReadingProgress(bookId) {
      delete STATE.readChapters[String(bookId)];
      const meta = getReadChapterMeta();
      Object.keys(meta).forEach((k) => { if (k.startsWith(`${bookId}:`)) delete meta[k]; });
      saveReadChapterMeta(meta);
      STATE.history = STATE.history.filter((h) => h.bookId !== bookId);
      safeStorageSet('tb_read_chapters', JSON.stringify(STATE.readChapters));
      safeStorageSet('tb_history', JSON.stringify(STATE.history));
      if (window.CloudSync) window.CloudSync.saveUserPrefs({ readChapters: STATE.readChapters });
      renderRecentHistory();
      renderReadingProgressModal();
      if (typeof updateContinueReadingCard === 'function') updateContinueReadingCard();
      showToast(STATE.lang === 'en' ? 'Book progress cleared' : 'పుస్తక పఠన స్థితి క్లియర్ చేయబడింది');
    }

    function clearAllReadingProgress() {
      const isEn = STATE.lang === 'en';
      const ok = window.confirm(isEn
        ? 'Clear ALL completed chapters and completion dates?'
        : 'పూర్తయిన అన్ని అధ్యాయాలు మరియు తేదీలను క్లియర్ చేయాలా?');
      if (!ok) return;
      STATE.readChapters = {};
      STATE.history = [];
      safeStorageSet('tb_read_chapters', '{}');
      safeStorageSet('tb_read_meta', '{}');
      safeStorageSet('tb_history', '[]');
      if (window.CloudSync) window.CloudSync.saveUserPrefs({ readChapters: {} });
      renderRecentHistory();
      renderReadingProgressModal();
      if (typeof updateContinueReadingCard === 'function') updateContinueReadingCard();
      if (typeof updateMarkChapterReadBtn === 'function') updateMarkChapterReadBtn();
      showToast(isEn ? 'All reading progress cleared' : 'అన్ని పఠన వివరాలు క్లియర్ చేయబడ్డాయి');
    }

    function continueFromProgress(bookId, ch) {
      closeModal('modal-reading-progress', true);
      chooseChapterFromPicker(bookId, ch);
    }

    function computeReadingStats() {
      const meta = getReadChapterMeta();
      const now = new Date();
      const mkKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const weekStart = new Date(now);
      weekStart.setDate(now.getDate() - 6);
      const monthStart = new Date(now);
      monthStart.setDate(now.getDate() - 29);
      const weekKey = mkKey(weekStart);
      const monthKey = mkKey(monthStart);
      let weekDone = 0, monthDone = 0, durSum = 0, durCount = 0;
      Object.values(meta).forEach((rawVal) => {
        const entry = normalizeReadMetaEntry(rawVal);
        if (!entry) return;
        const ts = entry.endTs || entry.startTs;
        const dObj = new Date(ts);
        const dateKey = isNaN(dObj.getTime()) ? String(ts).slice(0, 10) : mkKey(dObj);
        if (dateKey >= weekKey) weekDone += 1;
        if (dateKey >= monthKey) monthDone += 1;
        if (entry.durationSec > 0 && entry.durationSec < 7200) {
          durSum += entry.durationSec;
          durCount += 1;
        }
      });
      const avgSec = durCount > 0 ? Math.round(durSum / durCount) : 0;
      return { weekDone, monthDone, avgSec };
    }

    function exportReadingProgressCSV() {
      const isEn = STATE.lang === 'en';
      const meta = getReadChapterMeta();
      const rows = [];
      Object.entries(meta).forEach(([k, rawVal]) => {
        const entry = normalizeReadMetaEntry(rawVal);
        if (!entry) return;
        const [bStr, cStr] = k.split(':');
        const book = BOOKS_66.find((b) => b.id === parseInt(bStr, 10));
        if (!book) return;
        const ts = entry.endTs || entry.startTs;
        const dObj = new Date(ts);
        const dateKey = isNaN(dObj.getTime())
          ? String(ts).slice(0, 10)
          : `${dObj.getFullYear()}-${String(dObj.getMonth() + 1).padStart(2, '0')}-${String(dObj.getDate()).padStart(2, '0')}`;
        rows.push({
          dateKey,
          sortTs: String(ts),
          bookName: isEn ? book.en : book.te,
          ch: parseInt(cStr, 10) || 0,
          start: entry.startTs ? formatProgressTimeOnly(entry.startTs) : '',
          end: entry.endTs ? formatProgressTimeOnly(entry.endTs) : '',
          dur: entry.durationSec || 0
        });
      });
      if (!rows.length) {
        showToast(isEn ? 'No reading history to export yet' : 'ఎగుమతి చేయడానికి పఠన వివరాలు లేవు');
        return;
      }
      rows.sort((a, b) => b.sortTs.localeCompare(a.sortTs));
      const esc = (v) => `"${String(v).replace(/"/g, '""')}"`;
      const header = isEn
        ? 'Date,Book,Chapter,Start Time,End Time,Duration (sec)'
        : 'తేదీ,పుస్తకం,అధ్యాయం,ప్రారంభ సమయం,ముగింపు సమయం,సమయం (సెకన్లు)';
      const csv = [
        header,
        ...rows.map((r) => [esc(r.dateKey), esc(r.bookName), r.ch, esc(r.start), esc(r.end), r.dur].join(','))
      ].join('\n');
      const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `holy-bible-reading-log-${getTodayIsoDate()}.csv`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast(isEn ? 'Reading log CSV downloaded ⬇️' : 'పఠన వివరాలు CSV డౌన్‌లోడ్ అయ్యాయి ⬇️');
    }

    function shareReadingProgress() {
      const isEn = STATE.lang === 'en';
      const totalChaptersAll = BOOKS_66.reduce((sum, b) => sum + b.ch, 0);
      let totalCompleted = 0;
      BOOKS_66.forEach((b) => {
        const list = STATE.readChapters[String(b.id)];
        if (Array.isArray(list)) totalCompleted += list.length;
      });
      const pct = totalChaptersAll ? Math.round((totalCompleted / totalChaptersAll) * 100) : 0;
      const streak = typeof getReadingStreak === 'function' ? getReadingStreak() : 0;
      const stats = computeReadingStats();
      const text = isEn
        ? `📖 Holy Bible Reading Progress\n✅ ${totalCompleted} / ${totalChaptersAll} chapters (${pct}%)\n🔥 ${streak}-day streak\n📅 This week: ${stats.weekDone} • This month: ${stats.monthDone}\n✨ Keep reading daily!`
        : `📖 పరిశుద్ధ బైబిల్ పఠన పురోగతి\n✅ ${totalCompleted} / ${totalChaptersAll} అధ్యాయాలు (${pct}%)\n🔥 ${streak} రోజుల వరుస\n📅 ఈ వారం: ${stats.weekDone} • ఈ నెల: ${stats.monthDone}\n✨ ప్రతిరోజూ వాక్యం చదువుదాం!`;
      openShareChoiceModal({
        header: isEn ? '📖 Reading Progress' : '📖 పఠన పురోగతి',
        text,
        imgText: isEn
          ? `${totalCompleted} / ${totalChaptersAll} chapters (${pct}%)\n🔥 ${streak}-day streak • Week: ${stats.weekDone} • Month: ${stats.monthDone}`
          : `${totalCompleted} / ${totalChaptersAll} అధ్యాయాలు (${pct}%)\n🔥 ${streak} రోజుల వరుస • ఈ వారం: ${stats.weekDone} • ఈ నెల: ${stats.monthDone}`,
        ref: isEn ? 'Holy Bible App' : 'పరిశుద్ధ బైబిల్ యాప్',
        theme: 'photo:sunrise',
        fileName: 'bible_progress.png'
      });
      return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text)
          .then(() => showToast(isEn ? 'Progress summary copied! 📋' : 'పురోగతి వివరాలు కాపీ చేయబడ్డాయి! 📋'))
          .catch(() => showToast(text));
      } else {
        showToast(isEn ? 'Share not supported on this device' : 'ఈ పరికరంలో షేర్ సదుపాయం లేదు');
      }
    }

    function renderReadingProgressModal() {
      const body = document.getElementById('reading-progress-body');
      const summaryEl = document.getElementById('progress-overall-summary');
      const isEn = STATE.lang === 'en';
      const stats = computeReadingStats();
      const avgLabel = stats.avgSec > 0
        ? (isEn
          ? `${Math.floor(stats.avgSec / 60)}m ${stats.avgSec % 60}s/ch`
          : `${Math.floor(stats.avgSec / 60)}ని ${stats.avgSec % 60}సె/అధ్య.`)
        : '';

      let totalCompleted = 0;
      let otDone = 0, otTotal = 0, ntDone = 0, ntTotal = 0;
      const totalChaptersAll = BOOKS_66.reduce((sum, b) => sum + b.ch, 0);
      const meta = getReadChapterMeta();
      const todayPrefix = getTodayIsoDate();
      let todayDone = 0;

      const startedBooks = [];
      BOOKS_66.forEach((book) => {
        const completed = Array.isArray(STATE.readChapters[String(book.id)]) ? STATE.readChapters[String(book.id)] : [];
        totalCompleted += completed.length;
        if (book.t === 'OT') { otTotal += book.ch; otDone += completed.length; }
        else { ntTotal += book.ch; ntDone += completed.length; }
        completed.forEach((c) => {
          const entry = normalizeReadMetaEntry(meta[`${book.id}:${c}`]);
          if (entry && entry.endTs && entry.endTs.startsWith(todayPrefix)) todayDone += 1;
        });
        if (completed.length > 0) {
          const completedSet = new Set(completed);
          const pending = [];
          for (let c = 1; c <= book.ch; c++) {
            if (!completedSet.has(c)) pending.push(c);
          }
          const nextCh = pending.length > 0 ? pending[0] : completed[completed.length - 1];
          startedBooks.push({ book, completed, pending, nextCh });
        }
      });

      const otPct = otTotal ? Math.round((otDone / otTotal) * 100) : 0;
      const ntPct = ntTotal ? Math.round((ntDone / ntTotal) * 100) : 0;

      // Group completion timestamps by local date (YYYY-MM-DD)
      const byDateMap = {};
      Object.entries(meta).forEach(([k, rawVal]) => {
        const entry = normalizeReadMetaEntry(rawVal);
        if (!entry) return;
        const ts = entry.endTs || entry.startTs;
        const [bStr, cStr] = k.split(':');
        const bId = parseInt(bStr, 10);
        const cNum = parseInt(cStr, 10);
        const book = BOOKS_66.find((b) => b.id === bId);
        if (!book) return;
        const dObj = new Date(ts);
        const dateKey = isNaN(dObj.getTime())
          ? String(ts).slice(0, 10)
          : `${dObj.getFullYear()}-${String(dObj.getMonth() + 1).padStart(2, '0')}-${String(dObj.getDate()).padStart(2, '0')}`;
        if (!byDateMap[dateKey]) byDateMap[dateKey] = [];
        byDateMap[dateKey].push({ book, ch: cNum, ts, startTs: entry.startTs, durationSec: entry.durationSec || 0 });
      });
      const allDateGroups = Object.entries(byDateMap)
        .sort((a, b) => b[0].localeCompare(a[0]))
        .map(([dateKey, items]) => ({
          dateKey,
          items: items.sort((a, b) => String(b.ts).localeCompare(String(a.ts)))
        }));
      const hasDateFilter = Boolean(progressStartDate || progressEndDate);
      const dateGroups = allDateGroups
        .filter((g) => {
          if (progressStartDate && g.dateKey < progressStartDate) return false;
          if (progressEndDate && g.dateKey > progressEndDate) return false;
          return true;
        })
        .slice(0, hasDateFilter ? 366 : 30);
      const filteredTotal = dateGroups.reduce((sum, g) => sum + g.items.length, 0);

      const otActive = progressActiveTestament === 'OT';
      const ntActive = progressActiveTestament === 'NT';
      const summaryCardsHtml = `
        <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px;">
          <button type="button" onclick="toggleProgressTestament('OT')" style="padding: 7px 9px; border: 2px solid ${otActive ? '#D4AF37' : '#e2e8f0'};" class="text-left rounded-xl ${otActive ? 'bg-gold-100/70 dark:bg-navy-800' : 'bg-ivory dark:bg-navy-950'} space-y-1 transition cursor-pointer">
            <div class="flex justify-between text-[11px] font-bold">
              <span class="text-navy-900 dark:text-gold-400">${isEn ? 'Old Testament' : 'పాత నిబంధన'} ${otActive ? '▾' : '▸'}</span>
              <span>${otDone}/${otTotal}</span>
            </div>
            <div style="width: 100%; height: 6px; border-radius: 999px; overflow: hidden;" class="bg-slate-200 dark:bg-navy-900">
              <div style="height: 100%; width: ${Math.max(otDone > 0 ? 3 : 0, otPct)}%; background-color: #D4AF37;"></div>
            </div>
          </button>
          <button type="button" onclick="toggleProgressTestament('NT')" style="padding: 7px 9px; border: 2px solid ${ntActive ? '#16A34A' : '#e2e8f0'};" class="text-left rounded-xl ${ntActive ? 'bg-emerald-50 dark:bg-navy-800' : 'bg-ivory dark:bg-navy-950'} space-y-1 transition cursor-pointer">
            <div class="flex justify-between text-[11px] font-bold">
              <span class="text-navy-900 dark:text-gold-400">${isEn ? 'New Testament' : 'క్రొత్త నిబంధన'} ${ntActive ? '▾' : '▸'}</span>
              <span>${ntDone}/${ntTotal}</span>
            </div>
            <div style="width: 100%; height: 6px; border-radius: 999px; overflow: hidden;" class="bg-slate-200 dark:bg-navy-900">
              <div style="height: 100%; width: ${Math.max(ntDone > 0 ? 3 : 0, ntPct)}%; background-color: #16A34A;"></div>
            </div>
          </button>
        </div>
        ${todayDone > 0 ? `<div style="padding: 4px 10px;" class="rounded-xl bg-emerald-100/70 dark:bg-emerald-900/30 border border-emerald-400/40 text-[11px] font-bold text-emerald-800 dark:text-emerald-300 text-center">🎉 ${isEn ? `Today: ${todayDone} chapter${todayDone === 1 ? '' : 's'} completed` : `ఈ రోజు: ${todayDone} అధ్యాయం${todayDone === 1 ? '' : 'లు'} పూర్తి`}</div>` : ''}
        ${(() => {
          const curStreak = typeof getReadingStreak === 'function' ? getReadingStreak() : 0;
          const completedBooksCnt = startedBooks.filter((sb) => sb.completed.length >= sb.book.ch).length;
          const streakMsg = curStreak >= 7
            ? (isEn ? `🔥 ${curStreak} days in a row! Praise God for your faithfulness!` : `🔥 వరుసగా ${curStreak} రోజులు! మీ నమ్మకత్వానికి దేవునికి స్తోత్రం!`)
            : curStreak >= 3
              ? (isEn ? `🔥 ${curStreak}-day streak — His Word is a lamp to your feet!` : `🔥 వరుసగా ${curStreak} రోజులు — ఆయన వాక్యము మీ పాదములకు దీపము!`)
              : curStreak >= 1
                ? (isEn ? `🌱 Great start! Keep coming back tomorrow.` : `🌱 మంచి ప్రారంభం! రేపు కూడా కొనసాగండి.`)
                : (isEn ? `📖 Begin today — even one chapter brings peace.` : `📖 ఈ రోజే ప్రారంభించండి — ఒక్క అధ్యాయమైనా శాంతినిస్తుంది.`);
          const badges = [
            { ok: totalCompleted >= 1, label: isEn ? 'First Step' : 'మొదటి అడుగు', icon: '🌱' },
            { ok: curStreak >= 7, label: isEn ? '7d Streak' : '7 రోజులు', icon: '🔥' },
            { ok: totalCompleted >= 25, label: isEn ? '25 Ch' : '25 అధ్య.', icon: '📖' },
            { ok: completedBooksCnt >= 1, label: isEn ? '1 Book Done' : '1 పుస్తకం', icon: '🏆' },
            { ok: totalCompleted >= 100, label: isEn ? '100 Ch' : '100 అధ్య.', icon: '🌟' },
            { ok: ntDone >= ntTotal && ntTotal > 0, label: isEn ? 'NT Done' : 'క్రొ.ని. పూర్తి', icon: '👑' }
          ];
          return `
            <div style="padding: 7px 10px; border: 1px solid #e2e8f0;" class="rounded-xl bg-white dark:bg-navy-950 space-y-1.5">
              <p class="text-[11px] font-bold text-navy-900 dark:text-gold-400 text-center">${streakMsg}</p>
              <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 4px;">
                ${badges.map((bd) => `<span style="padding: 2px 7px; opacity: ${bd.ok ? '1' : '0.42'};" class="rounded-full text-[10px] font-bold border ${bd.ok ? 'bg-gold-100 dark:bg-navy-800 border-gold-500 text-navy-900 dark:text-gold-400' : 'bg-slate-100 dark:bg-navy-900 border-slate-300 dark:border-slate-700 text-slate-500'}">${bd.icon} ${bd.label}</span>`).join('')}
              </div>
            </div>
          `;
        })()}
        <div style="padding: 5px 10px; border: 1px solid #e2e8f0;" class="rounded-xl bg-ivory dark:bg-navy-950 text-[11px] font-bold text-navy-800 dark:text-gold-400 text-center">
          ${isEn
            ? `This week: ${stats.weekDone} ch • This month: ${stats.monthDone} ch${avgLabel ? ` • Avg: ~${avgLabel}` : ''}`
            : `ఈ వారం: ${stats.weekDone} అధ్య. • ఈ నెల: ${stats.monthDone} అధ్య.${avgLabel ? ` • సగటు: ~${avgLabel}` : ''}`}
        </div>
        ${startedBooks.length ? `
          <div style="padding: 7px 10px; border: 1px solid #e2e8f0;" class="rounded-xl bg-white dark:bg-navy-950 space-y-1.5">
            <p class="text-[11px] font-bold text-navy-900 dark:text-gold-400">🏆 ${isEn ? 'Top Books' : 'ఎక్కువ చదివిన పుస్తకాలు'}</p>
            <div style="display: flex; flex-wrap: wrap; gap: 4px;">
              ${[...startedBooks]
                .sort((a, b) => (b.completed.length / b.book.ch) - (a.completed.length / a.book.ch))
                .slice(0, 5)
                .map((sb) => {
                  const p = Math.round((sb.completed.length / sb.book.ch) * 100);
                  const bName = isEn ? sb.book.en : sb.book.te;
                  return `<button type="button" onclick="continueFromProgress(${sb.book.id}, ${sb.nextCh})" style="padding: 2px 8px;" class="rounded-full text-[10.5px] font-bold border border-gold-500/40 bg-gold-100/60 dark:bg-navy-800 text-navy-900 dark:text-gold-400 whitespace-nowrap">${escapeHtml(bName)} ${p}%</button>`;
                }).join('')}
            </div>
          </div>
        ` : ''}
        ${allDateGroups.length ? `
          <div style="padding: 8px 10px; border: 1px solid #e2e8f0;" class="rounded-xl bg-white dark:bg-navy-950 space-y-1.5">
            <div class="flex items-center justify-between gap-2">
              <p class="text-[11px] font-bold text-navy-900 dark:text-gold-400">📅 ${isEn ? 'Daily Status (By Date)' : 'తేదీ వారీ స్థితి'}</p>
              ${hasDateFilter ? `<span style="padding: 1px 6px;" class="rounded-full bg-gold-100 dark:bg-navy-800 text-navy-900 dark:text-gold-400 font-bold text-[10px]">${isEn ? `Total: ${filteredTotal}` : `మొత్తం: ${filteredTotal}`}</span>` : ''}
            </div>
            <div style="display: flex; align-items: center; gap: 5px; flex-wrap: nowrap;">
              <input type="date" value="${progressStartDate}" onchange="setProgressDateFilter('start', this.value)" aria-label="${isEn ? 'Start Date' : 'ప్రారంభ తేదీ'}" title="${isEn ? 'Start Date' : 'ప్రారంభ తేదీ'}" style="flex: 1; min-width: 0; padding: 3px 5px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 10.5px;" class="bg-ivory dark:bg-navy-900 text-navy-900 dark:text-white font-semibold" />
              <span class="text-[10px] text-slate-400 shrink-0">→</span>
              <input type="date" value="${progressEndDate}" onchange="setProgressDateFilter('end', this.value)" aria-label="${isEn ? 'End Date' : 'ముగింపు తేదీ'}" title="${isEn ? 'End Date' : 'ముగింపు తేదీ'}" style="flex: 1; min-width: 0; padding: 3px 5px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 10.5px;" class="bg-ivory dark:bg-navy-900 text-navy-900 dark:text-white font-semibold" />
              ${hasDateFilter ? `<button type="button" onclick="clearProgressDateFilter()" aria-label="${isEn ? 'Clear dates' : 'తేదీలు క్లియర్'}" title="${isEn ? 'Clear dates' : 'తేదీలు క్లియర్'}" style="padding: 3px 7px; border-radius: 8px;" class="shrink-0 bg-slate-200 dark:bg-navy-800 text-navy-900 dark:text-white text-[10px] font-bold">✕</button>` : ''}
            </div>
            <div style="max-height: 150px;" class="space-y-1 overflow-y-auto">
              ${dateGroups.length ? dateGroups.map((g) => {
                const isOpen = progressExpandedDate === g.dateKey;
                const dLabel = g.dateKey === todayPrefix
                  ? (isEn ? `Today (${formatProgressDateLabel(g.dateKey, true)})` : `ఈ రోజు (${formatProgressDateLabel(g.dateKey, false)})`)
                  : formatProgressDateLabel(g.dateKey, isEn);
                const cntLabel = isEn
                  ? `${g.items.length} chapter${g.items.length === 1 ? '' : 's'}`
                  : `${g.items.length} అధ్యాయం${g.items.length === 1 ? '' : 'లు'}`;
                return `
                  <div style="border: 1px solid ${isOpen ? '#D4AF37' : '#e2e8f0'}; border-radius: 10px;" class="${isOpen ? 'bg-gold-100/30 dark:bg-navy-900' : 'bg-ivory dark:bg-navy-900'} overflow-hidden">
                    <button type="button" onclick="toggleProgressDate('${g.dateKey}')" style="padding: 5px 8px;" class="w-full flex items-center justify-between gap-2 text-left text-[11px]">
                      <span class="font-bold text-navy-900 dark:text-white truncate">${isOpen ? '▾' : '▸'} ${escapeHtml(dLabel)}</span>
                      <span style="padding: 1px 7px;" class="rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300 font-bold text-[10px] shrink-0">${cntLabel}</span>
                    </button>
                    ${isOpen ? `
                      <div style="padding: 4px 8px 6px; border-top: 1px solid #e2e8f0;" class="space-y-1">
                        ${g.items.map((item) => {
                          const endTxt = formatProgressTimeOnly(item.ts, isEn);
                          const startTxt = item.startTs ? formatProgressTimeOnly(item.startTs, isEn) : '';
                          const durTxt = item.durationSec > 0 ? formatDurationShort(item.durationSec, isEn) : '';
                          const timeLabel = (startTxt && durTxt)
                            ? `${startTxt} → ${endTxt} • ${durTxt}`
                            : endTxt;
                          return `
                          <button type="button" onclick="continueFromProgress(${item.book.id}, ${item.ch})" style="padding: 3px 6px; border: 1px solid #e2e8f0; border-radius: 6px;" class="w-full flex items-center justify-between gap-2 text-left bg-white dark:bg-navy-950 hover:border-gold-500 text-[11px]">
                            <span class="font-semibold text-navy-900 dark:text-slate-100 truncate">✓ ${escapeHtml(isEn ? item.book.en : item.book.te)} ${item.ch}</span>
                            <span class="text-[10px] text-slate-500 dark:text-slate-400 shrink-0">${escapeHtml(timeLabel)}</span>
                          </button>`;
                        }).join('')}
                      </div>` : ''}
                  </div>`;
              }).join('') : `<p class="text-[11px] text-slate-500 text-center py-3">${isEn ? 'No chapters completed in this date range.' : 'ఈ తేదీల మధ్య అధ్యాయాలు పూర్తి కాలేదు.'}</p>`}
            </div>
          </div>` : ''}
      `;

      // Put currently active book first, then most recently read
      startedBooks.sort((a, b) => {
        if (a.book.id === STATE.bookId) return -1;
        if (b.book.id === STATE.bookId) return 1;
        return b.completed.length - a.completed.length;
      });

      summaryEl.textContent = isEn
        ? `${totalCompleted} / ${totalChaptersAll} chapters completed across ${startedBooks.length} books`
        : `${startedBooks.length} పుస్తకములలో ${totalCompleted} / ${totalChaptersAll} అధ్యాయములు పూర్తయ్యాయి`;

      if (!startedBooks.length) {
        body.innerHTML = `<p class="text-sm text-slate-500 text-center py-8">${isEn ? 'Start reading any chapter to track your progress.' : 'పఠన పురోగతిని చూడటానికి ఏదైనా అధ్యాయము చదవడం ప్రారంభించండి.'}</p>`;
        return;
      }

      let progressBooksHtml = '';
      if (progressActiveTestament) {
        const filteredBooks = startedBooks.filter((x) => x.book.t === progressActiveTestament);
        if (!filteredBooks.length) {
          progressBooksHtml = `<p class="text-xs text-slate-500 text-center py-4">${
            progressActiveTestament === 'OT'
              ? (isEn ? 'No Old Testament chapters completed yet.' : 'పాత నిబంధనలో ఇంకా అధ్యాయాలు పూర్తి కాలేదు.')
              : (isEn ? 'No New Testament chapters completed yet.' : 'క్రొత్త నిబంధనలో ఇంకా అధ్యాయాలు పూర్తి కాలేదు.')
          }</p>`;
        } else {
          progressBooksHtml = filteredBooks.map(({ book, completed, pending, nextCh }) => {
            const pct = Math.round((completed.length / book.ch) * 100);
            const isBookComplete = pending.length === 0;
            const completedChips = completed.map((c) => `
              <button onclick="continueFromProgress(${book.id}, ${c})" style="padding: 1px 6px;" class="rounded-md bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300 text-[11px] font-bold hover:ring-1 hover:ring-emerald-500">
                ✓${c}
              </button>
            `).join('');
            const pendingLimit = 24;
            const pendingChips = pending.slice(0, pendingLimit).map((c) => `
              <button onclick="continueFromProgress(${book.id}, ${c})" style="padding: 1px 6px;" class="rounded-md bg-slate-100 dark:bg-navy-950 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold hover:border-gold-500">
                ${c}
              </button>
            `).join('') + (pending.length > pendingLimit ? `<span class="text-[11px] text-slate-400 px-1">+${pending.length - pendingLimit} ${isEn ? 'more' : 'ఇంకా'}</span>` : '');

            return `
              <div style="padding: 10px 12px;" class="rounded-2xl bg-ivory dark:bg-navy-950 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <div class="flex items-center justify-between gap-2" style="flex-wrap: nowrap;">
                  <div class="min-w-0">
                    <h4 class="font-bold text-sm text-navy-900 dark:text-white truncate">${escapeHtml(isEn ? book.en : book.te)}</h4>
                    <p class="text-[11px] text-slate-500">${completed.length}/${book.ch} (${pct}%)</p>
                  </div>
                  <div class="flex items-center gap-1 shrink-0">
                    <button onclick="clearBookReadingProgress(${book.id})" style="padding: 4px 8px;" class="rounded-lg bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 hover:bg-red-100 text-[11px] font-bold">
                      ${isEn ? 'Clear' : 'క్లియర్'}
                    </button>
                    <button onclick="continueFromProgress(${book.id}, ${nextCh})" style="padding: 4px 9px;" class="rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-900 text-[11px] font-bold shadow-sm whitespace-nowrap">
                      ${isBookComplete
                        ? (isEn ? `↺ Ch ${nextCh}` : `↺ ${nextCh}`)
                        : (isEn ? `▶ Ch ${nextCh}` : `▶ ${nextCh}`)}
                    </button>
                  </div>
                </div>
                <div style="width: 100%; height: 6px; border-radius: 999px; overflow: hidden;" class="bg-slate-200 dark:bg-navy-900">
                  <div style="height: 100%; width: ${pct}%; background-color: #D4AF37;"></div>
                </div>
                <div class="flex flex-wrap gap-1">${completedChips}</div>
                ${pending.length > 0 ? `<div class="flex flex-wrap gap-1 pt-0.5">${pendingChips}</div>` : ''}
              </div>
            `;
          }).join('');
        }
      } else {
        progressBooksHtml = `<p class="text-[11px] text-slate-500 text-center py-2">${isEn ? 'Tap Old Testament or New Testament above to view books.' : 'పుస్తకాల వివరాలు చూడటానికి పైన పాత నిబంధన లేదా క్రొత్త నిబంధన నొక్కండి.'}</p>`;
      }

      body.innerHTML = summaryCardsHtml + progressBooksHtml;
    }

    function clearReadingHistory() {
      STATE.history = [];
      safeStorageSet('tb_history', '[]');
      if (window.CloudSync) window.CloudSync.saveUserPrefs({ history: [] });
      renderRecentHistory();
      showToast(STATE.lang === 'en' ? 'Reading history cleared' : 'చదివిన చరిత్ర క్లియర్ చేయబడింది');
    }

    function renderRecentHistory() {
      const sec = document.getElementById('recent-history-section');
      const chips = document.getElementById('recent-history-chips');
      if (!STATE.history.length) {
        sec.classList.add('hidden');
        return;
      }
      sec.classList.remove('hidden');
      chips.innerHTML = STATE.history.map((h) => {
        const meta = BOOKS_66.find((b) => b.id === h.bookId);
        const label = STATE.lang === 'en' && meta ? meta.en : h.te;
        return `
          <button onclick="chooseChapterFromPicker(${h.bookId}, ${h.ch})" class="shrink-0 px-3.5 py-2 rounded-xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 text-sm font-semibold hover:border-gold-500">
            ${escapeHtml(label)} ${h.ch}
          </button>
        `;
      }).join('');
    }

    function updateContinueReadingCard() {
      const book = BOOKS_66.find((b) => b.id === STATE.bookId) || BOOKS_66[42];
      const isEn = STATE.lang === 'en';
      const resumeV = getLastReadVerse(STATE.bookId, STATE.chapter);
      const verseSuffix = resumeV
        ? (isEn ? ` • Verse ${resumeV}` : ` • వచనం ${resumeV}`)
        : '';
      document.getElementById('continue-reading-title').textContent = isEn
        ? `${book.en} - Chapter ${STATE.chapter}${verseSuffix}`
        : `${book.te} - అధ్యాయము ${STATE.chapter}${verseSuffix}`;
      const streakEl = document.getElementById('home-streak-pill');
      if (streakEl) {
        const streak = typeof getReadingStreak === 'function' ? getReadingStreak() : 0;
        let readCount = 0;
        if (STATE.readChapters && typeof STATE.readChapters === 'object') {
          Object.values(STATE.readChapters).forEach((arr) => {
            if (Array.isArray(arr)) readCount += arr.length;
          });
        }
        const parts = [];
        if (streak > 0) parts.push(isEn ? `🔥 ${streak}d streak` : `🔥 ${streak} రోజుల వరుస`);
        if (readCount > 0) parts.push(isEn ? `📖 ${readCount}/1,189 Chapters` : `📖 ${readCount}/1,189 అధ్యాయాలు`);
        if (parts.length) {
          streakEl.textContent = parts.join(' • ');
          streakEl.classList.remove('hidden');
        } else {
          streakEl.classList.add('hidden');
        }
      }
      if (typeof updateSavedProgressStrip === 'function') updateSavedProgressStrip();
    }

    let isDailyVerseSpeaking = false;
    function setDailyListenUI(speaking) {
      isDailyVerseSpeaking = speaking;
      const isEn = STATE.lang === 'en';
      const icon = document.getElementById('daily-listen-icon');
      const lbl = document.getElementById('daily-listen-label');
      if (icon) icon.textContent = speaking ? '⏹' : '🔊';
      if (lbl) lbl.textContent = speaking ? (isEn ? 'Stop' : 'ఆపండి') : (isEn ? 'Listen' : 'వినండి');
    }

    function listenDailyVerse() {
      if (!('speechSynthesis' in window)) {
        showToast(STATE.lang === 'en' ? 'Audio is not supported in this browser.' : 'ఈ బ్రౌజర్‌లో ఆడియో సదుపాయం లేదు');
        return;
      }
      if (isDailyVerseSpeaking) {
        window.speechSynthesis.cancel();
        setDailyListenUI(false);
        return;
      }
      stopChapterAudio(true);
      if (typeof stopPrayerAudio === 'function') stopPrayerAudio(true);
      if (typeof stopTeachingAudio === 'function') stopTeachingAudio(true);

      const d = STATE.dailyVerseObj;
      if (!d) return;
      const isEn = STATE.lang === 'en';
      const spoken = normalizeTeluguForSpeech(isEn ? `${d.en}. ${d.refEn}` : `${d.text}. ${d.ref}`);
      const utter = new SpeechSynthesisUtterance(spoken);
      const bestVoice = getBestSpeechVoice(STATE.lang, false);
      if (bestVoice) {
        utter.voice = bestVoice;
        utter.lang = bestVoice.lang || (isEn ? 'en-US' : 'te-IN');
      } else {
        utter.lang = isEn ? 'en-US' : 'te-IN';
      }
      utter.rate = STATE.audioSpeed || 1.0;
      utter.onend = () => setDailyListenUI(false);
      utter.onerror = () => setDailyListenUI(false);
      setDailyListenUI(true);
      window.speechSynthesis.speak(utter);
    }

    // ==================== TELUGU VERSE STATUS IMAGE CARD GENERATOR (HTML5 CANVAS) ====================
    function shareMorningBundle() {
      const isEn = STATE.lang === 'en';
      const d = STATE.dailyVerseObj;
      const p = (typeof DAILY_PRAYERS_DATA !== 'undefined' && Array.isArray(DAILY_PRAYERS_DATA))
        ? (DAILY_PRAYERS_DATA.find((x) => x.id === STATE.prayerOfTheDayId) || DAILY_PRAYERS_DATA[0])
        : null;
      const versePart = d
        ? (isEn ? `"${d.en}"\n— ${d.refEn}` : `"${d.text}"\n— ${d.ref}`)
        : '';
      const prayerPart = p
        ? (isEn
          ? `🙏 ${p.titleEn}\n${p.prayerEn}`
          : `🙏 ${p.titleTe}\n${p.prayerTe}`)
        : '';
      const header = isEn ? '🌅 Good Morning • Daily Verse & Prayer' : '🌅 శుభోదయం • నేటి వాక్యము & ప్రార్థన';
      const footer = isEn ? '✝ Holy Bible App' : '✝ పరిశుద్ధ బైబిల్ యాప్';
      const text = [header, versePart, prayerPart, footer].filter(Boolean).join('\n\n');
      openShareChoiceModal({
        header,
        text,
        imgText: d ? (isEn ? d.en : d.text) : prayerPart,
        ref: d ? (isEn ? d.refEn : d.ref) : (p ? (isEn ? p.titleEn : p.titleTe) : ''),
        theme: d && d.img ? `photo:${d.img}` : 'photo:sunrise',
        fileName: 'morning_blessing.png'
      });
      return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text)
          .then(() => showToast(isEn ? 'Morning blessing copied! 🌅' : 'ఉదయ సందేశం కాపీ చేయబడింది! 🌅'))
          .catch(() => showToast(isEn ? 'Unable to share' : 'షేర్ చేయలేకపోయాము'));
      }
    }

    function copyDailyVerse() {
      const d = STATE.dailyVerseObj;
      const isEn = STATE.lang === 'en';
      copyTextSafely(
        `"${isEn ? d.en : d.text}"\n\n— ${isEn ? d.refEn : d.ref} (${isEn ? 'Holy Bible' : 'తెలుగు పరిశుద్ధ బైబిల్'})`,
        isEn ? 'Verse copied 📋' : 'నేటి వాక్యము కాపీ చేయబడింది 📋'
      );
    }

    function shareDailyVerseText() {
      const d = STATE.dailyVerseObj;
      const dateStr = document.getElementById('daily-date-badge')?.textContent || '';
      const caption = `✨ నేటి వాక్యము (${dateStr})\n\n"${d.text}"\n\n"${d.en}"\n\n— ${d.ref} (${d.refEn})`;
      openShareChoiceModal({
        header: '✨ నేటి వాక్యము • Verse of the Day',
        date: dateStr,
        text: caption,
        caption,
        textTe: d.text,
        textEn: d.en,
        refTe: d.ref,
        refEn: d.refEn,
        ref: d.ref,
        theme: `photo:${d.img || 'sunrise'}`,
        fileName: 'daily_bible_verse.png'
      });
    }

    const STATUS_PHOTO_OPTIONS = [
      { key: 'sunrise', label: 'Sunrise' },
      { key: 'cross', label: 'Cross' },
      { key: 'shepherd', label: 'Shepherd' },
      { key: 'creation', label: 'Creation' },
      { key: 'noah', label: 'Noah' },
      { key: 'exodus', label: 'Exodus' },
      { key: 'kingdom', label: 'Temple' },
      { key: 'nativity', label: 'Nativity' },
      { key: 'sermon', label: 'Mount' },
      { key: 'galilee', label: 'Galilee' },
      { key: 'flock', label: 'Flock' },
      { key: 'pentecost', label: 'Spirit' },
      { key: 'revelation', label: 'Heaven' }
    ];

    function renderStatusPhotoPicker() {
      const el = document.getElementById('status-photo-picker');
      if (!el) return;
      el.innerHTML = STATUS_PHOTO_OPTIONS.map((p) => `
        <button onclick="renderStatusCanvas('photo:${p.key}')" class="shrink-0 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-navy-800 hover:border-gold-500 border border-slate-300 dark:border-slate-700 text-[11px] font-bold">
          <img src="./images/${p.key}.jpg" alt="" style="width: 18px; height: 18px; min-width: 18px;" class="rounded-full object-cover shrink-0" />
          <span>${p.label}</span>
        </button>
      `).join('');
    }

    function openDailyStatusCard() {
      const d = STATE.dailyVerseObj;
      const dateStr = document.getElementById('daily-date-badge')?.textContent || '';
      STATE.statusCardPayload = {
        header: '✨ నేటి వాక్యము • Verse of the Day',
        date: dateStr,
        textTe: d.text,
        textEn: d.en,
        refTe: d.ref,
        refEn: d.refEn,
        text: STATE.lang === 'en' ? d.en : d.text,
        ref: STATE.lang === 'en' ? d.refEn : d.ref
      };
      renderStatusPhotoPicker();
      openModal('modal-status-card');
      renderStatusCanvas(`photo:${d.img || 'sunrise'}`);
    }

    async function openSelectedStatusCard() {
      const selected = getSelectedVerseObjects();
      if (!selected.length) return;
      const first = selected[0];
      const range = formatVerseRange(selected);
      const bookMeta = BOOKS_66.find((b) => b.id === first.bookId);
      const verseNums = selected.map((v) => v.verse);

      let textTe = '';
      let textEn = '';
      if (STATE.lang === 'en') {
        textEn = selected.map((v) => `${v.verse}. ${v.text}`).join(' ');
        try {
          const teData = await fetchBookData(first.bookId, 'te');
          const chObj = teData && teData.chapters.find((c) => parseInt(c.chapter, 10) === first.chapter);
          if (chObj) {
            textTe = chObj.verses.filter((vo) => verseNums.includes(parseInt(vo.verse, 10))).map((vo) => `${vo.verse}. ${vo.text}`).join(' ');
          }
        } catch (e) {}
      } else {
        textTe = selected.map((v) => `${v.verse}. ${v.text}`).join(' ');
        try {
          const enData = await fetchBookData(first.bookId, 'en');
          const chObj = enData && enData.chapters.find((c) => parseInt(c.chapter, 10) === first.chapter);
          if (chObj) {
            textEn = chObj.verses.filter((vo) => verseNums.includes(parseInt(vo.verse, 10))).map((vo) => `${vo.verse}. ${vo.text}`).join(' ');
          }
        } catch (e) {}
      }

      const refTe = `${bookMeta ? bookMeta.te : first.bookTe} ${first.chapter}:${range}`;
      const refEn = `${bookMeta ? bookMeta.en : first.bookEn} ${first.chapter}:${range}`;
      STATE.statusCardPayload = {
        header: '',
        date: '',
        textTe: textTe || textEn,
        textEn: textEn || '',
        refTe,
        refEn,
        text: textTe || textEn,
        ref: `${refTe} • ${refEn}`
      };
      clearVerseSelection();
      renderStatusPhotoPicker();
      openModal('modal-status-card');
      renderStatusCanvas('navy');
    }

    function wrapCanvasLines(ctx, text, maxWidth) {
      const lines = [];
      let currentLine = '';
      String(text || '').split(' ').forEach((word) => {
        const testLine = currentLine ? `${currentLine} ${word}` : word;
        if (ctx.measureText(testLine).width > maxWidth && currentLine) {
          lines.push(currentLine);
          currentLine = word;
        } else {
          currentLine = testLine;
        }
      });
      if (currentLine) lines.push(currentLine);
      return lines;
    }

    const STATUS_OCCASIONS = {
      morning: {
        theme: 'gold',
        header: '🌅 శుభోదయం • Morning Blessing',
        textTe: 'యెహోవా కృప ప్రతి ఉదయమున నూతనముగా పుట్టుచున్నది; ఆయన వాత్సల్యము ఎడతెగక నిలుచును.',
        textEn: 'The steadfast love of the LORD never ceases; His mercies are new every morning.',
        refTe: 'విలాపవాక్యములు 3:22-23',
        refEn: 'Lamentations 3:22-23'
      },
      birthday: {
        theme: 'navy',
        header: '🎂 పుట్టినరోజు ఆశీర్వాదం • Birthday Blessing',
        textTe: 'యెహోవా నిన్ను ఆశీర్వదించి నిన్ను కాపాడునుగాక; యెహోవా తన సన్నిధిని నీ మీద ప్రకాశింపజేసి నీకు సమాధానము అనుగ్రహించునుగాక.',
        textEn: 'The LORD bless you and keep you; the LORD make His face shine upon you and give you peace.',
        refTe: 'సంఖ్యాకాండము 6:24-26',
        refEn: 'Numbers 6:24-26'
      },
      exams: {
        theme: 'night',
        header: '🎓 పరీక్షల విజయం • Strength & Wisdom',
        textTe: 'మీలో ఎవనికైనను జ్ఞానము కొదువగా ఉన్నయెడల అతడు దేవుని అడుగవలెను; ఆయన ధారాళముగా దయచేయును.',
        textEn: 'If any of you lacks wisdom, let him ask God, who gives generously to all.',
        refTe: 'యాకోబు 1:5',
        refEn: 'James 1:5'
      },
      comfort: {
        theme: 'emerald',
        header: '🕊️ ఓదార్పు & శాంతి • Peace & Comfort',
        textTe: 'ప్రయాసపడి భారము మోసికొనుచున్న సమస్త జనులారా, నా యొద్దకు రండి; నేను మీకు విశ్రాంతి కలుగజేతును.',
        textEn: 'Come to me, all who labor and are heavy laden, and I will give you rest.',
        refTe: 'మత్తయి 11:28',
        refEn: 'Matthew 11:28'
      }
    };

    function applyStatusOccasion(key) {
      const occ = STATUS_OCCASIONS[key];
      if (!occ) return;
      const isEn = STATE.lang === 'en';
      STATE.statusCardPayload = {
        header: occ.header,
        date: new Date().toLocaleDateString(isEn ? 'en-IN' : 'te-IN', { day: 'numeric', month: 'long', year: 'numeric' }),
        textTe: occ.textTe,
        textEn: occ.textEn,
        refTe: occ.refTe,
        refEn: occ.refEn,
        text: isEn ? occ.textEn : occ.textTe,
        ref: isEn ? occ.refEn : occ.refTe
      };
      renderStatusCanvas(occ.theme);
    }

    async function renderStatusCanvas(themeName) {
      if (document.fonts && document.fonts.ready) {
        try { await document.fonts.ready; } catch (e) {}
      }
      const canvas = document.getElementById('verse-canvas');
      const ctx = canvas.getContext('2d');
      const W = 1080;
      const H = 1920; // 9:16 WhatsApp Status Resolution
      canvas.width = W;
      canvas.height = H;

      const themes = {
        navy: { c1: '#081220', c2: '#1B3B6B', accent: '#D4AF37' },
        gold: { c1: '#2B1810', c2: '#5E3820', accent: '#F4C95D' },
        emerald: { c1: '#082624', c2: '#134E4A', accent: '#E5C158' },
        night: { c1: '#090D16', c2: '#312E81', accent: '#FDE68A' },
        olive: { c1: '#1A2E05', c2: '#3F6212', accent: '#FEF08A' },
        crimson: { c1: '#450A0A', c2: '#991B1B', accent: '#FCD34D' },
        cloudinary_sunrise: { c1: '#0C2442', c2: '#1E3A5F', accent: '#FACC15' }
      };
      const t = themes[themeName] || themes.navy;

      // Background Gradient
      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, t.c1);
      grad.addColorStop(1, t.c2);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Helper to draw borders, bilingual scripture text, header/date, and references
      const drawForegroundCard = () => {
        ctx.strokeStyle = t.accent;
        ctx.lineWidth = 6;
        ctx.strokeRect(60, 60, W - 120, H - 120);
        ctx.lineWidth = 2;
        ctx.strokeRect(82, 82, W - 164, H - 164);

        // Header Branding
        ctx.fillStyle = t.accent;
        ctx.font = 'bold 42px "Noto Serif Telugu", serif';
        ctx.textAlign = 'center';
        ctx.fillText('✝  తెలుగు పరిశుద్ధ బైబిల్  ✝', W / 2, 185);

        const p = STATE.statusCardPayload || {};
        let topBound = 260;
        if (p.header) {
          ctx.fillStyle = t.accent;
          ctx.font = 'bold 34px "Noto Sans Telugu", sans-serif';
          ctx.fillText(p.header, W / 2, 265);
          topBound = 325;
        }
        if (p.date) {
          ctx.fillStyle = 'rgba(255,255,255,0.82)';
          ctx.font = '600 28px "Noto Sans Telugu", sans-serif';
          ctx.fillText(p.date, W / 2, topBound);
          topBound += 60;
        }

        const textTe = p.textTe || p.text || '';
        const textEn = p.textEn || '';
        const hasBoth = !!(textTe && textEn && textTe !== textEn);
        const maxWidth = W - 210;
        const bottomBound = H - 310;
        const maxTextHeight = bottomBound - topBound;

        let fontSize = (textTe.length + textEn.length) > 300 ? 38 : 48;
        let teLines = [];
        let enLines = [];
        let teLH = fontSize * 1.55;
        let enLH = fontSize * 1.42;
        const gapBetween = hasBoth ? 54 : 0;

        while (fontSize >= 24) {
          ctx.font = `600 ${fontSize}px "Noto Serif Telugu", serif`;
          teLines = wrapCanvasLines(ctx, textTe, maxWidth);
          teLH = fontSize * 1.55;

          const enSize = Math.max(22, Math.round(fontSize * 0.86));
          ctx.font = `500 ${enSize}px Georgia, serif`;
          enLines = hasBoth ? wrapCanvasLines(ctx, textEn, maxWidth) : [];
          enLH = enSize * 1.45;

          const totalH = (teLines.length * teLH) + gapBetween + (enLines.length * enLH);
          if (totalH <= maxTextHeight) break;
          fontSize -= 3;
        }

        const totalHeight = (teLines.length * teLH) + gapBetween + (enLines.length * enLH);
        let y = topBound + Math.max(0, (maxTextHeight - totalHeight) / 2) + fontSize;

        ctx.fillStyle = '#FFFFFF';
        ctx.font = `600 ${fontSize}px "Noto Serif Telugu", serif`;
        teLines.forEach((line) => {
          ctx.fillText(line, W / 2, y);
          y += teLH;
        });

        if (hasBoth && enLines.length) {
          y += 12;
          ctx.strokeStyle = 'rgba(212, 175, 55, 0.55)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(W / 2 - 140, y);
          ctx.lineTo(W / 2 + 140, y);
          ctx.stroke();
          y += 42;

          const enSize = Math.max(22, Math.round(fontSize * 0.86));
          ctx.fillStyle = 'rgba(255,255,255,0.92)';
          ctx.font = `500 ${enSize}px Georgia, serif`;
          enLines.forEach((line) => {
            ctx.fillText(line, W / 2, y);
            y += enLH;
          });
        }

        // Scripture Reference Footer
        ctx.fillStyle = t.accent;
        ctx.font = 'bold 44px "Noto Sans Telugu", sans-serif';
        const refLine = p.refTe && p.refEn ? `${p.refTe} • ${p.refEn}` : (p.ref || '');
        ctx.fillText(refLine, W / 2, H - 220);

        ctx.fillStyle = 'rgba(255,255,255,0.65)';
        ctx.font = '30px "Noto Sans Telugu", sans-serif';
        ctx.fillText('తెలుగు పరిశుద్ధ బైబిల్ • Telugu Holy Bible', W / 2, H - 150);

        ctx.fillStyle = '#FACC15';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('etholybible.vercel.app', W / 2, H - 102);
      };

      if (themeName && themeName.startsWith('photo:')) {
        const photoKey = themeName.slice(6);
        await new Promise((resolve) => {
          const bgImg = new Image();
          bgImg.onload = () => {
            ctx.drawImage(bgImg, 0, 0, W, H);
            ctx.fillStyle = 'rgba(8, 18, 32, 0.62)';
            ctx.fillRect(0, 0, W, H);
            drawForegroundCard();
            resolve();
          };
          bgImg.onerror = () => {
            drawForegroundCard();
            resolve();
          };
          bgImg.src = `./images/${photoKey}.jpg`;
        });
      } else {
        drawForegroundCard();
      }
    }

    function downloadStatusCard() {
      const canvas = document.getElementById('verse-canvas');
      const dataUrl = canvas.toDataURL('image/png');
      const fileName = `Telugu_Bible_Verse_${Date.now()}.png`;
      const link = document.createElement('a');
      link.download = fileName;
      link.href = dataUrl;
      link.click();
      showToast(STATE.lang === 'en' ? 'Status image downloaded 🖼️' : 'Status Image డౌన్‌లోడ్ పూర్తయింది 🖼️');
    }

    function shareStatusCardImage() {
      const canvas = document.getElementById('verse-canvas');
      const p = STATE.statusCardPayload || {};
      const caption = `${p.textTe || p.text || ''}${p.textEn ? '\n\n' + p.textEn : ''}\n— ${p.refTe || p.ref || ''}`;
      canvas.toBlob(async (blob) => {
        if (!blob) {
          showToast(STATE.lang === 'en' ? 'Could not generate image. Please try again.' : 'చిత్రం తయారు చేయడంలో సమస్య ఏర్పడింది');
          return;
        }
        const file = new File([blob], 'telugu_bible_verse.png', { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          try {
            await navigator.share({
              files: [file],
              title: 'తెలుగు పరిశుద్ధ బైబిల్',
              text: caption
            });
            return;
          } catch (e) {
            if (e && e.name === 'AbortError') return;
          }
        }
        downloadStatusCard();
        showToast(STATE.lang === 'en' ? 'Image saved — share it on WhatsApp Status' : 'చిత్రం సేవ్ చేయబడింది — WhatsApp Status లో షేర్ చేయండి');
      });
    }

    // ==================== SETTINGS & UI HELPERS ====================
    function changeFontSize(delta) {
      setFontSize(STATE.fontSize + delta);
    }

    function setFontSize(val, notify = true) {
      STATE.fontSize = Math.max(14, Math.min(36, parseInt(val, 10)));
      safeStorageSet('tb_font_size', STATE.fontSize);
      document.getElementById('font-size-slider').value = STATE.fontSize;
      document.getElementById('font-size-display').textContent = `${STATE.fontSize}px`;
      document.getElementById('font-preview-text').style.fontSize = `${STATE.fontSize}px`;
      if (STATE.currentVerses.length > 0) renderVersesList();
      if (notify) showToast(`${STATE.lang === 'en' ? 'Font Size' : 'అక్షర పరిమాణం'}: ${STATE.fontSize}px`);
    }

    // Two-finger pinch gesture on Bible verses to resize font on mobile touch screens
    (function initPinchFontResize() {
      const versesEl = document.getElementById('verses-list');
      if (!versesEl) return;
      let startDist = 0;
      let startFont = 20;
      let pinching = false;

      const getDist = (t1, t2) => Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY);

      versesEl.addEventListener('touchstart', (e) => {
        if (e.touches.length === 2) {
          pinching = true;
          startDist = getDist(e.touches[0], e.touches[1]);
          startFont = STATE.fontSize;
        }
      }, { passive: true });

      versesEl.addEventListener('touchmove', (e) => {
        if (!pinching || e.touches.length !== 2 || !startDist) return;
        e.preventDefault();
        const scale = getDist(e.touches[0], e.touches[1]) / startDist;
        const nextSize = Math.max(14, Math.min(36, Math.round(startFont * scale)));
        if (nextSize !== STATE.fontSize) {
          STATE.fontSize = nextSize;
          versesEl.querySelectorAll('.telugu-scripture').forEach((el) => {
            el.style.fontSize = `${nextSize}px`;
          });
          document.getElementById('font-size-display').textContent = `${nextSize}px`;
          document.getElementById('font-size-slider').value = nextSize;
          document.getElementById('font-preview-text').style.fontSize = `${nextSize}px`;
        }
      }, { passive: false });

      versesEl.addEventListener('touchend', (e) => {
        if (pinching && e.touches.length < 2) {
          pinching = false;
          safeStorageSet('tb_font_size', STATE.fontSize);
          showToast(`${STATE.lang === 'en' ? 'Font Size' : 'అక్షర పరిమాణం'}: ${STATE.fontSize}px`);
        }
      }, { passive: true });
    })();

    function toggleDarkMode(forceVal = null) {
      STATE.darkMode = forceVal !== null ? forceVal : !STATE.darkMode;
      safeStorageSet('tb_dark', STATE.darkMode);
      document.documentElement.classList.toggle('dark', STATE.darkMode);
      document.getElementById('theme-btn').textContent = STATE.darkMode ? '☀️' : '🌙';
    }

    function toggleEnglishLabels(enabled) {
      STATE.lang = enabled ? 'en' : 'te';
      STATE.englishLabels = enabled;
      STATE.readerVersion = enabled ? 'kjv' : (STATE.irvMode ? 'irv' : 'bsi');
      safeStorageSet('tb_reader_version', STATE.readerVersion);
      safeStorageSet('tb_lang', STATE.lang);
      safeStorageSet('tb_english', enabled);
      applyEnglishLabelVisibility();
      // Instant render from built-in pool, then upgrade to full 365-day pool
      initDailyVerse();
      renderDailyReminderUI();
      if (typeof renderBibleQuizBestBadge === 'function') renderBibleQuizBestBadge();
      STATE.prayerLang = STATE.lang === 'en' ? 'en' : 'te';
      initDailyPrayersModule();
      if (typeof initTeachingsModule === 'function') initTeachingsModule();
      if (typeof updateIrvButtonUI === 'function') updateIrvButtonUI();
      if (typeof populateQuizBookSelect === 'function') populateQuizBookSelect();
      if (typeof populateSettingsAudioSelects === 'function') populateSettingsAudioSelects();
      if (typeof updateOfflineAudioStatus === 'function') updateOfflineAudioStatus();
      if (typeof renderQuizHubBestBadge === 'function') renderQuizHubBestBadge();
      const quizRunnerEl = document.getElementById('quiz-runner-screen');
      if (quizRunnerEl && !quizRunnerEl.classList.contains('hidden') && typeof QUIZ_HUB_STATE !== 'undefined') {
        const isEnNow = STATE.lang === 'en';
        if (QUIZ_HUB_STATE.mode === 'curated' && Array.isArray(QUIZ_HUB_STATE.questions)) {
          QUIZ_HUB_STATE.questions.forEach((item) => {
            const raw = (item && item.rawIdx != null) ? BIBLE_QUIZ_QUESTIONS[item.rawIdx] : null;
            if (!raw) return;
            item.prompt = isEnNow ? raw.qEn : raw.qTe;
            item.opts = isEnNow ? raw.optsEn : raw.optsTe;
            item.ref = isEnNow ? raw.refEn : raw.refTe;
          });
          QUIZ_HUB_STATE.modeLabel = isEnNow ? '🔀 Trivia Mix' : '🔀 ట్రివియా మిక్స్';
          const modeEl = document.getElementById('quiz-runner-mode');
          if (modeEl) modeEl.textContent = QUIZ_HUB_STATE.modeLabel;
          renderHubQuizQuestion();
        } else if (QUIZ_HUB_STATE.mode === 'chapter') {
          startSelectedChapterQuiz();
        } else if (QUIZ_HUB_STATE.mode === 'jumbled') {
          startJumbledScriptureQuiz();
        }
      }
      if (typeof renderPersonalPrayers === 'function') renderPersonalPrayers();
      const prayerDetailEl = document.getElementById('prayer-screen-detail');
      const prayerTopicsEl = document.getElementById('prayer-screen-topics');
      if (prayerDetailEl && !prayerDetailEl.classList.contains('hidden') && STATE.activePrayerId) {
        openPrayerDetail(STATE.activePrayerId, true);
      } else if (prayerTopicsEl && !prayerTopicsEl.classList.contains('hidden')) {
        if (STATE.previousPrayerScreen === 'favorites') {
          setPrayerSubView('favorites', true);
        } else if (STATE.activePrayerCategory) {
          openPrayerCategory(STATE.activePrayerCategory, true);
        }
      }
      scheduleDailyReminderCheck();
      load365DailyVerses();
      updateContinueReadingCard();
      renderRecentHistory();
      renderBookmarksList(STATE.activeBookmarkFilter);
      updateOfflineBooksStatus();
      if (window.CloudSync) {
        window.CloudSync.updateAuthUI(window.CloudSync.user);
      }
      if (STATE.currentVerses.length > 0) loadChapter(STATE.bookId, STATE.chapter);
      showToast(enabled ? 'Switched to English Bible (KJV)' : 'తెలుగు బైబిల్ (Telugu Bible)');
    }

    function toggleRedLetter(enabled) {
      STATE.redLetterMode = enabled;
      safeStorageSet('tb_red_letter', enabled);
      if (STATE.currentVerses.length > 0) renderVersesList();
      showToast(STATE.lang === 'en'
        ? (enabled ? 'Red Letter mode enabled' : 'Red Letter mode disabled')
        : (enabled ? 'యేసు క్రీస్తు మాటలు (Red Letter) ఆన్ చేయబడింది' : 'Red Letter మోడ్ ఆఫ్ చేయబడింది'));
    }

    function getDailyReminderConfig() {
      return safeJsonParse(localStorage.getItem('tb_daily_reminder'), { enabled: false, time: '07:00', lastNotified: '' });
    }

    function renderDailyReminderUI() {
      const cfg = getDailyReminderConfig();
      const btn = document.getElementById('btn-daily-reminder');
      const timeInput = document.getElementById('daily-reminder-time');
      if (timeInput) timeInput.value = cfg.time || '07:00';
      if (btn) {
        btn.textContent = cfg.enabled ? 'ON' : 'OFF';
        btn.className = 'px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 transition';
        if (cfg.enabled) {
          btn.style.backgroundColor = '#059669';
          btn.style.color = '#ffffff';
        } else {
          btn.style.backgroundColor = '';
          btn.style.color = '';
          btn.classList.add('bg-slate-200', 'dark:bg-navy-800', 'text-navy-900', 'dark:text-white');
        }
      }
    }

    async function toggleDailyReminder() {
      const cfg = getDailyReminderConfig();
      if (!cfg.enabled && 'Notification' in window && Notification.permission === 'default') {
        try { await Notification.requestPermission(); } catch (e) {}
      }
      if (!cfg.enabled && 'Notification' in window && Notification.permission === 'denied') {
        showToast(STATE.lang === 'en' ? 'Please allow notifications in browser settings' : 'దయచేసి బ్రౌజర్ సెట్టింగ్‌లలో నోటిఫికేషన్‌లను అనుమతించండి');
        return;
      }
      cfg.enabled = !cfg.enabled;
      safeStorageSet('tb_daily_reminder', JSON.stringify(cfg));
      renderDailyReminderUI();
      showToast(cfg.enabled
        ? (STATE.lang === 'en' ? `Daily reminder set for ${cfg.time}` : `ప్రతిరోజూ ${cfg.time} కు రిమైండర్ సెట్ చేయబడింది 🔔`)
        : (STATE.lang === 'en' ? 'Daily reminder turned off' : 'డైలీ రిమైండర్ ఆఫ్ చేయబడింది'));
      if (cfg.enabled) {
        scheduleDailyReminderCheck(true);
        if (window.CloudSync && typeof window.CloudSync.syncPushSubscription === 'function') {
          const pushRes = await window.CloudSync.syncPushSubscription({ enabled: true, time: cfg.time, lang: STATE.lang });
          if (pushRes && !pushRes.ok && pushRes.reason === 'missing_vapid') {
            showToast(STATE.lang === 'en'
              ? 'In-app reminder active. Background push awaits server key setup.'
              : 'యాప్‌లో రిమైండర్ ఆన్ అయింది. యాప్ మూసి ఉన్నప్పుడు వచ్చే నోటిఫికేషన్ సెటప్ ఇంకా పెండింగ్‌లో ఉంది.');
          }
        }
      } else if (window.CloudSync && typeof window.CloudSync.unsubscribePush === 'function') {
        window.CloudSync.unsubscribePush();
      }
    }

    function setDailyReminderTime(val) {
      const cfg = getDailyReminderConfig();
      cfg.time = val || '07:00';
      const [hh, mm] = cfg.time.split(':').map((n) => parseInt(n, 10) || 0);
      const now = new Date();
      if ((hh * 60 + mm) > (now.getHours() * 60 + now.getMinutes())) {
        cfg.lastNotified = '';
      }
      safeStorageSet('tb_daily_reminder', JSON.stringify(cfg));
      renderDailyReminderUI();
      if (cfg.enabled) {
        showToast(STATE.lang === 'en' ? `Reminder time updated to ${cfg.time}` : `రిమైండర్ సమయం ${cfg.time} కు మార్చబడింది`);
        if (window.CloudSync && typeof window.CloudSync.syncPushSubscription === 'function') {
          window.CloudSync.syncPushSubscription({ enabled: true, time: cfg.time, lang: STATE.lang });
        }
      }
    }

    let dailyReminderTimerId = null;
    let dailyReminderVisibilityWired = false;

    async function sendDailyVerseNotification(isTest = false) {
      if (!('Notification' in window)) {
        if (isTest) showToast(STATE.lang === 'en' ? 'Notifications are not supported on this browser' : 'ఈ బ్రౌజర్‌లో నోటిఫికేషన్‌లు సపోర్ట్ చేయవు');
        return false;
      }
      if (Notification.permission === 'default' && isTest) {
        try { await Notification.requestPermission(); } catch (e) {}
      }
      if (Notification.permission !== 'granted') {
        if (isTest) showToast(STATE.lang === 'en' ? 'Please allow notifications in browser settings' : 'దయచేసి బ్రౌజర్ సెట్టింగ్‌లలో నోటిఫికేషన్‌లను అనుమతించండి');
        return false;
      }
      const d = STATE.dailyVerseObj || {};
      const title = STATE.lang === 'en' ? '✨ Verse of the Day' : '✨ నేటి వాక్యము';
      const body = STATE.lang === 'en'
        ? `${d.en || 'God is with you today.'} — ${d.refEn || ''}`
        : `${d.text || 'దేవుడు ఈ రోజు మీతో ఉన్నాడు.'} — ${d.ref || ''}`;
      const options = {
        body,
        icon: './icon-192.png',
        badge: './icon-192.png',
        tag: isTest ? 'telugu-bible-test-verse' : 'telugu-bible-daily-verse'
      };
      try {
        if ('serviceWorker' in navigator) {
          const reg = await navigator.serviceWorker.getRegistration();
          if (reg && typeof reg.showNotification === 'function') {
            await reg.showNotification(title, options);
            return true;
          }
        }
      } catch (e) {}
      try {
        new Notification(title, options);
        return true;
      } catch (e) {
        if (isTest) showToast(STATE.lang === 'en' ? 'Could not show notification on this device' : 'ఈ పరికరంలో నోటిఫికేషన్ చూపలేకపోయాము');
        return false;
      }
    }

    async function testDailyReminderNotification() {
      const ok = await sendDailyVerseNotification(true);
      if (ok) {
        showToast(STATE.lang === 'en' ? 'Test notification sent! 🔔' : 'టెస్ట్ నోటిఫికేషన్ పంపబడింది! 🔔');
      }
    }

    function scheduleDailyReminderCheck(runNow = false) {
      const check = () => {
        const cfg = getDailyReminderConfig();
        if (!cfg.enabled || !('Notification' in window) || Notification.permission !== 'granted') return;
        const now = new Date();
        const today = getTodayIsoDate();
        if (cfg.lastNotified === today) return;
        const [hh, mm] = (cfg.time || '07:00').split(':').map((n) => parseInt(n, 10) || 0);
        const targetMins = hh * 60 + mm;
        const nowMins = now.getHours() * 60 + now.getMinutes();
        // Only fire within a 15-minute window so opening the app hours later doesn't show a stale morning alert
        if (nowMins >= targetMins && nowMins <= targetMins + 15) {
          cfg.lastNotified = today;
          safeStorageSet('tb_daily_reminder', JSON.stringify(cfg));
          sendDailyVerseNotification(false);
        }
      };
      if (runNow) {
        check();
        return;
      }
      if (dailyReminderTimerId) clearInterval(dailyReminderTimerId);
      setTimeout(check, 2500);
      dailyReminderTimerId = setInterval(check, 30000);
      if (!dailyReminderVisibilityWired) {
        dailyReminderVisibilityWired = true;
        document.addEventListener('visibilitychange', () => {
          if (!document.hidden) check();
        });
      }
    }

    async function forceRefreshAppCache() {
      const isEn = STATE.lang === 'en';
      if (!navigator.onLine) {
        showToast(isEn ? 'You are offline — keeping cached app safe.' : 'మీరు ఆఫ్‌లైన్‌లో ఉన్నారు — క్యాష్ సురక్షితంగా ఉంచబడింది.');
        return;
      }
      try {
        const probe = await fetch('./sw.js', { cache: 'no-store' });
        if (!probe || !probe.ok) {
          showToast(isEn ? 'Could not reach server — keeping current version.' : 'సర్వర్ అందుబాటులో లేదు — ప్రస్తుత వెర్షన్ ఉంచబడింది.');
          return;
        }
        if ('serviceWorker' in navigator) {
          const regs = await navigator.serviceWorker.getRegistrations();
          await Promise.all(regs.map((r) => r.update()));
        }
        if ('caches' in window) {
          const keys = await caches.keys();
          await Promise.all(keys.map((k) => caches.delete(k)));
        }
        location.reload();
      } catch (e) {
        showToast(isEn ? 'Network error — keeping cached app safe.' : 'నెట్‌వర్క్ లోపం — క్యాష్ సురక్షితంగా ఉంచబడింది.');
      }
    }

    // ==================== DAILY PRAYER TOPICS MODULE (5 CATEGORIES • 25 PRAYERS) ====================
    const PRAYER_CATEGORIES = [
      {
        id: 'daily-prayers',
        icon: '🌅',
        titleEn: 'Daily Prayers',
        titleTe: 'అనుదిన ప్రార్థనలు',
        descEn: 'Prayers for everyday life, gratitude and daily routines.',
        descTe: 'ప్రతిరోజూ ఉదయము, సాయంత్రము, కృతజ్ఞత మరియు రాత్రి విశ్రాంతి కొరకు ప్రార్థనలు.'
      },
      {
        id: 'family-relationships',
        icon: '❤️',
        titleEn: 'Family & Relationships',
        titleTe: 'కుటుంబము & సంబంధములు',
        descEn: 'Prayers for family members, marriages, children and personal relationships.',
        descTe: 'కుటుంబ సభ్యులు, వివాహ బంధము, పిల్లలు మరియు స్నేహ సంబంధముల ఆశీర్వాదము కొరకు.'
      },
      {
        id: 'health-protection',
        icon: '🙏',
        titleEn: 'Health & Protection',
        titleTe: 'ఆరోగ్యము & కాపుదల',
        descEn: 'Prayers for physical health, emotional well-being, safety and financial needs.',
        descTe: 'శారీరక స్వస్థత, మనశ్శాంతి, దైవ కాపుదల మరియు ఆర్థిక అవసరతల కొరకు.'
      },
      {
        id: 'spiritual-growth',
        icon: '🕊️',
        titleEn: 'Spiritual Growth',
        titleTe: 'ఆత్మీయ ఎదుగుదల',
        descEn: 'Prayers to strengthen faith, seek God\'s wisdom and grow spiritually.',
        descTe: 'విశ్వాసములో బలపడుటకు, దైవ జ్ఞానము మరియు నడిపింపు పొందుటకు ప్రార్థనలు.'
      },
      {
        id: 'society-nation',
        icon: '🌍',
        titleEn: 'Society & Nation',
        titleTe: 'సమాజము & దేశము',
        descEn: 'Prayers for society, communities and people in need.',
        descTe: 'ఉద్యోగము, విద్యార్థులు, పేదలు మరియు మన దేశ క్షేమము కొరకు ప్రార్థనలు.'
      }
    ];

    const DAILY_PRAYERS_DATA = [
      {
        id: 'lords-prayer',
        category: 'daily-prayers',
        icon: '✝️',
        titleEn: 'The Lord’s Prayer',
        titleTe: 'పరలోకపు ప్రార్థన',
        descEn: 'The model prayer Jesus taught His disciples (Matthew 6:9-13).',
        descTe: 'యేసు ప్రభువు తన శిష్యులకు నేర్పిన ఆదర్శ ప్రార్థన (మత్తయి 6:9-13).',
        prayerEn: 'Our Father which art in heaven, Hallowed be thy name. Thy kingdom come. Thy will be done in earth, as it is in heaven. Give us this day our daily bread. And forgive us our debts, as we forgive our debtors. And lead us not into temptation, but deliver us from evil: For thine is the kingdom, and the power, and the glory, for ever. Amen.',
        prayerTe: 'పరలోకమందున్న మా తండ్రీ, నీ నామము పరిశుద్ధపరచబడును గాక; నీ రాజ్యము వచ్చును గాక; నీ చిత్తము పరలోకమందు నెరవేరుచున్నట్లు భూమియందును నెరవేరును గాక. మా అనుదినాహారము నేడు మాకు దయచేయుము. మా ఋణస్థులను మేము క్షమించియున్న ప్రకారము మా ఋణములను క్షమించుము. మమ్మును శోధనలోనికి తేక దుష్టుని నుండి మమ్మును తప్పించుము. రాజ్యమును శక్తియు మహిమయు నిరంతరము నీవై యున్నవి, ఆమేన్.',
        verses: [{ ref: 'మత్తయి 6:9-13', bookId: 40, ch: 6 }, { ref: 'లూకా 11:2-4', bookId: 42, ch: 11 }],
        reflectionEn: 'The Lord’s Prayer teaches us to honor God first, trust Him for our daily needs, forgive others, and rely on His deliverance every day.',
        reflectionTe: 'పరలోకపు ప్రార్థన ముందుగా దేవుని నామమును ఘనపరచుట, అనుదిన అవసరతల కొరకు ఆయనపై ఆధారపడుట, ఇతరులను క్షమించుట మరియు ప్రతిరోజూ ఆయన కాపుదలను కోరుటను మనకు నేర్పుతుంది.'
      },
      {
        id: 'morning-prayer',
        category: 'daily-prayers',
        icon: '🌅',
        titleEn: 'Morning Prayer',
        titleTe: 'ఉదయకాల ప్రార్థన',
        descEn: 'Thank God for a new day and seek His guidance.',
        descTe: 'నూతన దినమును అనుగ్రహించిన దేవునికి కృతజ్ఞతలు తెలుపుతూ ఆయన నడిపింపును కోరుట.',
        prayerEn: 'Loving Heavenly Father, thank You for waking me up to this brand-new morning and filling my lungs with the breath of life. As the sun rises, let Your light shine upon my path and remove every shadow of fear or doubt. Guide my thoughts, words, and actions today so that everything I do brings honor to Your holy name. Grant me wisdom for my decisions, patience with everyone I meet, and strength for every task ahead. Go before me, Lord, and keep me under the shadow of Your wings all day long. In Jesus’ mighty name I pray, Amen.',
        prayerTe: 'ప్రేమగల పరలోకపు తండ్రీ, ఈ నూతన ఉదయకాలమును మాకు అనుగ్రహించి, జీవవాయువుతో మమ్మును లేపినందుకు మీకు హృదయపూర్వక వందనములు. సూర్యోదయపు వెలుగువలె మీ కృపాకిరణములు మా జీవిత మార్గముపై ప్రకాశింపజేసి, ప్రతి భయమును తొలగించండి. ఈ రోజంతా మా ఆలోచనలు, మాటలు మరియు క్రియలు మీ నామమునకు మహిమ తెచ్చునట్లు మమ్మును నడిపించండి. మేము చేయు ప్రతి పనిలో మీ జ్ఞానమును, తోటివారితో వ్యవహరించుటలో ఓర్పును దయచేయండి. ప్రభువా, మీరు మాకు ముందుగా నడిచి, మీ రెక్కల నీడలో మమ్మును భద్రపరచమని యేసు క్రీస్తు నామమున ప్రార్థిస్తున్నాము తండ్రీ, ఆమేన్.',
        verses: [{ ref: 'కీర్తనలు 5:3', bookId: 19, ch: 5 }, { ref: 'విలాపవాక్యములు 3:22-23', bookId: 25, ch: 3 }],
        reflectionEn: 'Beginning your morning in God’s presence aligns your heart with His peace before the busyness of the day starts.',
        reflectionTe: 'దినపు పనులు ప్రారంభించుటకు ముందే దేవుని సన్నిధిలో గడుపుట వలన మన హృదయము ఆయన సమాధానముతో నింపబడును.'
      },
      {
        id: 'evening-prayer',
        category: 'daily-prayers',
        icon: '🌇',
        titleEn: 'Evening Prayer',
        titleTe: 'సాయంకాల ప్రార్థన',
        descEn: 'Thank God for the day\'s blessings.',
        descTe: 'గడిచిన దినమంతటిలో దేవుడు చేసిన మేలులకు కృతజ్ఞతలు చెల్లించు ప్రార్థన.',
        prayerEn: 'Gracious Lord, as this day draws to a close, I pause to thank You for Your faithfulness and unseen protection throughout the hours that have passed. Thank You for the strength You gave me to complete my responsibilities and for every blessing, both big and small. Where I fell short in word or deed today, please forgive me by Your abundant grace. Calm my restless thoughts and refresh my spirit as evening settles in. May my home be filled with Your gentle peace tonight. In Jesus’ name, Amen.',
        prayerTe: 'కృపామయుడవైన ప్రభువా, ఈ దినము ముగుస్తున్న ఈ సాయంకాల వేళ, గడిచిన ప్రతి గడియలో మీరు చూపిన నమ్మకత్వమునకు, కాపుదలకు మీకు వందనములు చెల్లిస్తున్నాము. మా బాధ్యతలు నెరవేర్చుటకు మీరు ఇచ్చిన బలమును బట్టి, చిన్నవి పెద్దవి అయిన ప్రతి దీవెనను బట్టి స్తుతిస్తున్నాము. ఈ దినములో మాటల వలన గాని, క్రియల వలన గాని మేము చేసిన తప్పిదములను మీ మహాకృపతో క్షమించండి. సాయంకాలపు ప్రశాంతతలో మా అలసిన మనస్సును సేదదీర్చి, మా గృహమును మీ దివ్య సమాధానముతో నింపమని యేసు నామమున వేడుకొనుచున్నాము తండ్రీ, ఆమేన్.',
        verses: [{ ref: 'కీర్తనలు 141:2', bookId: 19, ch: 141 }, { ref: 'కీర్తనలు 4:8', bookId: 19, ch: 4 }],
        reflectionEn: 'Looking back at the end of the day with thanksgiving turns ordinary moments into reminders of God’s grace.',
        reflectionTe: 'సాయంకాలమున కృతజ్ఞతతో వెనుదిరిగి చూసినప్పుడు ప్రతి చిన్న సంఘటనలో దేవుని కృప మనకు స్పష్టముగా కనిపించును.'
      },
      {
        id: 'gratitude-prayer',
        category: 'daily-prayers',
        icon: '🙌',
        titleEn: 'Prayer of Gratitude',
        titleTe: 'కృతజ్ఞతా ప్రార్థన',
        descEn: 'Express thankfulness for God\'s blessings.',
        descTe: 'దేవుడు అనుగ్రహించిన సమస్త ఆశీర్వాదముల కొరకు హృదయపూర్వక కృతజ్ఞతా స్తుతి.',
        prayerEn: 'Almighty God, source of every good and perfect gift, my heart overflows with gratitude for Your unfailing love. Thank You for the gift of salvation, for family and friends, for daily bread, and for carrying me through past trials. Teach me to maintain a thankful heart not only in seasons of abundance, but in every circumstance of life. May my life itself be a living song of praise to Your goodness. In Jesus’ name I offer my thanksgiving, Amen.',
        prayerTe: 'సర్వశక్తిమంతుడవైన దేవా, శ్రేష్ఠమైన ప్రతి ఈవికి మూలకారణమైన తండ్రీ, మీ శాశ్వత ప్రేమను తలంచుకొని మా హృదయము కృతజ్ఞతతో పొంగిపొర్లుచున్నది. మీరు ఇచ్చిన రక్షణ భాగ్యము కొరకు, కుటుంబము కొరకు, అనుదిన ఆహారము కొరకు, గడిచిన శ్రమలలో మమ్మును మోసినందుకు మీకు స్తుతులు. సమృద్ధి కలిగినప్పుడే కాక, జీవితపు ప్రతి పరిస్థితిలో మీకు కృతజ్ఞతలు చెల్లించు హృదయమును మాకు అనుగ్రహించండి. మా జీవితమే మీకు స్తుతిగానముగా ఉండునట్లు దీవించమని యేసు నామమున ప్రార్థిస్తున్నాము తండ్రీ, ఆమేన్.',
        verses: [{ ref: '1 థెస్సలొనీకయులకు 5:18', bookId: 52, ch: 5 }, { ref: 'కీర్తనలు 107:1', bookId: 19, ch: 107 }],
        reflectionEn: 'A grateful heart shifts our focus from what we lack to the limitless goodness of the Giver.',
        reflectionTe: 'కృతజ్ఞత కలిగిన హృదయము మన కొరతల వైపు కాక, సమస్తమును అనుగ్రహించు దేవుని మంచితనము వైపు మన దృష్టిని మరల్చును.'
      },
      {
        id: 'night-prayer',
        category: 'daily-prayers',
        icon: '🌙',
        titleEn: 'Night Prayer',
        titleTe: 'రాత్రి నిద్రకు ముందు ప్రార్థన',
        descEn: 'End the day with gratitude and trust in God.',
        descTe: 'రోజువారీ చింతలన్నిటినీ దేవుని చేతులకు అప్పగించి ప్రశాంత నిద్ర కొరకు ప్రార్థన.',
        prayerEn: 'Faithful Shepherd, as night falls and the world grows quiet, I place myself and my loved ones into Your loving hands. Watch over our home while we sleep and protect us from all harm and fear. Quiet every anxious thought within me and grant me peaceful, restorative rest. You neither slumber nor sleep, O Lord, so I can lay my head down in complete trust. Wake us tomorrow refreshed to serve You anew. In Jesus’ name, Amen.',
        prayerTe: 'నమ్మకమైన మా కాపరీ, చీకటి కమ్ముకొని లోకమంతా నిశ్శబ్దమవుతున్న ఈ రాత్రి వేళ, మమ్మును మా ప్రియులను మీ ప్రేమగల చేతులకు అప్పగిస్తున్నాము. మేము నిద్రించుచుండగా మా ఇంటి చుట్టూ మీ దూతల కావలి ఉంచి, సమస్త కీడు నుండి భయము నుండి మమ్మును కాపాడండి. మాలోని ప్రతి ఆందోళనను తొలగించి, సేదదీర్చు ప్రశాంత నిద్రను అనుగ్రహించండి. ప్రభువా, మీరు కునుకరు నిద్రపోరు గనుక సంపూర్ణ విశ్వాసముతో నిద్రించుచున్నాము. రేపు ఉదయము నూతన బలముతో మమ్మును లేపమని యేసు నామమున ప్రార్థిస్తున్నాము తండ్రీ, ఆమేన్.',
        verses: [{ ref: 'కీర్తనలు 121:3-4', bookId: 19, ch: 121 }, { ref: 'సామెతలు 3:24', bookId: 20, ch: 3 }],
        reflectionEn: 'True rest begins when we release tomorrow’s worries into the hands of the God who never sleeps.',
        reflectionTe: 'కునుకక నిద్రపోక కాపాడు దేవుని చేతులలో రేపటి చింతలను అప్పగించినప్పుడే నిజమైన విశ్రాంతి లభించును.'
      },
      {
        id: 'family-prayer',
        category: 'family-relationships',
        icon: '🏡',
        titleEn: 'Prayer for Family',
        titleTe: 'కుటుంబ ఆశీర్వాద ప్రార్థన',
        descEn: 'Pray for family members and loved ones.',
        descTe: 'కుటుంబ సభ్యులందరి క్షేమము, ఐక్యత మరియు ఆత్మీయ వర్ధిల్లుదల కొరకు ప్రార్థన.',
        prayerEn: 'Heavenly Father, thank You for the precious gift of my family. Bless each member of our household with good health, joy, and a deep love for Your Word. Let our home be a sanctuary of kindness, forgiveness, and mutual respect where Christ is honored above all else. Protect us when we go out and bring us safely back together. Unite our hearts in prayer and purpose. In Jesus’ name I pray, Amen.',
        prayerTe: 'పరలోకపు తండ్రీ, మాకు అనుగ్రహించిన ఈ ప్రియమైన కుటుంబమును బట్టి మీకు వందనములు. మా ఇంటిలోని ప్రతి ఒక్కరిని మంచి ఆరోగ్యముతో, ఆనందముతో మరియు మీ వాక్యము పట్ల ప్రేమతో నింపండి. మా గృహము దయ, క్షమాపణ మరియు పరస్పర గౌరవముతో కూడిన ఆశీర్వాద నిలయముగా ఉండునట్లు చేయండి. మేము బయటకు వెళ్ళునప్పుడు లోపలికి వచ్చునప్పుడు మీ కాపుదల దయచేయండి. క్రీస్తు ప్రేమలో మా కుటుంబమును ఐక్యపరచమని యేసు నామమున ప్రార్థిస్తున్నాము తండ్రీ, ఆమేన్.',
        verses: [{ ref: 'యెహోషువ 24:15', bookId: 6, ch: 24 }, { ref: 'కీర్తనలు 128:1-3', bookId: 19, ch: 128 }],
        reflectionEn: 'A family that prays together builds a foundation that no storm in life can shake.',
        reflectionTe: 'కలిసి ప్రార్థించు కుటుంబము జీవితములోని ఏ తుఫానుకైనా చెదరని బలమైన పునాదిని నిర్మించుకొనును.'
      },
      {
        id: 'children-prayer',
        category: 'family-relationships',
        icon: '👶',
        titleEn: 'Prayer for Children',
        titleTe: 'పిల్లల భవిష్యత్తు & క్షేమ ప్రార్థన',
        descEn: 'Pray for children\'s safety, education and future.',
        descTe: 'పిల్లల భద్రత, చదువు, జ్ఞానము మరియు ఉజ్వల భవిష్యత్తు కొరకు తల్లిదండ్రుల ప్రార్థన.',
        prayerEn: 'Lord Jesus, You welcomed little children into Your arms and blessed them. I lift up our children into Your loving care today. Surround them with Your angels, protect them from every danger and harmful influence, and give them sharp minds for their studies. Help them grow in wisdom, character, and reverence for You all the days of their lives. Guide their steps toward a bright, God-honoring future. In Jesus’ name, Amen.',
        prayerTe: 'ప్రభువైన యేసయ్యా, చిన్నపిల్లలను మీ కౌగిలిలోనికి చేర్చుకొని దీవించిన దేవా, మా పిల్లలను మీ ప్రేమగల చేతులకు అప్పగిస్తున్నాము. వారి చుట్టూ మీ దూతల కావలి ఉంచి, సమస్త ప్రమాదముల నుండి చెడు స్నేహముల నుండి వారిని కాపాడండి. వారి చదువులలో మంచి జ్ఞానమును, ఏకాగ్రతను దయచేయండి. బాల్యము నుండే మీ యందలి భయభక్తులతో, ఉత్తమ నడవడికతో ఎదుగునట్లు సహాయము చేయండి. వారి భవిష్యత్తును మీ చిత్తప్రకారము ఆశీర్వదించమని యేసు నామమున వేడుకొనుచున్నాము తండ్రీ, ఆమేన్.',
        verses: [{ ref: 'యెషయా 54:13', bookId: 23, ch: 54 }, { ref: 'సామెతలు 22:6', bookId: 20, ch: 22 }],
        reflectionEn: 'Praying over our children plants seeds of faith and protection that bear fruit for generations.',
        reflectionTe: 'పిల్లల కొరకు చేయు ప్రతి ప్రార్థన వారి జీవితములో విశ్వాసపు విత్తనములను నాటి తరతరములకు ఆశీర్వాదము తెచ్చును.'
      },
      {
        id: 'marriage-prayer',
        category: 'family-relationships',
        icon: '💍',
        titleEn: 'Prayer for Marriage',
        titleTe: 'వివాహ బంధము & దాంపత్య ఐక్యత ప్రార్థన',
        descEn: 'Pray for love, unity and understanding.',
        descTe: 'భార్యాభర్తల మధ్య ప్రేమ, ఓర్పు, అవగాహన మరియు అనుబంధము బలపడుటకు ప్రార్థన.',
        prayerEn: 'Loving Lord, You ordained marriage as a sacred covenant of love and companionship. Bless our marriage with patience, gentleness, and deep understanding. Help us to listen with empathy, speak with kindness, and forgive quickly just as Christ forgave us. Protect our bond from pride, misunderstanding, and external pressures, and let our love grow stronger with every passing year. In Jesus’ name I pray, Amen.',
        prayerTe: 'ప్రేమస్వరూపియైన ప్రభువా, వివాహ బంధమును పవిత్రమైన నిబంధనగా నియమించిన దేవా, మా దాంపత్య జీవితమును మీ కృపతో దీవించండి. మా మధ్య ఓర్పు, మృదుత్వము మరియు లోతైన అవగాహనను దయచేయండి. క్రీస్తు మమ్మును క్షమించినట్లుగా మేము ఒకరినొకరు త్వరగా క్షమించుకొనుచు, ప్రేమతో మాటలాడుకొనుటకు సహాయము చేయండి. గర్వము, అపార్థములు మరియు సమస్త శోధనల నుండి మా బంధమును కాపాడి, ప్రతి సంవత్సరము మా ప్రేమను మరింత బలపరచమని యేసు నామమున ప్రార్థిస్తున్నాము తండ్రీ, ఆమేన్.',
        verses: [{ ref: 'ఎఫెసీయులకు 5:25', bookId: 49, ch: 5 }, { ref: 'ప్రసంగి 4:12', bookId: 21, ch: 4 }],
        reflectionEn: 'When Christ stands at the center of a marriage, two imperfect hearts learn to love with grace.',
        reflectionTe: 'క్రీస్తు కేంద్రముగా గల వివాహ బంధములో రెండు హృదయములు కృపతో ఒకరినొకరు ప్రేమించుట నేర్చుకొనును.'
      },
      {
        id: 'relationships-prayer',
        category: 'family-relationships',
        icon: '🤝',
        titleEn: 'Prayer for Relationships',
        titleTe: 'సంబంధములు & సమాధాన ప్రార్థన',
        descEn: 'Pray for reconciliation, love and understanding.',
        descTe: 'బంధుమిత్రుల మధ్య సమాధానము, క్షమాపణ మరియు ప్రేమపూర్వక సంబంధముల కొరకు ప్రార్థన.',
        prayerEn: 'God of Peace, You call us to live in harmony with one another. Heal any broken or strained relationships in my life and replace bitterness with humility and grace. Give me the courage to apologize when I am wrong and the grace to forgive those who have hurt me. Surround me with godly friendships that encourage my walk with You. In Jesus’ name I pray, Amen.',
        prayerTe: 'సమాధానకర్తయైన దేవా, ఒకరితోనొకరు సమాధానముగా జీవించమని మమ్మును పిలిచిన తండ్రీ, మా జీవితములో దెబ్బతిన్న సంబంధములను బాగుచేయండి. చేదుభావములను తొలగించి, దీనమనస్సును కృపను మాకు అనుగ్రహించండి. మేము తప్పు చేసినప్పుడు క్షమాపణ అడుగు ధైర్యమును, ఇతరులు బాధపెట్టినప్పుడు క్షమించు హృదయమును దయచేయండి. మీ మార్గములో నడుచుటకు ప్రోత్సహించు మంచి స్నేహితులను మాకు అనుగ్రహించమని యేసు నామమున ప్రార్థిస్తున్నాము తండ్రీ, ఆమేన్.',
        verses: [{ ref: 'కొలొస్సయులకు 3:13-14', bookId: 51, ch: 3 }, { ref: 'రోమీయులకు 12:18', bookId: 45, ch: 12 }],
        reflectionEn: 'Reconciliation begins with a humble prayer asking God to soften hearts—starting with our own.',
        reflectionTe: 'మొదట మన హృదయమును మెత్తపరచమని దేవుని అడుగుట ద్వారానే సంబంధములలో సమాధానము ప్రారంభమగును.'
      },
      {
        id: 'health-prayer',
        category: 'health-protection',
        icon: '🌿',
        titleEn: 'Prayer for Health',
        titleTe: 'ఆరోగ్యము & స్వస్థత ప్రార్థన',
        descEn: 'Seek healing, strength and good health.',
        descTe: 'శారీరక ఆరోగ్యము, బలము మరియు సంపూర్ణ స్వస్థత కొరకు దేవుని సన్నిధిలో ప్రార్థన.',
        prayerEn: 'Jehovah Rapha, the Lord who heals us, I thank You for the gift of health and ask for Your sustaining touch upon my body and mind. Renew my physical strength, protect me from sickness, and guide me to care wisely for the body You have entrusted to me. Let Your life-giving Spirit flow through every cell, bringing vitality and wholeness. In Jesus’ name I pray, Amen.',
        prayerTe: 'మమ్మును స్వస్థపరచు యెహోవా రాఫా, మీరు అనుగ్రహించిన ఆరోగ్యమును బట్టి వందనములు చెల్లిస్తూ, మా శరీరమునకు మనస్సునకు మీ జీవస్పర్శను కోరుచున్నాము. మా శారీరక బలమును నూతనపరచి, సమస్త వ్యాధుల నుండి మమ్మును కాపాడండి. మీరు మాకు అప్పగించిన ఈ శరీరమును జాగ్రత్తగా కాపాడుకొను జ్ఞానమును దయచేయండి. మీ జీవాత్మ శక్తి మాలో ప్రవహించి సంపూర్ణ ఆరోగ్యమును దయచేయమని యేసు నామమున ప్రార్థిస్తున్నాము తండ్రీ, ఆమేన్.',
        verses: [{ ref: '3 యోహాను 1:2', bookId: 64, ch: 1 }, { ref: 'నిర్గమకాండము 15:26', bookId: 2, ch: 15 }],
        reflectionEn: 'God cares deeply for both our spiritual vitality and our physical well-being.',
        reflectionTe: 'దేవుడు మన ఆత్మీయ క్షేమముతో పాటు మన శారీరక ఆరోగ్యము పట్ల కూడా ఎంతో శ్రద్ధ వహించుచున్నాడు.'
      },
      {
        id: 'protection-prayer',
        category: 'health-protection',
        icon: '🛡️',
        titleEn: 'Prayer for Protection',
        titleTe: 'దైవ కాపుదల & భద్రత ప్రార్థన',
        descEn: 'Ask God for safety and protection.',
        descTe: 'ప్రయాణములలో, పని స్థలములలో మరియు గృహములో దేవుని భద్రత కొరకు ప్రార్థన.',
        prayerEn: 'Almighty Fortress and Refuge, I place my life, my travels, and my family under Your mighty protection. Shield us from accidents, sudden dangers, and unseen harm. Command Your angels concerning us to guard us in all our ways. No weapon formed against Your children shall prosper when we dwell in Your shelter. Keep us safe today and always. In Jesus’ name, Amen.',
        prayerTe: 'మా ఆశ్రయదుర్గమా, మా కేడెమా, మా జీవితమును, ప్రయాణములను మరియు కుటుంబమును మీ బలమైన కాపుదల క్రింద ఉంచుచున్నాము. ప్రమాదముల నుండి, ఆకస్మిక ఆపదల నుండి మరియు కనిపించని కీడు నుండి మమ్మును తప్పించండి. మా మార్గములన్నిటిలో మమ్మును కాపాడుటకు మీ దూతలకు ఆజ్ఞాపించండి. మహోన్నతుని చాటున నివసించువారికి ఏ అపాయము రాదని వాగ్దానమిచ్చిన దేవా, మమ్మును భద్రపరచమని యేసు నామమున ప్రార్థిస్తున్నాము తండ్రీ, ఆమేన్.',
        verses: [{ ref: 'కీర్తనలు 91:1-2', bookId: 19, ch: 91 }, { ref: '2 థెస్సలొనీకయులకు 3:3', bookId: 53, ch: 3 }],
        reflectionEn: 'Dwelling in God’s shelter gives us unshakable confidence wherever we go.',
        reflectionTe: 'సర్వశక్తుని నీడలో నివసించుట వలన మనం ఎక్కడికి వెళ్ళినా నిశ్చలమైన ధైర్యము కలిగియుందుము.'
      },
      {
        id: 'peace-prayer',
        category: 'health-protection',
        icon: '🕊️',
        titleEn: 'Prayer for Peace',
        titleTe: 'మనశ్శాంతి & నెమ్మది ప్రార్థన',
        descEn: 'Find peace, comfort and freedom from anxiety.',
        descTe: 'ఆందోళన, భయము మరియు ఒత్తిడి తొలగి హృదయములో దైవ సమాధానము నిండుటకు ప్రార్థన.',
        prayerEn: 'Prince of Peace, my heart often feels weighed down by worries and uncertainties. Speak Your calming word over the storms inside my mind just as You stilled the raging sea. Replace my anxiety with Your peace that surpasses all human understanding. Help me cast every burden upon You, knowing You care for me deeply. In Jesus’ name I pray, Amen.',
        prayerTe: 'సమాధానకర్తయైన అధిపతీ, అనేక చింతలు మరియు అనిశ్చితి వలన మా హృదయము భారముగా ఉన్నది. తుఫాను సముద్రమును నిమ్మళపరచినట్లుగా, మా మనస్సులోని అలజడిని మీ ఒక్క మాటతో శాంతింపజేయండి. సమస్త జ్ఞానమునకు మించిన మీ దివ్య సమాధానముతో మా హృదయమును నింపండి. మీరు మమ్మును గూర్చి చింతించుచున్నారు గనుక మా భారమంతయు మీపై మోపుటకు సహాయము చేయమని యేసు నామమున ప్రార్థిస్తున్నాము తండ్రీ, ఆమేన్.',
        verses: [{ ref: 'ఫిలిప్పీయులకు 4:6-7', bookId: 50, ch: 4 }, { ref: 'యోహాను 14:27', bookId: 43, ch: 14 }],
        reflectionEn: 'God’s peace does not depend on calm circumstances; it flows from trusting Christ in the storm.',
        reflectionTe: 'దేవుని సమాధానము బయటి పరిస్థితులపై ఆధారపడదు; తుఫాను మధ్యలో క్రీస్తును నమ్ముట వలన అది కలుగును.'
      },
      {
        id: 'sick-prayer',
        category: 'health-protection',
        icon: '🩺',
        titleEn: 'Prayer for the Sick',
        titleTe: 'వ్యాధిగ్రస్తుల స్వస్థత కొరకు ప్రార్థన',
        descEn: 'Pray for those suffering from illness.',
        descTe: 'అనారోగ్యముతో బాధపడుచున్న ప్రియుల స్వస్థత మరియు ఓదార్పు కొరకు ప్రార్థన.',
        prayerEn: 'Compassionate Healer, we lift up those who are suffering from pain, weakness, or chronic illness right now. Lay Your gentle, healing hand upon them and restore their strength. Give wisdom to the doctors and caregivers attending to them, and comfort their families with Your reassuring presence. Let Your miraculous healing power bring complete recovery. In Jesus’ name we pray, Amen.',
        prayerTe: 'కనికరముగల వైద్యుడా, ప్రస్తుతం వ్యాధితో, నొప్పితో మరియు బలహీనతతో బాధపడుచున్న వారిని మీ సన్నిధికి తెచ్చుచున్నాము. మీ స్వస్థపరచు హస్తమును వారిపై ఉంచి, వారి శరీరమునకు నూతన బలమును అనుగ్రహించండి. చికిత్స చేయు వైద్యులకు జ్ఞానమును దయచేయండి, కుటుంబ సభ్యులను మీ సన్నిధితో ఆదరించండి. మీ అద్భుత శక్తితో వారికి సంపూర్ణ స్వస్థతను దయచేయమని యేసు నామమున వేడుకొనుచున్నాము తండ్రీ, ఆమేన్.',
        verses: [{ ref: 'యాకోబు 5:15', bookId: 59, ch: 5 }, { ref: 'యిర్మీయా 30:17', bookId: 24, ch: 30 }],
        reflectionEn: 'Interceding for the sick brings Christ’s comfort and healing hope into their darkest hours.',
        reflectionTe: 'వ్యాధిగ్రస్తుల కొరకు చేయు విజ్ఞాపన ప్రార్థన వారి కష్టకాలములో క్రీస్తు ఓదార్పును స్వస్థత నిరీక్షణను తెచ్చును.'
      },
      {
        id: 'strength-prayer',
        category: 'health-protection',
        icon: '💪',
        titleEn: 'Prayer for Strength',
        titleTe: 'ధైర్యము & ఆత్మీయ బలము కొరకు ప్రార్థన',
        descEn: 'Ask God for courage during difficult times.',
        descTe: 'కష్టకాలములో మరియు బలహీనతలలో దేవుని బలము, ధైర్యము పొందుటకు ప్రార్థన.',
        prayerEn: 'Everlasting God, when my own strength feels exhausted and the road ahead seems steep, be my rock and my fortress. Fulfill Your promise to renew the strength of those who wait upon You so I may soar on wings like eagles. Fill me with holy courage to face today’s challenges without fear, knowing Your power is made perfect in my weakness. In Jesus’ name, Amen.',
        prayerTe: 'నిత్యుడవైన దేవా, మా స్వంత బలము క్షీణించి ముందున్న మార్గము కఠినముగా కనిపించుచున్నప్పుడు, మీరు మా ఆశ్రయదుర్గముగా ఉండండి. మిమ్మును ఎదురుచూచువారు పక్షిరాజులవలె రెక్కలు చాపి పైకి ఎగురుదురని మీరు చేసిన వాగ్దానమును మా జీవితములో నెరవేర్చండి. మా బలహీనతలో మీ శక్తి పరిపూర్ణమగును గనుక ఏ భయము లేక సవాళ్లను ఎదుర్కొను ధైర్యమును దయచేయమని యేసు నామమున ప్రార్థిస్తున్నాము తండ్రీ, ఆమేన్.',
        verses: [{ ref: 'యెషయా 40:31', bookId: 23, ch: 40 }, { ref: 'ఫిలిప్పీయులకు 4:13', bookId: 50, ch: 4 }],
        reflectionEn: 'Our weakness is never a barrier to God; it is the very place where His strength shines brightest.',
        reflectionTe: 'మన బలహీనత దేవునికి అడ్డంకి కాదు; అక్కడే ఆయన శక్తి మరింత ప్రకాశవంతముగా బయలుపరచబడును.'
      },
      {
        id: 'financial-prayer',
        category: 'health-protection',
        icon: '🌾',
        titleEn: 'Prayer for Financial Blessings',
        titleTe: 'ఆర్థిక దీవెనలు & అవసరతల ప్రార్థన',
        descEn: 'Pray for provision and financial stability.',
        descTe: 'కుటుంబ అవసరతలు తీర్చబడుటకు, అప్పుల నుండి విముక్తికి మరియు ఆర్థిక స్థిరత్వమునకు ప్రార్థన.',
        prayerEn: 'Jehovah Jireh, the Lord our Provider, You know every financial need and responsibility resting upon our shoulders. Open doors of honest opportunity, bless the work of our hands, and supply all our needs according to Your riches in glory. Grant us wisdom to manage our resources faithfully and a generous heart to help others in need. Remove financial anxiety and establish our household in stability. In Jesus’ name, Amen.',
        prayerTe: 'యెహోవా యీరే, మా అవసరతలు చూచుకొను దేవా, మా కుటుంబముపై ఉన్న ప్రతి ఆర్థిక భారమును బాధ్యతను మీరు ఎరుగుదురు. న్యాయమైన ఆదాయ మార్గములను తెరిచి, మా చేతుల కష్టమును దీవించి, మీ మహిమైశ్వర్యము చొప్పున మా అవసరతలన్నిటిని తీర్చండి. కలిగినదానిని నమ్మకముగా నిర్వహించు జ్ఞానమును, ఇతరులకు సహాయపడు ఉదార హృదయమును దయచేయండి. ఆర్థిక చింతలను తొలగించి స్థిరత్వమును అనుగ్రహించమని యేసు నామమున ప్రార్థిస్తున్నాము తండ్రీ, ఆమేన్.',
        verses: [{ ref: 'ఫిలిప్పీయులకు 4:19', bookId: 50, ch: 4 }, { ref: 'ద్వితీయోపదేశకాండము 28:12', bookId: 5, ch: 28 }],
        reflectionEn: 'God promises to supply all our needs when we seek His kingdom first and steward what He gives.',
        reflectionTe: 'మొదట దేవుని రాజ్యమును వెదకుచు నమ్మకముగా ఉన్నప్పుడు ఆయన మన అవసరతలన్నిటినీ తప్పక తీర్చును.'
      },
      {
        id: 'hope-prayer',
        category: 'health-protection',
        icon: '🌈',
        titleEn: 'Prayer for Hope',
        titleTe: 'నిరీక్షణ & నూతన ఆశ కొరకు ప్రార్థన',
        descEn: 'Find hope during difficult situations.',
        descTe: 'నిరాశ నిస్పృహల సమయములో దేవుని వాగ్దానముల యందు నిరీక్షణ కలిగియుండుటకు ప్రార్థన.',
        prayerEn: 'God of Hope, even when circumstances look dark, I anchor my soul in Your unfailing promises. You hold plans to prosper us and give us a hope and a future. Lift my spirit out of discouragement and remind me that weeping may endure for a night, but joy comes in the morning. Fill me with fresh expectation of Your goodness. In Jesus’ name I pray, Amen.',
        prayerTe: 'నిరీక్షణకర్తయైన దేవా, పరిస్థితులు చీకటిగా కనిపించినప్పటికీ, మీ నమ్మకమైన వాగ్దానములపై మా ఆత్మను నిలుపుచున్నాము. మాకు మేలు చేయుటకును, నిరీక్షణగల భవిష్యత్తును ఇచ్చుటకును మీరు తలంపులు కలిగియున్నారని నమ్ముచున్నాము. నిరుత్సాహము నుండి మమ్మును లేవనెత్తి, రాత్రి వేళ ఏడ్పు వచ్చినను ఉదయమున ఆనందము కలుగునని జ్ఞాపకము చేయండి. నూతన ఆశతో మమ్మును నింపమని యేసు నామమున ప్రార్థిస్తున్నాము తండ్రీ, ఆమేన్.',
        verses: [{ ref: 'యిర్మీయా 29:11', bookId: 24, ch: 29 }, { ref: 'రోమీయులకు 15:13', bookId: 45, ch: 15 }],
        reflectionEn: 'Biblical hope is not wishful thinking; it is confident trust in a faithful God who keeps every promise.',
        reflectionTe: 'బైబిల్ నిరీక్షణ అనగా కేవలము ఊహ కాదు; ప్రతి వాగ్దానమును నెరవేర్చు నమ్మకమైన దేవునిపై గల దృఢ విశ్వాసము.'
      },
      {
        id: 'forgiveness-prayer',
        category: 'spiritual-growth',
        icon: '✝️',
        titleEn: 'Prayer for Forgiveness',
        titleTe: 'పాపక్షమాపణ & పశ్చాత్తాప ప్రార్థన',
        descEn: 'Seek God\'s forgiveness and mercy.',
        descTe: 'తెలిసి తెలియక చేసిన పాపముల నుండి క్షమాపణ, శుద్ధ హృదయము పొందుటకు ప్రార్థన.',
        prayerEn: 'Merciful Father, I come before Your throne of grace with a humble and contrite heart. Forgive me for every sin I have committed in thought, word, or action. Wash me clean by the precious blood of Jesus Christ and create in me a clean heart, O God. Renew a steadfast spirit within me and help me walk in holiness and grace from this day forward. In Jesus’ name, Amen.',
        prayerTe: 'కనికరముగల తండ్రీ, దీనమనస్సుతో పశ్చాత్తాప హృదయముతో మీ కృపాసనము ఎదుటకు వచ్చుచున్నాము. తలంపుల వలన, మాటల వలన, క్రియల వలన మేము చేసిన ప్రతి పాపమును క్షమించండి. యేసు క్రీస్తు అమూల్య రక్తముతో మమ్మును కడిగి పవిత్రపరచండి. దేవా, నాలో శుద్ధ హృదయమును కలుగజేసి, నా అంతరంగములో స్థిరమైన మనస్సును నూతనపరచండి. ఇకమీదట పరిశుద్ధతతో నడుచుటకు కృపనిమ్మని యేసు నామమున ప్రార్థిస్తున్నాము తండ్రీ, ఆమేన్.',
        verses: [{ ref: '1 యోహాను 1:9', bookId: 62, ch: 1 }, { ref: 'కీర్తనలు 51:10', bookId: 19, ch: 51 }],
        reflectionEn: 'When we confess our sins honestly, God’s mercy removes our guilt as far as the east is from the west.',
        reflectionTe: 'మన పాపములను యథార్థముగా ఒప్పుకొన్నప్పుడు దేవుని కృప తూర్పుకు పడమరకు ఉన్నంత దూరముగా మన దోషములను తొలగించును.'
      },
      {
        id: 'wisdom-prayer',
        category: 'spiritual-growth',
        icon: '💡',
        titleEn: 'Prayer for Wisdom',
        titleTe: 'దైవ జ్ఞానము & వివేచన ప్రార్థన',
        descEn: 'Seek God\'s wisdom and direction.',
        descTe: 'జీవితములో సరైన నిర్ణయములు తీసుకొనుటకు పరలోకపు జ్ఞానము కొరకు ప్రార్థన.',
        prayerEn: 'All-Wise God, Your Word promises that if anyone lacks wisdom, we can ask You and You will give generously without finding fault. Grant me discernment to distinguish truth from deception and wisdom to handle every responsibility rightly. Let my choices reflect Your heavenly wisdom—pure, peace-loving, and full of mercy. In Jesus’ name I pray, Amen.',
        prayerTe: 'సర్వజ్ఞానియైన దేవా, ఎవరికైనను జ్ఞానము కొదువగా ఉన్నయెడల మిమ్మును అడిగినప్పుడు గద్దింపక ధారాళముగా అనుగ్రహిస్తానని వాగ్దానమిచ్చావు. సత్యమునకు అసత్యమునకు భేదము గుర్తించు వివేచనను, ప్రతి బాధ్యతను సరిగా నెరవేర్చు జ్ఞానమును మాకు దయచేయండి. పైనుండి వచ్చు జ్ఞానమువలె పవిత్రమైనదియు, సమాధానకరమైనదియు, కనికరముతో నిండినదియునైన నిర్ణయములు తీసుకొనుటకు సహాయము చేయమని యేసు నామమున ప్రార్థిస్తున్నాము తండ్రీ, ఆమేన్.',
        verses: [{ ref: 'యాకోబు 1:5', bookId: 59, ch: 1 }, { ref: 'సామెతలు 2:6', bookId: 20, ch: 2 }],
        reflectionEn: 'Earthly knowledge informs the mind, but heavenly wisdom guards the soul and directs our steps.',
        reflectionTe: 'లోక జ్ఞానము మనస్సుకు తెలివినిచ్చును, కాని పరలోకపు జ్ఞానము ఆత్మను కాపాడి మన అడుగులను స్థిరపరచును.'
      },
      {
        id: 'faith-prayer',
        category: 'spiritual-growth',
        icon: '⛰️',
        titleEn: 'Prayer for Faith',
        titleTe: 'విశ్వాస బలము కొరకు ప్రార్థన',
        descEn: 'Ask God to strengthen your faith.',
        descTe: 'శ్రమలలో చెదరని స్థిరమైన విశ్వాసము కలిగియుండుటకు దేవుని వేడుకొను ప్రార్థన.',
        prayerEn: 'Lord Jesus, Author and Finisher of our faith, strengthen my trust in You today. When doubts whisper and obstacles appear insurmountable, help me walk by faith and not by sight. Remind me of Your mighty works in the past and give me boldness to believe Your promises even before I see the answer. Increase my faith, Lord. In Jesus’ name, Amen.',
        prayerTe: 'విశ్వాసమునకు కర్తయు దానిని కొనసాగించువాడునైన యేసయ్యా, మీ యందలి మా నమ్మకమును నేడు మరింత బలపరచండి. సందేహములు కలిగినప్పుడు, అడ్డంకులు కొండలవలె కనిపించినప్పుడు, కంటిచూపు వలన కాక విశ్వాసము వలన నడుచుకొనుటకు సహాయము చేయండి. గడిచిన కాలములో మీరు చేసిన అద్భుతములను జ్ఞాపకము చేసుకొని, జవాబు చూడకముందే మీ వాగ్దానములను నమ్ము ధైర్యమును దయచేయండి. ప్రభువా, మా విశ్వాసమును వృద్ధిచేయమని యేసు నామమున ప్రార్థిస్తున్నాము తండ్రీ, ఆమేన్.',
        verses: [{ ref: 'హెబ్రీయులకు 11:1', bookId: 58, ch: 11 }, { ref: '2 కొరింథీయులకు 5:7', bookId: 47, ch: 5 }],
        reflectionEn: 'Faith grows stronger every time we choose to trust God’s character over what our eyes see.',
        reflectionTe: 'మన కళ్ళకు కనిపించు పరిస్థితుల కంటే దేవుని నమ్మకత్వమును విశ్వసించిన ప్రతిసారీ మన విశ్వాసము మరింత బలపడును.'
      },
      {
        id: 'guidance-prayer',
        category: 'spiritual-growth',
        icon: '🧭',
        titleEn: 'Prayer for Guidance',
        titleTe: 'దైవ నడిపింపు & మార్గదర్శక ప్రార్థన',
        descEn: 'Seek direction when making important decisions.',
        descTe: 'జీవితములో ముఖ్యమైన మలుపుల వద్ద దేవుని చిత్తమును తెలుసుకొనుటకు ప్రార్థన.',
        prayerEn: 'Good Shepherd, I stand at a crossroads and seek Your clear direction. Close every door that is not in Your will and open the right path before me. Make Your voice unmistakable in my spirit through Your Word and Your peace. Keep me from rushing ahead impulsively, and teach me to follow Your leading step by step. In Jesus’ name I pray, Amen.',
        prayerTe: 'మంచి కాపరీ, జీవితపు ముఖ్యమైన మలుపు వద్ద నిలబడి మీ స్పష్టమైన నడిపింపును కోరుచున్నాము. మీ చిత్తము కాని ప్రతి తలుపును మూసివేసి, మీరు నియమించిన సరైన మార్గమును మా ఎదుట తెరవండి. మీ వాక్యము ద్వారాను, మీ సమాధానము ద్వారాను మా ఆత్మలో మీ స్వరమును స్పష్టముగా వినిపించండి. తొందరపాటు నిర్ణయములు తీసుకొనకుండా, అడుగు అడుగునా మిమ్మును వెంబడించుటకు నేర్పించమని యేసు నామమున ప్రార్థిస్తున్నాము తండ్రీ, ఆమేన్.',
        verses: [{ ref: 'కీర్తనలు 32:8', bookId: 19, ch: 32 }, { ref: 'యెషయా 30:21', bookId: 23, ch: 30 }],
        reflectionEn: 'God guides His children faithfully when we surrender our plans and listen patiently to His Word.',
        reflectionTe: 'మన స్వంత ప్రణాళికలను అప్పగించి ఓర్పుతో దేవుని వాక్యమునకు చెవియొగ్గినప్పుడు ఆయన మనలను తప్పక నడిపించును.'
      },
      {
        id: 'spiritual-growth-prayer',
        category: 'spiritual-growth',
        icon: '🌱',
        titleEn: 'Prayer for Spiritual Growth',
        titleTe: 'ఆత్మీయ ఎదుగుదల & వాక్య ధ్యాన ప్రార్థన',
        descEn: 'Grow closer to God through His Word.',
        descTe: 'దేవుని వాక్యములో లోతుగా వేరుపారి ఆత్మఫలము ఫలించుటకు ప్రార్థన.',
        prayerEn: 'Heavenly Father, draw me closer to Your heart each day. Give me a deep hunger for Your Holy Word and joy in spending quiet time with You in prayer. Cultivate the fruit of Your Spirit within me—love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, and self-control—so my life reflects Christ to everyone around me. In Jesus’ name, Amen.',
        prayerTe: 'పరలోకపు తండ్రీ, ప్రతిరోజూ మమ్మును మీ హృదయమునకు మరింత సమీపముగా ఆకర్షించుకొనండి. మీ పరిశుద్ధ వాక్యము పట్ల లోతైన ఆకలిదప్పులను, ప్రార్థనలో మీతో గడుపు ఆనందమును మాకు అనుగ్రహించండి. ప్రేమ, ఆనందము, సమాధానము, దీర్ఘశాంతము, దయాళుత్వము, మంచితనము, విశ్వాస్యత, సాత్వికము, ఆశానిగ్రహము అను ఆత్మఫలములు మాలో ఫలించునట్లు చేసి, క్రీస్తు స్వరూపములో మమ్మును పెంచమని యేసు నామమున ప్రార్థిస్తున్నాము తండ్రీ, ఆమేన్.',
        verses: [{ ref: '2 పేతురు 3:18', bookId: 61, ch: 3 }, { ref: 'గలతీయులకు 5:22-23', bookId: 48, ch: 5 }],
        reflectionEn: 'Just as a tree thrives by streams of water, our soul flourishes when rooted daily in Scripture.',
        reflectionTe: 'నీటి కాలువల యోరను నాటబడిన చెట్టు ఫలించునట్లు, అనుదిన వాక్య ధ్యానములో వేరుపారిన ఆత్మ ఆత్మీయముగా వర్ధిల్లును.'
      },
      {
        id: 'temptation-prayer',
        category: 'spiritual-growth',
        icon: '⚔️',
        titleEn: 'Prayer for Temptation',
        titleTe: 'శోధనలను జయించు బలము కొరకు ప్రార్థన',
        descEn: 'Seek strength to overcome temptation.',
        descTe: 'పాపపు శోధనలను ఎదిరించి పవిత్ర జీవితము జీవించుటకు దైవ శక్తి కొరకు ప్రార్థన.',
        prayerEn: 'Lord Jesus, You were tempted in every way yet remained without sin, so You understand our struggles. Guard my eyes, my mind, and my desires from every trap of the enemy. When temptation arises, remind me of Your promise to provide a way of escape so I can stand firm. Clothe me with the full armor of God to walk in purity and victory. In Jesus’ name, Amen.',
        prayerTe: 'ప్రభువైన యేసయ్యా, మావలె సమస్త విషయములలో శోధింపబడినను పాపము లేనివారిగా నిలిచిన దేవా, మా పోరాటములను మీరు ఎరుగుదురు. శత్రువు యొక్క ప్రతి ఉరి నుండి మా కన్నులను, మనస్సును, ఆశలను కాపాడండి. శోధన ఎదురైనప్పుడు మేము దానిని సహించగలుగునట్లు తప్పించుకొను మార్గమును కలుగజేస్తానని చేసిన వాగ్దానమును జ్ఞాపకము చేయండి. దేవుని సర్వాంగ కవచమును ధరించుకొని విజయము పొందుటకు బలపరచమని యేసు నామమున ప్రార్థిస్తున్నాము తండ్రీ, ఆమేన్.',
        verses: [{ ref: '1 కొరింథీయులకు 10:13', bookId: 46, ch: 10 }, { ref: 'మత్తయి 26:41', bookId: 40, ch: 26 }],
        reflectionEn: 'Victory over temptation comes not by willpower alone, but by staying close to Christ in prayer.',
        reflectionTe: 'శోధనలపై విజయము కేవలము మన స్వశక్తి వలన కాదు, ప్రార్థన ద్వారా క్రీస్తుకు సన్నిహితముగా ఉండుట వలన లభించును.'
      },
      {
        id: 'work-career-prayer',
        category: 'society-nation',
        icon: '💼',
        titleEn: 'Prayer for Work & Career',
        titleTe: 'ఉద్యోగము & వృత్తి ఆశీర్వాద ప్రార్థన',
        descEn: 'Seek blessings and guidance in professional life.',
        descTe: 'ఉద్యోగ, వ్యాపార మరియు వృత్తి జీవితములో అభివృద్ధి, నిజాయితీ మరియు దీవెన కొరకు ప్రార్థన.',
        prayerEn: 'Lord God, thank You for the abilities and opportunities You have given me to work. Bless my workplace, my colleagues, and the projects entrusted to my hands. Help me to work with integrity, diligence, and excellence as unto the Lord. Open doors of advancement for those seeking employment, and let our daily work be a testimony of Your grace. In Jesus’ name, Amen.',
        prayerTe: 'ప్రభువైన దేవా, పనిచేయుటకు మీరు మాకు అనుగ్రహించిన సామర్థ్యములను, అవకాశములను బట్టి మీకు వందనములు. మా పని స్థలమును, సహోద్యోగులను మరియు మా చేతులకు అప్పగించిన బాధ్యతలను దీవించండి. మనుష్యుల నిమిత్తము కాక ప్రభువు నిమిత్తమే అన్నట్లు నిజాయితీతో, శ్రద్ధతో పనిచేయుటకు సహాయము చేయండి. ఉద్యోగము కొరకు ఎదురుచూచువారికి మంచి అవకాశములు తెరవండి. మా వృత్తి జీవితము ద్వారా మీ నామమునకు మహిమ కలుగునట్లు దీవించమని యేసు నామమున ప్రార్థిస్తున్నాము తండ్రీ, ఆమేన్.',
        verses: [{ ref: 'కొలొస్సయులకు 3:23', bookId: 51, ch: 3 }, { ref: 'కీర్తనలు 90:17', bookId: 19, ch: 90 }],
        reflectionEn: 'When we dedicate our daily work to God, even ordinary tasks become acts of worship.',
        reflectionTe: 'మన అనుదిన పనిని దేవునికి సమర్పించినప్పుడు సాధారణమైన పనులు కూడా దేవునికి ఆరాధనగా మారును.'
      },
      {
        id: 'needy-prayer',
        category: 'society-nation',
        icon: '🤲',
        titleEn: 'Prayer for the Needy',
        titleTe: 'పేదలు & అవసరతలో ఉన్నవారి కొరకు ప్రార్థన',
        descEn: 'Pray for the poor and people in need.',
        descTe: 'ఆకలితో, నిరాశ్రయులుగా మరియు కష్టములో ఉన్నవారికి సహాయము అందవలెనని ప్రార్థన.',
        prayerEn: 'Compassionate Father, Defender of the widow, the orphan, and the poor, look with mercy upon those who lack food, shelter, or comfort today. Raise up generous hearts to meet their needs and bring justice and relief to the oppressed. Use my hands, my resources, and my voice to share Your love practically with those around me. In Jesus’ name I pray, Amen.',
        prayerTe: 'కనికరముగల తండ్రీ, విధవరాండ్రకు, అనాథలకు, పేదలకు ఆధారమైన దేవా, నేడు ఆహారము లేక, నివాసము లేక, ఆదరణ లేక బాధపడుచున్న వారిపై మీ దయచూపండి. వారి అవసరతలు తీర్చుటకు ఉదార హృదయములను లేవనెత్తండి. అణగారిన వారికి న్యాయమును, ఉపశమనమును అనుగ్రహించండి. మా చుట్టూ ఉన్న అవసరతగల వారికి మీ ప్రేమను పంచుటకు మమ్మును సాధనములుగా వాడుకొనమని యేసు నామమున ప్రార్థిస్తున్నాము తండ్రీ, ఆమేన్.',
        verses: [{ ref: 'సామెతలు 19:17', bookId: 20, ch: 19 }, { ref: 'మత్తయి 25:40', bookId: 40, ch: 25 }],
        reflectionEn: 'Showing kindness to the poor is one of the clearest ways we reflect the heart of Jesus.',
        reflectionTe: 'పేదలకు దయచూపుట ద్వారా మనం యేసు క్రీస్తు ప్రేమగల హృదయమును లోకమునకు స్పష్టముగా చూపించగలము.'
      },
      {
        id: 'nation-prayer',
        category: 'society-nation',
        icon: '🇮🇳',
        titleEn: 'Prayer for the Nation',
        titleTe: 'దేశ క్షేమము & పాలకుల కొరకు ప్రార్థన',
        descEn: 'Pray for peace, leaders and the nation.',
        descTe: 'మన దేశములో శాంతి, సమృద్ధి, న్యాయము మరియు నాయకులకు జ్ఞానము కొరకు ప్రార్థన.',
        prayerEn: 'Sovereign Lord of all nations, we lift up our beloved country and our communities into Your hands. Grant wisdom, integrity, and compassion to all leaders and authorities so they may govern with justice and promote peace. Heal divisions in our society, bless our farmers and workers, and let righteousness and harmony flourish across every town and village. In Jesus’ name we pray, Amen.',
        prayerTe: 'సమస్త జనములకు అధిపతియైన ప్రభువా, మా ప్రియమైన దేశమును, సమాజమును మీ చేతులకు అప్పగిస్తున్నాము. పాలకులు మరియు అధికారులందరికీ న్యాయముతో, కనికరముతో పరిపాలించు జ్ఞానమును నిజాయితీని దయచేయండి. సమాజములోని విభేదములను తొలగించి, రైతులను, శ్రామికులను దీవించి, ప్రతి గ్రామములో పట్టణములో శాంతి సమాధానములు వర్ధిల్లునట్లు చేయండి. మా దేశమును మీ కృపతో ఆశీర్వదించమని యేసు నామమున ప్రార్థిస్తున్నాము తండ్రీ, ఆమేన్.',
        verses: [{ ref: '1 తిమోతికి 2:1-2', bookId: 54, ch: 2 }, { ref: '2 దినవృత్తాంతములు 7:14', bookId: 14, ch: 7 }],
        reflectionEn: 'Prayer for our nation invites God’s peace, justice, and healing over every community.',
        reflectionTe: 'దేశము కొరకు చేయు ప్రార్థన ప్రతి సమాజముపై దేవుని సమాధానమును, న్యాయమును, ఆశీర్వాదమును ఆహ్వానించును.'
      },
      {
        id: 'students-prayer',
        category: 'society-nation',
        icon: '🎓',
        titleEn: 'Prayer for Students',
        titleTe: 'విద్యార్థుల చదువు & విజయము కొరకు ప్రార్థన',
        descEn: 'Pray for learning, focus and success.',
        descTe: 'విద్యార్థులకు మంచి ఏకాగ్రత, జ్ఞాపకశక్తి, పరీక్షలలో విజయము కొరకు ప్రార్థన.',
        prayerEn: 'Lord of all Knowledge, bless every student who is studying, preparing for exams, or planning their career. Remove exam fear and distraction, and grant clarity of thought, strong memory, and perseverance. Surround students with wise mentors and positive peers, and crown their hard work with success that glorifies You. In Jesus’ name I pray, Amen.',
        prayerTe: 'సమస్త జ్ఞానమునకు మూలమైన ప్రభువా, చదువుకొనుచున్న, పరీక్షలకు సిద్ధపడుచున్న విద్యార్థులందరినీ దీవించండి. పరీక్షల భయమును, పరధ్యానమును తొలగించి, స్పష్టమైన అవగాహనను, మంచి జ్ఞాపకశక్తిని, పట్టుదలను అనుగ్రహించండి. మంచి ఉపాధ్యాయులను, ఉత్తమ స్నేహితులను వారికి తోడుగా ఉంచి, వారి కష్టమునకు తగిన విజయమును దయచేయుట ద్వారా మీ నామమునకు మహిమ తెచ్చుకొనమని యేసు నామమున ప్రార్థిస్తున్నాము తండ్రీ, ఆమేన్.',
        verses: [{ ref: 'దానియేలు 1:17', bookId: 27, ch: 1 }, { ref: 'కీర్తనలు 119:99', bookId: 19, ch: 119 }],
        reflectionEn: 'Diligent study paired with humble prayer unlocks wisdom far beyond human ability.',
        reflectionTe: 'కష్టపడి చదువుటతో పాటు వినయముతో కూడిన ప్రార్థన తోడైనప్పుడు మానవ సామర్థ్యమునకు మించిన జ్ఞానము లభించును.'
      }
    ];

    function initDailyPrayersModule() {
      const today = new Date();
      const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 86400000);
      const potd = DAILY_PRAYERS_DATA[dayOfYear % DAILY_PRAYERS_DATA.length];
      STATE.prayerOfTheDayId = potd.id;
      const isEn = STATE.lang === 'en';

      const homeTitle = document.getElementById('home-daily-prayer-title');
      if (homeTitle) homeTitle.textContent = isEn ? potd.titleEn : potd.titleTe;

      const potdIcon = document.getElementById('potd-icon');
      const potdTitle = document.getElementById('potd-title');
      const potdDesc = document.getElementById('potd-desc');
      const potdVerse = document.getElementById('potd-verse-badge');
      if (potdIcon) potdIcon.textContent = potd.icon;
      if (potdTitle) potdTitle.textContent = isEn ? potd.titleEn : potd.titleTe;
      if (potdDesc) potdDesc.textContent = isEn ? potd.descEn : potd.descTe;
      if (potdVerse) {
        const v0 = potd.verses[0];
        if (isEn && v0) {
          const bMeta = BOOKS_66.find((b) => b.id === Number(v0.bookId));
          const chVerse = String(v0.ref || '').match(/(\d+(?::[\d-]+)?)\s*$/);
          potdVerse.textContent = bMeta ? `${bMeta.en} ${chVerse ? chVerse[1] : v0.ch}` : v0.ref;
        } else {
          potdVerse.textContent = v0.ref;
        }
      }

      updatePrayerFavBadge();
      if (typeof renderPersonalPrayers === 'function') renderPersonalPrayers();
      renderPrayerCategoriesGrid();
      renderTopicalPromises();
    }

    const TOPICAL_PROMISES = [
      {
        id: 'peace',
        icon: '🕊️',
        labelTe: 'శాంతి',
        labelEn: 'Peace',
        verseTe: '"అప్పుడు సమస్త జ్ఞానమునకు మించిన దేవుని సమాధానము యేసుక్రీస్తు వలన మీ హృదయములకును మీ తలంపులకును కావలియుండును."',
        verseEn: '"And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus."',
        refTe: 'ఫిలిప్పీయులకు 4:7',
        refEn: 'Philippians 4:7',
        bookId: 50,
        ch: 4,
        prayerId: 'peace-prayer'
      },
      {
        id: 'strength',
        icon: '💪',
        labelTe: 'బలం',
        labelEn: 'Strength',
        verseTe: '"యెహోవా కొరకు ఎదురు చూచువారు నూతన బలము పొందుదురు; వారు పక్షిరాజులవలె రెక్కలు చాపి పైకి ఎగురుదురు."',
        verseEn: '"But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles."',
        refTe: 'యెషయా 40:31',
        refEn: 'Isaiah 40:31',
        bookId: 23,
        ch: 40,
        prayerId: 'strength-prayer'
      },
      {
        id: 'healing',
        icon: '🌿',
        labelTe: 'స్వస్థత',
        labelEn: 'Healing',
        verseTe: '"ప్రియుడా, నీ ఆత్మ వర్ధిల్లుచున్న ప్రకారము నీవు అన్నిటిలోను వర్ధిల్లుచు సౌఖ్యముగా ఉండవలెనని ప్రార్థించుచున్నాను."',
        verseEn: '"Beloved, I wish above all things that thou mayest prosper and be in health, even as thy soul prospereth."',
        refTe: '3 యోహాను 1:2',
        refEn: '3 John 1:2',
        bookId: 64,
        ch: 1,
        prayerId: 'health-prayer'
      },
      {
        id: 'protection',
        icon: '🛡️',
        labelTe: 'కాపుదల',
        labelEn: 'Protection',
        verseTe: '"మహోన్నతుని చాటున నివసించువాడే సర్వశక్తుని నీడను విశ్రమించువాడు. ఆయన నాకు ఆశ్రయము నా కోట."',
        verseEn: '"He that dwelleth in the secret place of the most High shall abide under the shadow of the Almighty."',
        refTe: 'కీర్తనలు 91:1-2',
        refEn: 'Psalms 91:1-2',
        bookId: 19,
        ch: 91,
        prayerId: 'protection-prayer'
      },
      {
        id: 'family',
        icon: '🏡',
        labelTe: 'కుటుంబం',
        labelEn: 'Family',
        verseTe: '"నేనును నా యింటివారును యెహోవాను సేవించెదము."',
        verseEn: '"But as for me and my house, we will serve the LORD."',
        refTe: 'యెహోషువ 24:15',
        refEn: 'Joshua 24:15',
        bookId: 6,
        ch: 24,
        prayerId: 'family-prayer'
      },
      {
        id: 'guidance',
        icon: '✨',
        labelTe: 'నడిపింపు',
        labelEn: 'Guidance',
        verseTe: '"నీ స్వబుద్ధిని ఆధారము చేసికొనక నీ పూర్ణహృదయముతో యెహోవాయందు నమ్మకముంచుము; ఆయన నీ త్రోవలను సరాళము చేయును."',
        verseEn: '"Trust in the LORD with all thine heart; and lean not unto thine own understanding. He shall direct thy paths."',
        refTe: 'సామెతలు 3:5-6',
        refEn: 'Proverbs 3:5-6',
        bookId: 20,
        ch: 3,
        prayerId: 'guidance-prayer'
      },
      {
        id: 'gratitude',
        icon: '🙌',
        labelTe: 'కృతజ్ఞత',
        labelEn: 'Gratitude',
        verseTe: '"యెహోవా దయాళుడు, ఆయన కృప నిరంతరముండును; ఆయనకు కృతజ్ఞతాస్తుతులు చెల్లించుడి."',
        verseEn: '"O give thanks unto the LORD, for he is good: for his mercy endureth for ever."',
        refTe: 'కీర్తనలు 107:1',
        refEn: 'Psalms 107:1',
        bookId: 19,
        ch: 107,
        prayerId: 'gratitude-prayer'
      },
      {
        id: 'rest',
        icon: '🌙',
        labelTe: 'విశ్రాంతి',
        labelEn: 'Rest',
        verseTe: '"ప్రయాసపడి భారము మోసికొనుచున్న సమస్త జనులారా, నా యొద్దకు రండి; నేను మీకు విశ్రాంతి కలుగజేతును."',
        verseEn: '"Come unto me, all ye that labour and are heavy laden, and I will give you rest."',
        refTe: 'మత్తయి 11:28',
        refEn: 'Matthew 11:28',
        bookId: 40,
        ch: 11,
        prayerId: 'night-prayer'
      }
    ];

    function renderTopicalPromises() {
      const pillsEl = document.getElementById('topical-promises-pills');
      if (!pillsEl) return;
      const isEn = STATE.lang === 'en';
      const activeId = STATE.activeTopicalPromiseId || null;
      pillsEl.innerHTML = TOPICAL_PROMISES.map((item) => {
        const isActive = item.id === activeId;
        return `
          <button onclick="selectTopicalPromise('${item.id}')" class="${isActive ? 'bg-navy-900 text-gold-400 border-navy-900' : 'bg-gold-100 dark:bg-navy-800 text-navy-900 dark:text-slate-200 border-gold-500/30'} px-3 py-1.5 rounded-full border text-xs font-bold flex items-center gap-1.5 hover:border-gold-500 transition">
            <span>${item.icon}</span>
            <span>${escapeHtml(isEn ? item.labelEn : item.labelTe)}</span>
          </button>
        `;
      }).join('');

      const previewEl = document.getElementById('topical-promise-preview');
      if (!previewEl) return;
      const selected = activeId ? TOPICAL_PROMISES.find((x) => x.id === activeId) : null;
      if (!selected) {
        previewEl.classList.add('hidden');
        return;
      }
      previewEl.classList.remove('hidden');
      document.getElementById('topical-promise-verse').textContent = isEn ? selected.verseEn : selected.verseTe;
      document.getElementById('topical-promise-ref').textContent = isEn ? selected.refEn : selected.refTe;
      const readBtn = document.getElementById('topical-promise-read-btn');
      const prayBtn = document.getElementById('topical-promise-pray-btn');
      readBtn.textContent = isEn ? '📖 Read Chapter' : '📖 అధ్యాయము చదవండి';
      readBtn.onclick = () => chooseChapterFromPicker(selected.bookId, selected.ch);
      prayBtn.textContent = isEn ? '🙏 Open Prayer' : '🙏 ప్రార్థన చేయండి';
      prayBtn.onclick = () => {
        switchTab('prayers');
        openPrayerDetail(selected.prayerId);
      };
    }

    function selectTopicalPromise(id) {
      STATE.activeTopicalPromiseId = STATE.activeTopicalPromiseId === id ? null : id;
      renderTopicalPromises();
    }

    function updatePrayerFavBadge() {
      const el = document.getElementById('prayer-fav-count');
      if (el) el.textContent = String((STATE.prayerFavorites || []).length);
    }

    function renderPrayerCategoriesGrid() {
      const grid = document.getElementById('prayer-categories-grid');
      if (!grid) return;
      const isEn = STATE.lang === 'en';
      grid.innerHTML = PRAYER_CATEGORIES.map((cat) => {
        const count = DAILY_PRAYERS_DATA.filter((p) => p.category === cat.id).length;
        return `
          <div onclick="openPrayerCategory('${cat.id}')" class="cursor-pointer rounded-2xl bg-white dark:bg-navy-900 p-2.5 sm:p-3 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-gold-500 transition flex items-start gap-2.5">
            <div class="w-9 h-9 rounded-xl bg-gold-100 dark:bg-navy-800 flex items-center justify-center text-xl shrink-0">${cat.icon}</div>
            <div class="flex-1 min-w-0">
              <div class="flex items-center justify-between gap-2">
                <h4 class="font-bold text-[13px] sm:text-sm text-navy-900 dark:text-white leading-snug">${escapeHtml(isEn ? cat.titleEn : cat.titleTe)}${isEn ? '' : ` <span style="font-size: 10px;" class="font-normal text-slate-500 dark:text-slate-400">(${escapeHtml(cat.titleEn)})</span>`}</h4>
                <span class="shrink-0 text-[11px] font-bold px-2 py-0.5 rounded-full bg-navy-900 text-gold-400">${count}</span>
              </div>
              <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug line-clamp-1">${escapeHtml(isEn ? cat.descEn : cat.descTe)}</p>
            </div>
          </div>
        `;
      }).join('');
    }

    function setPrayerSubView(mode, fromPopstate = false) {
      stopPrayerAudio();
      const catScreen = document.getElementById('prayer-screen-categories');
      const topicsScreen = document.getElementById('prayer-screen-topics');
      const detailScreen = document.getElementById('prayer-screen-detail');
      const personalScreen = document.getElementById('prayer-screen-personal');
      const pillAll = document.getElementById('prayer-pill-all');
      const pillFav = document.getElementById('prayer-pill-fav');
      const pillPersonal = document.getElementById('prayer-pill-personal');
      const isEn = STATE.lang === 'en';

      catScreen.classList.add('hidden');
      topicsScreen.classList.add('hidden');
      detailScreen.classList.add('hidden');
      if (personalScreen) personalScreen.classList.add('hidden');

      const activePillCls = 'px-2.5 sm:px-3 py-1.5 rounded-full bg-navy-900 text-white text-[11px] sm:text-xs font-bold whitespace-nowrap shrink-0';
      const inactivePillCls = 'px-2.5 sm:px-3 py-1.5 rounded-full bg-white dark:bg-navy-900 border border-slate-300 dark:border-slate-700 text-[11px] sm:text-xs font-bold whitespace-nowrap shrink-0';
      if (pillAll) pillAll.className = inactivePillCls;
      if (pillFav) pillFav.className = inactivePillCls;
      if (pillPersonal) pillPersonal.className = inactivePillCls;

      if (mode === 'categories') {
        catScreen.classList.remove('hidden');
        STATE.previousPrayerScreen = 'categories';
        if (pillAll) pillAll.className = activePillCls;
        if (!fromPopstate && currentActiveTab === 'prayers' && history && history.replaceState && location.hash !== '#prayers') {
          history.replaceState({ tab: 'prayers' }, '', '#prayers');
        }
      } else if (mode === 'favorites') {
        topicsScreen.classList.remove('hidden');
        STATE.previousPrayerScreen = 'favorites';
        if (pillFav) pillFav.className = activePillCls;
        if (!fromPopstate && currentActiveTab === 'prayers' && history && history.pushState && location.hash !== '#prayers/favorites') {
          history.pushState({ tab: 'prayers', prayerSub: 'favorites' }, '', '#prayers/favorites');
        }
        const favList = DAILY_PRAYERS_DATA.filter((p) => (STATE.prayerFavorites || []).includes(p.id));
        renderPrayerTopicsList(favList, isEn ? 'Saved Prayers' : 'ఇష్టమైన ప్రార్థనలు', isEn ? 'Your bookmarked prayers' : 'మీరు సేవ్ చేసిన ప్రార్థనలు');
      } else if (mode === 'personal') {
        if (personalScreen) personalScreen.classList.remove('hidden');
        STATE.previousPrayerScreen = 'personal';
        if (pillPersonal) pillPersonal.className = activePillCls;
        if (!fromPopstate && currentActiveTab === 'prayers' && history && history.pushState && location.hash !== '#prayers/personal') {
          history.pushState({ tab: 'prayers', prayerSub: 'personal' }, '', '#prayers/personal');
        }
        renderPersonalPrayers();
      }
    }

    let personalPrayerFilter = 'all';

    function setPersonalPrayerFilter(filter) {
      personalPrayerFilter = (filter === 'pending' || filter === 'answered') ? filter : 'all';
      renderPersonalPrayers();
    }

    function sharePersonalPrayer(id) {
      const item = STATE.personalPrayers.find((p) => p.id === id);
      if (!item) return;
      const isEn = STATE.lang === 'en';
      const status = item.answered
        ? (isEn ? `\n✅ Answered${item.answeredDate ? ` (${item.answeredDate})` : ''}` : `\n✅ జవాబు పొందింది${item.answeredDate ? ` (${item.answeredDate})` : ''}`)
        : '';
      const text = `🙏 ${item.title}${item.body ? `\n\n${item.body}` : ''}${status}`;
      openShareChoiceModal({
        header: isEn ? '🙏 Personal Prayer' : '🙏 వ్యక్తిగత ప్రార్థన',
        text,
        imgText: item.body || item.title,
        ref: item.title,
        theme: 'photo:cross',
        fileName: 'personal_prayer.png'
      });
      return;
      if (navigator.share) {
        navigator.share({ title: item.title, text }).catch(() => {});
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text)
          .then(() => showToast(isEn ? 'Prayer copied! 📋' : 'ప్రార్థన కాపీ చేయబడింది! 📋'))
          .catch(() => showToast(isEn ? 'Unable to share' : 'షేర్ చేయలేకపోయాము'));
      }
    }

    function renderPersonalPrayers() {
      const listEl = document.getElementById('personal-prayers-list');
      const countEl = document.getElementById('prayer-personal-count');
      const list = Array.isArray(STATE.personalPrayers) ? STATE.personalPrayers : [];
      if (countEl) countEl.textContent = list.length;
      if (!listEl) return;
      const isEn = STATE.lang === 'en';
      if (list.length === 0) {
        listEl.innerHTML = `<div class="p-6 text-center rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-500">${isEn ? 'No personal prayer requests yet. Write your first prayer above.' : 'ఇంకా వ్యక్తిగత ప్రార్థనలు లేవు. పైన మీ మొదటి ప్రార్థనను వ్రాయండి.'}</div>`;
        return;
      }
      const answeredCount = list.filter((x) => x.answered).length;
      const pendingCount = list.length - answeredCount;
      const filtered = personalPrayerFilter === 'answered'
        ? list.filter((x) => x.answered)
        : (personalPrayerFilter === 'pending' ? list.filter((x) => !x.answered) : list);

      const mkPill = (key, label) => {
        const active = personalPrayerFilter === key;
        const cls = active
          ? 'bg-navy-900 text-white border-navy-900'
          : 'bg-white dark:bg-navy-900 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700';
        return `<button type="button" onclick="setPersonalPrayerFilter('${key}')" style="padding: 4px 10px;" class="rounded-full text-[11px] font-bold border whitespace-nowrap ${cls}">${label}</button>`;
      };
      const filterBarHtml = `
        <div class="flex items-center gap-1.5 flex-wrap">
          ${mkPill('all', isEn ? `All (${list.length})` : `అన్నీ (${list.length})`)}
          ${mkPill('pending', isEn ? `Pending (${pendingCount})` : `ప్రార్థనలో (${pendingCount})`)}
          ${mkPill('answered', isEn ? `✅ Answered (${answeredCount})` : `✅ జవాబు పొందినవి (${answeredCount})`)}
        </div>
      `;
      const cardsHtml = filtered.length === 0
        ? `<div class="p-5 text-center rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-500">${personalPrayerFilter === 'answered'
          ? (isEn ? 'No answered prayers yet.' : 'ఇంకా జవాబు పొందిన ప్రార్థనలు లేవు.')
          : (isEn ? 'No pending prayers! Praise God! 🙌' : 'పెండింగ్ ప్రార్థనలు లేవు! దేవునికి స్తోత్రం! 🙌')}</div>`
        : filtered.map((item) => `
        <div class="rounded-2xl bg-white dark:bg-navy-900 p-4 border ${item.answered ? 'border-emerald-500/60 bg-emerald-50/40 dark:bg-emerald-950/20' : 'border-slate-200 dark:border-slate-800'} space-y-2">
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <h4 class="font-bold text-sm text-navy-900 dark:text-white">${escapeHtml(item.title)}</h4>
                ${item.answered ? `<span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300">✅ ${isEn ? 'Answered' : 'జవాబు పొందింది'}${item.answeredDate ? ` • ${escapeHtml(item.answeredDate)}` : ''}</span>` : ''}
              </div>
              <p class="text-[11px] text-slate-400 mt-0.5">${escapeHtml(item.date || '')}</p>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button type="button" onclick="togglePersonalPrayerAnswered(${item.id})" ${item.answered ? 'style="background-color: #059669; color: #ffffff; border-color: #059669;"' : ''} class="px-2.5 py-1 rounded-lg text-xs font-bold border ${item.answered ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-ivory dark:bg-navy-950 text-navy-900 dark:text-gold-400 border-slate-300 dark:border-slate-700'}">
                ${item.answered ? '✓' : (isEn ? 'Answered?' : 'జవాబు?')}
              </button>
              <button type="button" onclick="editPersonalPrayer(${item.id})" aria-label="${isEn ? 'Edit prayer' : 'ప్రార్థన మార్చండి'}" title="${isEn ? 'Edit prayer' : 'ప్రార్థన మార్చండి'}" class="px-2 py-1 rounded-lg bg-slate-100 dark:bg-navy-800 text-navy-900 dark:text-gold-400 text-xs font-bold">✏️</button>
              <button type="button" onclick="sharePersonalPrayer(${item.id})" aria-label="${isEn ? 'Share prayer' : 'ప్రార్థన షేర్ చేయండి'}" title="${isEn ? 'Share prayer' : 'ప్రార్థన షేర్ చేయండి'}" class="px-2 py-1 rounded-lg bg-gold-100 dark:bg-navy-800 text-navy-900 dark:text-gold-400 text-xs font-bold">📤</button>
              <button type="button" onclick="deletePersonalPrayer(${item.id})" aria-label="${isEn ? 'Delete prayer' : 'ప్రార్థన తొలగించండి'}" title="${isEn ? 'Delete prayer' : 'ప్రార్థన తొలగించండి'}" class="px-2 py-1 rounded-lg bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-300 text-xs font-bold">🗑️</button>
            </div>
          </div>
          ${item.body ? `<p class="telugu-scripture text-xs sm:text-sm text-slate-700 dark:text-slate-200">${escapeHtml(item.body)}</p>` : ''}
        </div>
      `).join('');
      listEl.innerHTML = filterBarHtml + cardsHtml;
    }

    function addPersonalPrayer() {
      const titleInp = document.getElementById('personal-prayer-title');
      const bodyInp = document.getElementById('personal-prayer-body');
      const title = (titleInp ? titleInp.value : '').trim();
      const body = (bodyInp ? bodyInp.value : '').trim();
      const isEn = STATE.lang === 'en';
      if (!title && !body) {
        showToast(isEn ? 'Please enter a prayer request' : 'దయచేసి ప్రార్థన అంశమును వ్రాయండి');
        return;
      }
      STATE.personalPrayers.unshift({
        id: Date.now(),
        title: title || (isEn ? 'Personal Prayer' : 'వ్యక్తిగత ప్రార్థన'),
        body,
        answered: false,
        date: getTodayIsoDate()
      });
      safeStorageSet('tb_personal_prayers', JSON.stringify(STATE.personalPrayers));
      if (window.CloudSync) window.CloudSync.saveUserPrefs({ personalPrayers: STATE.personalPrayers });
      if (titleInp) titleInp.value = '';
      if (bodyInp) bodyInp.value = '';
      renderPersonalPrayers();
      showToast(isEn ? 'Prayer saved to journal 🙏' : 'ప్రార్థన సేవ్ చేయబడింది 🙏');
    }

    function togglePersonalPrayerAnswered(id) {
      const item = STATE.personalPrayers.find((p) => p.id === id);
      if (!item) return;
      item.answered = !item.answered;
      item.answeredDate = item.answered ? getTodayIsoDate() : '';
      safeStorageSet('tb_personal_prayers', JSON.stringify(STATE.personalPrayers));
      if (window.CloudSync) window.CloudSync.saveUserPrefs({ personalPrayers: STATE.personalPrayers });
      renderPersonalPrayers();
      const isEn = STATE.lang === 'en';
      if (item.answered) showToast(isEn ? 'Praise God! Marked as answered ✅' : 'దేవునికి స్తోత్రం! జవాబు పొందిన ప్రార్థనగా గుర్తించబడింది ✅');
    }

    function editPersonalPrayer(id) {
      const item = STATE.personalPrayers.find((p) => p.id === id);
      if (!item) return;
      const isEn = STATE.lang === 'en';
      const newTitle = window.prompt(
        isEn ? 'Edit prayer title:' : 'ప్రార్థన శీర్షిక మార్చండి:',
        item.title || ''
      );
      if (newTitle === null) return;
      const newBody = window.prompt(
        isEn ? 'Edit prayer details:' : 'ప్రార్థన వివరాలు మార్చండి:',
        item.body || ''
      );
      if (newBody === null) return;
      const trimmedTitle = newTitle.trim();
      const trimmedBody = newBody.trim();
      if (!trimmedTitle && !trimmedBody) {
        showToast(isEn ? 'Prayer cannot be empty' : 'ప్రార్థన ఖాళీగా ఉండకూడదు');
        return;
      }
      item.title = trimmedTitle || (isEn ? 'Personal Prayer' : 'వ్యక్తిగత ప్రార్థన');
      item.body = trimmedBody;
      safeStorageSet('tb_personal_prayers', JSON.stringify(STATE.personalPrayers));
      if (window.CloudSync) window.CloudSync.saveUserPrefs({ personalPrayers: STATE.personalPrayers });
      renderPersonalPrayers();
      showToast(isEn ? 'Prayer updated ✅' : 'ప్రార్థన అప్‌డేట్ చేయబడింది ✅');
    }

    function deletePersonalPrayer(id) {
      const item = STATE.personalPrayers.find((p) => p.id === id);
      if (!item) return;
      const isEn = STATE.lang === 'en';
      const label = item.title || (isEn ? 'this prayer' : 'ఈ ప్రార్థన');
      if (!window.confirm(isEn
        ? `Delete "${label}"? This cannot be undone.`
        : `"${label}" ప్రార్థనను తొలగించాలా?`)) return;
      STATE.personalPrayers = STATE.personalPrayers.filter((p) => p.id !== id);
      safeStorageSet('tb_personal_prayers', JSON.stringify(STATE.personalPrayers));
      if (window.CloudSync) window.CloudSync.saveUserPrefs({ personalPrayers: STATE.personalPrayers });
      renderPersonalPrayers();
      showToast(isEn ? 'Prayer deleted' : 'ప్రార్థన తొలగించబడింది');
    }

    function openPrayerCategory(catId, fromPopstate = false) {
      const cat = PRAYER_CATEGORIES.find((c) => c.id === catId);
      if (!cat) return;
      STATE.activePrayerCategory = catId;
      STATE.previousPrayerScreen = 'topics';
      if (!fromPopstate && history && history.pushState && location.hash !== `#prayers/cat/${catId}`) {
        history.pushState({ tab: 'prayers', prayerCat: catId }, '', `#prayers/cat/${catId}`);
      }
      const isEn = STATE.lang === 'en';
      document.getElementById('prayer-screen-categories').classList.add('hidden');
      document.getElementById('prayer-screen-detail').classList.add('hidden');
      document.getElementById('prayer-screen-topics').classList.remove('hidden');
      const list = DAILY_PRAYERS_DATA.filter((p) => p.category === catId);
      renderPrayerTopicsList(list, isEn ? cat.titleEn : cat.titleTe, isEn ? cat.descEn : cat.descTe);
    }

    function handlePrayerSearch(val) {
      const q = (val || '').trim().toLowerCase();
      if (!q) {
        setPrayerSubView('categories');
        return;
      }
      const isEn = STATE.lang === 'en';
      document.getElementById('prayer-screen-categories').classList.add('hidden');
      document.getElementById('prayer-screen-detail').classList.add('hidden');
      document.getElementById('prayer-screen-topics').classList.remove('hidden');
      STATE.previousPrayerScreen = 'search';
      const matches = DAILY_PRAYERS_DATA.filter((p) =>
        p.titleEn.toLowerCase().includes(q) ||
        p.titleTe.toLowerCase().includes(q) ||
        p.descEn.toLowerCase().includes(q) ||
        p.descTe.toLowerCase().includes(q)
      );
      renderPrayerTopicsList(matches, isEn ? 'Search Results' : 'శోధన ఫలితాలు', `"${val}"`);
    }

    function renderPrayerTopicsList(list, title, desc) {
      document.getElementById('topics-header-title').textContent = title;
      document.getElementById('topics-header-desc').textContent = desc;
      document.getElementById('topics-count-badge').textContent = String(list.length);
      const container = document.getElementById('prayer-topics-list');
      const isEn = STATE.lang === 'en';
      if (!list.length) {
        container.innerHTML = `<p class="text-sm text-slate-500 col-span-full text-center py-8">${isEn ? 'No prayers found.' : 'ప్రార్థనలు కనుగొనబడలేదు.'}</p>`;
        return;
      }
      container.innerHTML = list.map((p) => {
        const isFav = (STATE.prayerFavorites || []).includes(p.id);
        return `
          <div onclick="openPrayerDetail('${p.id}')" class="cursor-pointer rounded-2xl bg-white dark:bg-navy-900 p-3 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-gold-500 transition space-y-1">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-2 min-w-0">
                <span class="text-xl shrink-0">${p.icon}</span>
                <div class="min-w-0">
                  <h4 class="font-bold text-sm text-navy-900 dark:text-white truncate">${escapeHtml(isEn ? p.titleEn : p.titleTe)}${isEn ? '' : ` <span class="font-normal text-[11px] text-slate-500 dark:text-slate-400">(${escapeHtml(p.titleEn)})</span>`}</h4>
                </div>
              </div>
              <span class="text-sm shrink-0">${isFav ? '❤️' : '🤍'}</span>
            </div>
            <p class="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">${escapeHtml(isEn ? p.descEn : p.descTe)}</p>
          </div>
        `;
      }).join('');
    }

    function openPrayerOfTheDay() {
      STATE.previousPrayerScreen = 'categories';
      openPrayerDetail(STATE.prayerOfTheDayId);
    }

    function openPrayerDetail(prayerId, fromPopstate = false) {
      stopPrayerAudio();
      const p = DAILY_PRAYERS_DATA.find((x) => x.id === prayerId);
      if (!p) return;
      STATE.activePrayerId = p.id;
      if (!fromPopstate && history && history.pushState && location.hash !== `#prayers/${p.id}`) {
        history.pushState({ tab: 'prayers', prayerId: p.id }, '', `#prayers/${p.id}`);
      }
      const cat = PRAYER_CATEGORIES.find((c) => c.id === p.category);
      const isEn = STATE.prayerLang === 'en';

      document.getElementById('prayer-screen-categories').classList.add('hidden');
      document.getElementById('prayer-screen-topics').classList.add('hidden');
      document.getElementById('prayer-screen-detail').classList.remove('hidden');

      document.getElementById('detail-prayer-icon').textContent = p.icon;
      document.getElementById('detail-prayer-cat').textContent = cat ? (isEn ? cat.titleEn : cat.titleTe) : '';
      document.getElementById('detail-prayer-title').textContent = isEn ? p.titleEn : p.titleTe;
      document.getElementById('detail-prayer-subtitle').textContent = isEn ? '' : p.titleEn;
      document.getElementById('detail-prayer-desc').textContent = isEn ? p.descEn : p.descTe;
      document.getElementById('detail-prayer-reflection').textContent = isEn ? p.reflectionEn : p.reflectionTe;

      const isFav = (STATE.prayerFavorites || []).includes(p.id);
      document.getElementById('detail-fav-btn').textContent = isFav ? (isEn ? '❤️ Saved' : '❤️ సేవ్ అయింది') : (isEn ? '🤍 Save' : '🤍 సేవ్');

      document.getElementById('prayer-lang-te').className = !isEn ? 'px-2.5 py-1 rounded-lg bg-navy-900 text-white' : 'px-2.5 py-1 rounded-lg text-slate-600 dark:text-slate-300';
      document.getElementById('prayer-lang-en').className = isEn ? 'px-2.5 py-1 rounded-lg bg-navy-900 text-white' : 'px-2.5 py-1 rounded-lg text-slate-600 dark:text-slate-300';

      const bodyText = isEn ? p.prayerEn : p.prayerTe;
      const sentences = bodyText.split(/(?<=[.!?])\s+/).filter(Boolean);
      document.getElementById('detail-prayer-body').innerHTML = sentences
        .map((s, idx) => `<span id="prayer-sent-${idx}" class="inline transition-colors rounded px-0.5">${escapeHtml(s)} </span>`)
        .join('');

      document.getElementById('detail-prayer-verses').innerHTML = (p.verses || []).map((v) => {
        let label = v.ref;
        if (isEn && typeof BOOKS_66 !== 'undefined') {
          const bk = BOOKS_66.find((b) => b.id === v.bookId);
          const refNum = (v.ref.match(/\d+[:\-\d]*/) || [String(v.ch)])[0];
          if (bk) label = `${bk.en} ${refNum}`;
        }
        return `
        <button onclick="chooseChapterFromPicker(${v.bookId}, ${v.ch})" class="px-3 py-1.5 rounded-xl bg-gold-100 dark:bg-navy-800 text-navy-900 dark:text-gold-400 text-xs font-bold hover:border-gold-500 border border-gold-500/30">
          📖 ${escapeHtml(label)} →
        </button>
      `;
      }).join('');

      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function backToPrayerCategories() {
      stopPrayerAudio();
      if (history.state && (history.state.prayerCat || history.state.prayerSub)) {
        history.back();
        return;
      }
      setPrayerSubView('categories');
    }

    function backFromPrayerDetail() {
      stopPrayerAudio();
      if (history.state && history.state.prayerId) {
        history.back();
        return;
      }
      if (STATE.previousPrayerScreen === 'topics' && STATE.activePrayerCategory) {
        openPrayerCategory(STATE.activePrayerCategory);
      } else if (STATE.previousPrayerScreen === 'favorites') {
        setPrayerSubView('favorites');
      } else {
        setPrayerSubView('categories');
      }
    }

    function setPrayerLang(lang) {
      STATE.prayerLang = lang === 'en' ? 'en' : 'te';
      if (STATE.activePrayerId) openPrayerDetail(STATE.activePrayerId, true);
    }

    function togglePrayerFavorite(prayerId) {
      if (!prayerId) return;
      const favs = Array.isArray(STATE.prayerFavorites) ? STATE.prayerFavorites : [];
      const idx = favs.indexOf(prayerId);
      if (idx >= 0) favs.splice(idx, 1);
      else favs.push(prayerId);
      STATE.prayerFavorites = favs;
      safeStorageSet('tb_prayer_favs', JSON.stringify(favs));
      updatePrayerFavBadge();
      if (STATE.activePrayerId === prayerId) {
        const isEn = STATE.prayerLang === 'en';
        document.getElementById('detail-fav-btn').textContent = idx < 0 ? (isEn ? '❤️ Saved' : '❤️ సేవ్ అయింది') : (isEn ? '🤍 Save' : '🤍 సేవ్');
      }
      showToast(STATE.lang === 'en'
        ? (idx < 0 ? 'Prayer saved ❤️' : 'Removed from saved')
        : (idx < 0 ? 'ప్రార్థన సేవ్ చేయబడింది ❤️' : 'సేవ్ నుండి తొలగించబడింది'));
    }

    function sharePrayerById(prayerId) {
      const p = DAILY_PRAYERS_DATA.find((x) => x.id === prayerId);
      if (!p) return;
      const isEn = STATE.prayerLang === 'en';
      const title = isEn ? p.titleEn : `${p.titleTe} (${p.titleEn})`;
      const body = isEn ? p.prayerEn : p.prayerTe;
      const appOrigin = (window.location && window.location.origin && window.location.origin.startsWith('http')) ? window.location.origin : 'https://etholybible.vercel.app';
      const msg = `🙏 ${title}\n\n${body}\n\n${appOrigin}/`;
      openShareChoiceModal({
        header: isEn ? '🙏 Daily Prayer' : '🙏 అనుదిన ప్రార్థన',
        text: msg,
        imgText: body,
        ref: title,
        theme: 'photo:cross',
        fileName: 'daily_prayer.png'
      });
    }

    let prayerAudioToken = 0;
    let isPrayerAudioPlaying = false;
    let isPrayerAudioPaused = false;
    let prayerAudioSentIdx = 0;
    let prayerAudioSentences = [];

    function quickPlayPOTD() {
      openPrayerOfTheDay();
      playOrResumePrayerAudio();
    }

    function playOrResumePrayerAudio() {
      if (!('speechSynthesis' in window)) {
        showToast(STATE.lang === 'en' ? 'Audio is not supported in this browser.' : 'ఈ బ్రౌజర్‌లో ఆడియో సదుపాయం లేదు');
        return;
      }
      const p = DAILY_PRAYERS_DATA.find((x) => x.id === STATE.activePrayerId);
      if (!p) return;

      if (isPrayerAudioPlaying && isPrayerAudioPaused) {
        isPrayerAudioPaused = false;
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        } else {
          speakNextPrayerSentence();
        }
        updatePrayerAudioUI();
        return;
      }

      stopPrayerAudio();
      const bodyText = STATE.prayerLang === 'en' ? p.prayerEn : p.prayerTe;
      prayerAudioSentences = bodyText.split(/(?<=[.!?])\s+/).filter(Boolean);
      prayerAudioSentIdx = 0;
      isPrayerAudioPlaying = true;
      isPrayerAudioPaused = false;
      updatePrayerAudioUI();
      speakNextPrayerSentence();
    }

    function speakNextPrayerSentence() {
      if (!isPrayerAudioPlaying || isPrayerAudioPaused || prayerAudioSentIdx >= prayerAudioSentences.length) {
        if (prayerAudioSentIdx >= prayerAudioSentences.length) stopPrayerAudio();
        return;
      }
      document.querySelectorAll('#detail-prayer-body span').forEach((el) => el.classList.remove('bg-gold-100', 'dark:bg-navy-800'));
      const curEl = document.getElementById(`prayer-sent-${prayerAudioSentIdx}`);
      if (curEl) curEl.classList.add('bg-gold-100', 'dark:bg-navy-800');

      const token = ++prayerAudioToken;
      const rawSent = prayerAudioSentences[prayerAudioSentIdx];
      const lang = STATE.prayerLang === 'en' ? 'en' : 'te';
      const spokenText = lang === 'te' ? normalizeTeluguForSpeech(rawSent) : rawSent.trim();
      const utter = new SpeechSynthesisUtterance(spokenText);
      const voice = getBestSpeechVoice(lang, false);
      if (voice) {
        utter.voice = voice;
        utter.lang = voice.lang || (lang === 'en' ? 'en-US' : 'te-IN');
      } else {
        utter.lang = lang === 'en' ? 'en-US' : 'te-IN';
      }
      utter.rate = STATE.audioRate || 1.0;
      utter.pitch = 1.0;
      utter.onend = () => {
        if (token !== prayerAudioToken || !isPrayerAudioPlaying || isPrayerAudioPaused) return;
        prayerAudioSentIdx += 1;
        speakNextPrayerSentence();
      };
      utter.onerror = () => {
        if (token !== prayerAudioToken) return;
        stopPrayerAudio();
      };
      window.speechSynthesis.speak(utter);
    }

    function pausePrayerAudio() {
      if (!isPrayerAudioPlaying || isPrayerAudioPaused) return;
      isPrayerAudioPaused = true;
      if ('speechSynthesis' in window) window.speechSynthesis.pause();
      updatePrayerAudioUI();
    }

    function restartPrayerAudio() {
      stopPrayerAudio();
      playOrResumePrayerAudio();
    }

    function stopPrayerAudio(fromOther = false) {
      if (!fromOther && typeof stopChapterAudio === 'function' && isAudioPlaying) {
        stopChapterAudio(true);
      }
      if (!fromOther && typeof stopTeachingAudio === 'function' && isTeachingAudioPlaying) {
        stopTeachingAudio(true);
      }
      isPrayerAudioPlaying = false;
      isPrayerAudioPaused = false;
      prayerAudioToken += 1;
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      document.querySelectorAll('#detail-prayer-body span').forEach((el) => el.classList.remove('bg-gold-100', 'dark:bg-navy-800'));
      updatePrayerAudioUI();
    }

    function cycleAudioSpeed() {
      const speeds = [0.75, 1.0, 1.25, 1.5];
      const idx = speeds.indexOf(STATE.audioRate);
      STATE.audioRate = speeds[(idx + 1) % speeds.length];
      const btn = document.getElementById('audio-speed-btn');
      if (btn) btn.textContent = `${STATE.audioRate}x`;
      if (isPrayerAudioPlaying && !isPrayerAudioPaused) {
        prayerAudioToken += 1;
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        speakNextPrayerSentence();
      }
    }

    function updatePrayerAudioUI() {
      const btn = document.getElementById('audio-play-btn');
      if (!btn) return;
      if (isPrayerAudioPlaying && !isPrayerAudioPaused) {
        btn.innerHTML = '<span>🔊</span> <span>వినబడుతోంది...</span>';
      } else if (isPrayerAudioPlaying && isPrayerAudioPaused) {
        btn.innerHTML = '<span>▶</span> <span>కొనసాగించు (Resume)</span>';
      } else {
        btn.innerHTML = '<span>▶</span> <span>వినండి (Play)</span>';
      }
    }

    async function renderAppShareBanner() {
      if (document.fonts && document.fonts.ready) {
        try { await document.fonts.ready; } catch (e) {}
      }
      const canvas = document.getElementById('verse-canvas');
      const ctx = canvas.getContext('2d');
      const W = 1200;
      const H = 630;
      canvas.width = W;
      canvas.height = H;

      const drawCard = () => {
        ctx.strokeStyle = '#D4AF37';
        ctx.lineWidth = 4;
        ctx.strokeRect(28, 28, W - 56, H - 56);

        ctx.textAlign = 'center';
        ctx.fillStyle = '#D4AF37';
        ctx.font = 'bold 48px "Noto Serif Telugu", serif';
        ctx.fillText('✝  తెలుగు పరిశుద్ధ బైబిల్  ✝', W / 2, 175);

        ctx.fillStyle = 'rgba(255,255,255,0.92)';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.fillText('Telugu & English Holy Bible', W / 2, 235);

        ctx.strokeStyle = 'rgba(212, 175, 55, 0.5)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(W / 2 - 160, 275);
        ctx.lineTo(W / 2 + 160, 275);
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = '600 32px "Noto Sans Telugu", sans-serif';
        ctx.fillText('ఆడియో, నేటి వాక్యము & ఆఫ్‌లైన్ బైబిల్ పఠనం', W / 2, 350);

        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        ctx.font = '28px Georgia, serif';
        ctx.fillText('Read & Listen Anytime • Even Offline', W / 2, 415);

        ctx.fillStyle = '#FACC15';
        ctx.font = 'bold 26px "Noto Sans Telugu", sans-serif';
        ctx.fillText('etholybible.vercel.app', W / 2, 520);
      };

      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, '#081220');
      grad.addColorStop(1, '#1B3B6B');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      await new Promise((resolve) => {
        const bgImg = new Image();
        bgImg.onload = () => {
          ctx.drawImage(bgImg, 0, 0, W, H);
          ctx.fillStyle = 'rgba(8, 18, 32, 0.68)';
          ctx.fillRect(0, 0, W, H);
          drawCard();
          resolve();
        };
        bgImg.onerror = () => {
          drawCard();
          resolve();
        };
        bgImg.src = './images/sunrise.jpg';
      });
      return canvas;
    }

    async function shareAppLink() {
      const appUrl = (window.location && window.location.origin && window.location.origin.startsWith('http')) ? `${window.location.origin}/` : 'https://etholybible.vercel.app/';
      const msg = `✝️ తెలుగు పరిశుద్ధ బైబిల్ • Telugu Holy Bible\n\nRead & listen in Telugu & English with Daily Verses & Offline mode:\n${appUrl}`;

      try {
        const canvas = await renderAppShareBanner();
        const blob = await new Promise((res) => canvas.toBlob(res, 'image/png'));
        if (blob) {
          const file = new File([blob], 'telugu_holy_bible_app.png', { type: 'image/png' });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({
              files: [file],
              title: 'తెలుగు పరిశుద్ధ బైబిల్ • Telugu Holy Bible',
              text: msg
            });
            return;
          }
        }
      } catch (e) {
        if (e && e.name === 'AbortError') return;
      }

      if (navigator.share) {
        navigator.share({
          title: 'తెలుగు పరిశుద్ధ బైబిల్ • Telugu Holy Bible',
          text: msg,
          url: appUrl
        }).catch((e) => {
          if (!e || e.name !== 'AbortError') {
            window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`, '_blank');
          }
        });
      } else {
        window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`, '_blank');
      }
    }

    // ==================== CLIENT-SIDE TELUGU OCR WORKFLOW ====================
    let ocrSourceImage = null;
    let ocrRotation = 0;
    let tesseractLoadPromise = null;

    function openTeluguOCRModal() {
      const notice = document.getElementById('ocr-offline-notice');
      if (notice) notice.classList.toggle('hidden', navigator.onLine);
      openModal('modal-telugu-ocr');
    }

    function clearOCRModal() {
      ocrSourceImage = null;
      ocrRotation = 0;
      const inp = document.getElementById('ocr-file-input');
      if (inp) inp.value = '';
      document.getElementById('ocr-controls-wrap')?.classList.add('hidden');
      document.getElementById('ocr-progress-wrap')?.classList.add('hidden');
      document.getElementById('ocr-result-wrap')?.classList.add('hidden');
      const resText = document.getElementById('ocr-result-text');
      if (resText) resText.value = '';
    }

    function rotateOCRImage() {
      if (!ocrSourceImage) return;
      ocrRotation = (ocrRotation + 90) % 360;
      reprocessOCRPreview();
    }

    function handleOCRImageSelected(event) {
      const file = event && event.target && event.target.files ? event.target.files[0] : null;
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          ocrSourceImage = img;
          ocrRotation = 0;
          document.getElementById('ocr-controls-wrap').classList.remove('hidden');
          document.getElementById('ocr-result-wrap').classList.add('hidden');
          reprocessOCRPreview();
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    }

    function preprocessImageForTeluguOCR(img, binarize = true) {
      const canvas = document.getElementById('ocr-preview-canvas');
      if (!canvas || !img) return canvas;
      const maxDim = 1600;
      const swapped = ocrRotation === 90 || ocrRotation === 270;
      const srcW = swapped ? img.height : img.width;
      const srcH = swapped ? img.width : img.height;
      const scale = Math.min(1, maxDim / Math.max(srcW, srcH));
      const w = Math.max(1, Math.round(srcW * scale));
      const h = Math.max(1, Math.round(srcH * scale));
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.rotate((ocrRotation * Math.PI) / 180);
      const drawW = swapped ? h : w;
      const drawH = swapped ? w : h;
      ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
      ctx.restore();

      if (!binarize) return canvas;

      const imgData = ctx.getImageData(0, 0, w, h);
      const d = imgData.data;
      const hist = new Uint32Array(256);
      const gray = new Uint8Array(w * h);

      // Grayscale conversion (luminance weights preserve thin Telugu ottulu)
      for (let i = 0, p = 0; i < d.length; i += 4, p++) {
        const g = Math.round(0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]);
        gray[p] = g;
        hist[g]++;
      }

      // Compute Otsu threshold for clean paper-vs-ink separation
      let sum = 0;
      for (let t = 0; t < 256; t++) sum += t * hist[t];
      let sumB = 0;
      let wB = 0;
      let maxVar = 0;
      let threshold = 160;
      const total = w * h;
      for (let t = 0; t < 256; t++) {
        wB += hist[t];
        if (wB === 0) continue;
        const wF = total - wB;
        if (wF === 0) break;
        sumB += t * hist[t];
        const mB = sumB / wB;
        const mF = (sum - sumB) / wF;
        const varBetween = wB * wF * (mB - mF) * (mB - mF);
        if (varBetween > maxVar) {
          maxVar = varBetween;
          threshold = t;
        }
      }

      for (let i = 0, p = 0; i < d.length; i += 4, p++) {
        const v = gray[p] >= threshold ? 255 : 0;
        d[i] = v;
        d[i + 1] = v;
        d[i + 2] = v;
        d[i + 3] = 255;
      }
      ctx.putImageData(imgData, 0, 0);
      return canvas;
    }

    function reprocessOCRPreview() {
      if (!ocrSourceImage) return;
      const binarize = Boolean(document.getElementById('ocr-binarize-toggle')?.checked);
      preprocessImageForTeluguOCR(ocrSourceImage, binarize);
    }

    function loadTesseractScript() {
      if (window.Tesseract) return Promise.resolve(window.Tesseract);
      if (tesseractLoadPromise) return tesseractLoadPromise;
      tesseractLoadPromise = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
        s.onload = () => resolve(window.Tesseract);
        s.onerror = () => {
          tesseractLoadPromise = null;
          reject(new Error('Failed to load OCR library'));
        };
        document.head.appendChild(s);
      });
      return tesseractLoadPromise;
    }

    async function runTeluguOCR() {
      const isEn = STATE.lang === 'en';
      const canvas = document.getElementById('ocr-preview-canvas');
      if (!ocrSourceImage || !canvas) {
        showToast(isEn ? 'Please select an image first' : 'దయచేసి ముందుగా ఫోటోను ఎంచుకోండి');
        return;
      }
      if (!navigator.onLine) {
        document.getElementById('ocr-offline-notice')?.classList.remove('hidden');
        showToast(isEn ? 'OCR requires internet to load language data' : 'OCR మోడల్ కోసం ఇంటర్నెట్ అవసరం');
        return;
      }

      const btn = document.getElementById('btn-run-ocr');
      const progWrap = document.getElementById('ocr-progress-wrap');
      const statusEl = document.getElementById('ocr-status-text');
      const pctEl = document.getElementById('ocr-progress-pct');
      const barEl = document.getElementById('ocr-progress-bar');
      const resWrap = document.getElementById('ocr-result-wrap');
      const langCode = document.getElementById('ocr-lang-select')?.value || 'tel';

      btn.disabled = true;
      progWrap.classList.remove('hidden');
      resWrap.classList.add('hidden');
      statusEl.textContent = isEn ? 'Loading OCR engine...' : 'OCR ఇంజిన్ లోడ్ అవుతోంది...';
      pctEl.textContent = '5%';
      barEl.style.width = '5%';

      try {
        const Tesseract = await loadTesseractScript();
        const result = await Tesseract.recognize(canvas, langCode, {
          logger: (m) => {
            if (typeof m.progress === 'number') {
              const pct = Math.round(m.progress * 100);
              pctEl.textContent = `${pct}%`;
              barEl.style.width = `${pct}%`;
            }
            if (m.status) statusEl.textContent = m.status;
          }
        });

        const rawText = (result && result.data && result.data.text ? result.data.text : '').trim();
        const cleaned = fixTeluguUnicodeOrder(rawText).replace(/\n{3,}/g, '\n\n').trim();
        const conf = Math.round((result && result.data && result.data.confidence) || 0);

        document.getElementById('ocr-result-text').value = cleaned;
        const badge = document.getElementById('ocr-confidence-badge');
        if (!cleaned) {
          badge.textContent = isEn ? 'No text found' : 'వచనం కనిపించలేదు';
          badge.className = 'px-2 py-0.5 rounded-full bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300 font-bold';
          showToast(isEn ? 'No readable text found. Try brighter lighting or toggle B&W filter.' : 'వచనం స్పష్టంగా లేదు. మంచి వెలుతురులో ప్రయత్నించండి.');
        } else if (conf < 60) {
          badge.textContent = `${conf}% (${isEn ? 'Low — review' : 'తక్కువ — సరిచూడండి'})`;
          badge.className = 'px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300 font-bold';
        } else {
          badge.textContent = `${conf}% ${isEn ? 'Confidence' : 'ఖచ్చితత్వం'}`;
          badge.className = 'px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300 font-bold';
        }
        resWrap.classList.remove('hidden');
      } catch (err) {
        console.error('OCR error:', err);
        showToast(isEn ? 'OCR failed — check connection and try again.' : 'OCR విఫలమైంది — ఇంటర్నెట్ తనిఖీ చేసి మళ్ళీ ప్రయత్నించండి.');
      } finally {
        btn.disabled = false;
      }
    }

    function sendOCRTextToSearch() {
      const txt = (document.getElementById('ocr-result-text')?.value || '').replace(/\s+/g, ' ').trim();
      if (!txt) return;
      closeModal('modal-telugu-ocr');
      switchTab('search');
      const inp = document.getElementById('search-input');
      if (inp) {
        inp.value = txt.slice(0, 120);
        performSearch();
      }
    }

    function copyOCRText() {
      const txt = document.getElementById('ocr-result-text')?.value || '';
      if (!txt) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(() => showToast(STATE.lang === 'en' ? 'Copied OCR text 📋' : 'వచనం కాపీ చేయబడింది 📋'));
      }
    }

    function exportUserBackup() {
      const payload = {
        app: 'telugu-holy-bible',
        version: 1,
        exportedAt: new Date().toISOString(),
        bookmarks: STATE.bookmarks || [],
        highlights: STATE.highlights || {},
        history: STATE.history || [],
        readChapters: STATE.readChapters || {},
        prayerFavorites: STATE.prayerFavorites || [],
        storyProgress: getStoryProgress(),
        quizBest: parseInt(localStorage.getItem('tb_quiz_best') || '0', 10),
        prefs: {
          fontSize: STATE.fontSize,
          darkMode: STATE.darkMode,
          lang: STATE.lang,
          bookId: STATE.bookId,
          chapter: STATE.chapter,
          readerVersion: STATE.readerVersion || 'bsi',
          audioSource: STATE.audioSource || 'auto'
        }
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `holy-bible-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast(STATE.lang === 'en' ? 'Backup file downloaded ✅' : 'బ్యాకప్ ఫైల్ డౌన్‌లోడ్ అయింది ✅');
    }

    function importUserBackup(event) {
      const file = event && event.target && event.target.files ? event.target.files[0] : null;
      if (!file) return;
      const isEn = STATE.lang === 'en';
      const reader = new FileReader();
      reader.onload = (e) => {
        const data = safeJsonParse(e.target.result, null);
        if (!data || typeof data !== 'object' || (data.app && data.app !== 'telugu-holy-bible')) {
          showToast(isEn ? 'Invalid backup file' : 'సరైన బ్యాకప్ ఫైల్ కాదు');
          return;
        }
        if (Array.isArray(data.bookmarks)) {
          STATE.bookmarks = data.bookmarks;
          safeStorageSet('tb_bookmarks', JSON.stringify(STATE.bookmarks));
        }
        if (data.highlights && typeof data.highlights === 'object') {
          STATE.highlights = data.highlights;
          safeStorageSet('tb_highlights', JSON.stringify(STATE.highlights));
        }
        if (Array.isArray(data.history)) {
          STATE.history = data.history;
          safeStorageSet('tb_history', JSON.stringify(STATE.history));
        }
        if (data.readChapters && typeof data.readChapters === 'object') {
          STATE.readChapters = data.readChapters;
          safeStorageSet('tb_read_chapters', JSON.stringify(STATE.readChapters));
        }
        if (Array.isArray(data.prayerFavorites)) {
          STATE.prayerFavorites = data.prayerFavorites;
          safeStorageSet('tb_prayer_favs', JSON.stringify(STATE.prayerFavorites));
        }
        if (data.storyProgress && typeof data.storyProgress === 'object') {
          safeStorageSet('tb_story_progress', JSON.stringify(data.storyProgress));
        }
        if (typeof data.quizBest === 'number' && data.quizBest > 0) {
          safeStorageSet('tb_quiz_best', Math.max(parseInt(localStorage.getItem('tb_quiz_best') || '0', 10), data.quizBest));
          if (typeof renderQuizHubBestBadge === 'function') renderQuizHubBestBadge();
          if (typeof renderBibleQuizBestBadge === 'function') renderBibleQuizBestBadge();
        }
        if (data.prefs && typeof data.prefs === 'object') {
          if (typeof data.prefs.fontSize === 'number') setFontSize(data.prefs.fontSize, false);
          if (typeof data.prefs.bookId === 'number') {
            STATE.bookId = data.prefs.bookId;
            safeStorageSet('tb_last_book', STATE.bookId);
          }
          if (typeof data.prefs.chapter === 'number') {
            STATE.chapter = data.prefs.chapter;
            safeStorageSet('tb_last_ch', STATE.chapter);
          }
          if (typeof data.prefs.readerVersion === 'string' && ['bsi', 'irv', 'kjv'].includes(data.prefs.readerVersion)) {
            STATE.readerVersion = data.prefs.readerVersion;
            STATE.irvMode = data.prefs.readerVersion === 'irv';
            safeStorageSet('tb_reader_version', STATE.readerVersion);
            safeStorageSet('tb_irv_mode', String(STATE.irvMode));
            if (typeof updateIrvButtonUI === 'function') updateIrvButtonUI();
          }
          if (typeof data.prefs.audioSource === 'string') {
            STATE.audioSource = (data.prefs.audioSource === 'wordproject' || data.prefs.audioSource === 'tts') ? data.prefs.audioSource : 'auto';
            safeStorageSet('tb_audio_source', STATE.audioSource);
            const srcSel = document.getElementById('audio-source-select');
            if (srcSel) srcSel.value = STATE.audioSource;
          }
        }
        renderBookmarksList();
        renderRecentHistory();
        updateContinueReadingCard();
        updatePrayerFavBadge();
        showToast(isEn ? 'Backup restored successfully ✅' : 'బ్యాకప్ విజయవంతంగా రీస్టోర్ చేయబడింది ✅');
      };
      reader.readAsText(file);
      event.target.value = '';
    }


    // ==================== BIBLE TEACHINGS & LIFE TOPICS HUB ====================
    const TEACHINGS_CATEGORIES = [
      { id: 'all', icon: '📚', te: 'అన్ని బోధలు', en: 'All Topics' },
      { id: 'foundations', icon: '✝️', te: 'విశ్వాస పునాదులు', en: 'Foundations of Faith' },
      { id: 'spiritual-life', icon: '🕊️', te: 'ఆత్మీయ జీవితం', en: 'Spiritual Life & Prayer' },
      { id: 'family-life', icon: '🏡', te: 'కుటుంబం & వివాహం', en: 'Family & Marriage' },
      { id: 'peace-healing', icon: '💛', te: 'మనశ్శాంతి & ఓదార్పు', en: 'Peace & Comfort' },
      { id: 'teens-youth', icon: '🧑‍🎓', te: 'టీనేజర్లు, యౌవనులు', en: 'Teens & Youth' },
      { id: 'science-bible', icon: '🔬', te: 'విజ్ఞాన శాస్త్రం, బైబిలు', en: 'Science & Bible' },
      { id: 'history-bible', icon: '📜', te: 'చరిత్ర, బైబిలు', en: 'History & Bible' },
      { id: 'verses-explained', icon: '💬', te: 'వచనాల వివరణ', en: 'Verses Explained' },
      { id: 'work-wisdom', icon: '💼', te: 'పని, డబ్బు & జ్ఞానం', en: 'Work, Money & Wisdom' },
      { id: 'hope-eternity', icon: '🌅', te: 'నిరీక్షణ & వాగ్దానములు', en: 'Hope & Eternity' }
    ];

    const BIBLE_TEACHINGS_DATA = [
      {
        id: 'gods-love',
        category: 'foundations',
        icon: '❤️',
        questionTe: 'దేవుడు నన్ను నిజంగా ప్రేమిస్తున్నాడా? బైబిల్ ఏమి చెబుతోంది?',
        questionEn: 'Does God truly love me? What does the Bible say?',
        summaryTe: 'దేవుని ప్రేమ షరతులు లేనిది; మన పాపముల నుండి మనలను రక్షించుటకు ఆయన తన కుమారుని అనుగ్రహించెను.',
        summaryEn: 'God’s love is unconditional—He gave His only Son so we could have eternal life.',
        points: [
          {
            headingTe: '1. దేవుని స్వభావమే ప్రేమ',
            headingEn: '1. God’s Very Nature is Love',
            explanationTe: 'దేవుడు కేవలము ప్రేమ చూపించువాడు మాత్రమే కాదు, ఆయనే ప్రేమస్వరూపి. మన బలహీనతలను ఎరిగియుండి కూడా ఆయన మనలను నిత్యప్రేమతో ప్రేమిస్తున్నాడు.',
            explanationEn: 'God does not merely show love; He is love itself, caring for us with an everlasting love.',
            verses: [{ bookId: 62, ch: 4, v: 8, refTe: '1 యోహాను 4:8' }, { bookId: 24, ch: 31, v: 3, refTe: 'యిర్మీయా 31:3' }]
          },
          {
            headingTe: '2. సిలువపై రుజువైన ప్రేమ',
            headingEn: '2. Love Proven on the Cross',
            explanationTe: 'మనము ఇంకను పాపులమై యుండగానే క్రీస్తు మన కొరకు చనిపోవుట ద్వారా దేవుడు తన ప్రేమను స్పష్టముగా రుజువు పరిచెను.',
            explanationEn: 'While we were still sinners, Christ died for us, proving God’s sacrificial love.',
            verses: [{ bookId: 43, ch: 3, v: 16, refTe: 'యోహాను 3:16' }, { bookId: 45, ch: 5, v: 8, refTe: 'రోమీయులకు 5:8' }]
          },
          {
            headingTe: '3. ఏదీ మనలను ఆయన ప్రేమ నుండి ఎడబాపలేదు',
            headingEn: '3. Nothing Can Separate Us from His Love',
            explanationTe: 'శ్రమయైనా, బాధయైనా, మరణమైనా క్రీస్తు యేసునందలి దేవుని ప్రేమ నుండి మనలను ఎన్నటికీ వేరు చేయలేదు.',
            explanationEn: 'Neither hardship, fear, nor anything in creation can separate us from God’s love in Christ.',
            verses: [{ bookId: 45, ch: 8, v: 38, refTe: 'రోమీయులకు 8:38-39' }]
          }
        ],
        actionStepTe: 'ఈరోజు ప్రార్థనలో "ప్రభువా, నీ అపారమైన ప్రేమను నేను విశ్వసిస్తున్నాను" అని కృతజ్ఞతలు చెప్పండి.',
        actionStepEn: 'Pause today and thank God personally for His unconditional love in Christ.',
        prayerTe: 'ప్రేమగల తండ్రీ, నా బలహీనతలను ఎరిగియుండి కూడా నన్ను ప్రేమించి యేసు క్రీస్తు ద్వారా రక్షణ అనుగ్రహించినందుకు వందనములు. ఆమేన్.',
        prayerEn: 'Loving Father, thank You for loving me unconditionally and sending Jesus to save me. Amen.'
      },
      {
        id: 'salvation-jesus',
        category: 'foundations',
        icon: '✝️',
        questionTe: 'రక్షణ మరియు పాపక్షమాపణ ఎలా పొందాలి?',
        questionEn: 'How can a person receive salvation and forgiveness of sins?',
        summaryTe: 'మన స్వంత క్రియల వలన కాదు, యేసు క్రీస్తు నందు విశ్వాసముంచుట ద్వారా దేవుని కృప వలన రక్షణ కలుగును.',
        summaryEn: 'Salvation is a free gift of God’s grace received through faith in Jesus Christ.',
        points: [
          {
            headingTe: '1. అందరూ పాపము చేసి దేవుని మహిమను కోల్పోయిరి',
            headingEn: '1. All Have Sinned and Need a Savior',
            explanationTe: 'మానవులందరూ పాపము వలన దేవునికి దూరమైరి; మన స్వంత మంచి క్రియలు పాపపు రుణమును తీర్చలేవు.',
            explanationEn: 'Every human being has fallen short of God’s standard and cannot earn heaven by good deeds alone.',
            explanationTe: 'యేసు క్రీస్తు మన పాపముల కొరకు సిలువపై రక్తము కార్చి మరణించి, మూడవ దినమున తిరిగి లేచెను.',
            explanationEn: 'Jesus paid the full penalty for our sins on the cross and rose victorious over death.',
            verses: [{ bookId: 43, ch: 14, v: 6, refTe: 'యోహాను 14:6' }, { bookId: 44, ch: 4, v: 12, refTe: 'అపొస్తలుల కార్యములు 4:12' }]
          },
          {
            headingTe: '3. విశ్వాసముతో అంగీకరించుట',
            headingEn: '3. Receiving Salvation by Faith',
            explanationTe: 'పశ్చాత్తాపముతో యేసు ప్రభువును హృదయములో అంగీకరించు ప్రతివారికి నిత్యజీవము ఉచితముగా అనుగ్రహించబడును.',
            explanationEn: 'Whoever repents and trusts in Jesus as Lord receives forgiveness and eternal life.',
            verses: [{ bookId: 49, ch: 2, v: 8, refTe: 'ఎఫెసీయులకు 2:8-9' }, { bookId: 45, ch: 10, v: 9, refTe: 'రోమీయులకు 10:9' }]
          }
        ],
        actionStepTe: 'మీ పాపములను ఒప్పుకొని, యేసు క్రీస్తును మీ వ్యక్తిగత రక్షకునిగా హృదయపూర్వకముగా ఆహ్వానించండి.',
        actionStepEn: 'Confess your sins honestly and invite Jesus Christ to be Lord and Savior of your life.',
        prayerTe: 'ప్రభువైన యేసయ్యా, నా పాపములను క్షమించి, నా హృదయములోనికి రండి. మిమ్మును నా రక్షకునిగా అంగీకరిస్తున్నాను. ఆమేన్.',
        prayerEn: 'Lord Jesus, forgive my sins, cleanse my heart, and be my Lord and Savior forever. Amen.'
      },
      {
        id: 'holy-spirit',
        category: 'foundations',
        icon: '🔥',
        questionTe: 'పరిశుద్ధాత్మ ఎవరు? విశ్వాసి జీవితములో ఆయన పాత్ర ఏమిటి?',
        questionEn: 'Who is the Holy Spirit and how does He help believers?',
        summaryTe: 'పరిశుద్ధాత్మ దేవుడు మనకు ఆదరణకర్తగా, సత్యములో నడిపించు బోధకునిగా నిత్యము మనతో నివసించును.',
        summaryEn: 'The Holy Spirit is God’s indwelling Comforter, Teacher, and source of spiritual strength.',
        points: [
          {
            headingTe: '1. ఆదరణకర్త మరియు సహాయకుడు',
            headingEn: '1. Our Comforter and Advocate',
            explanationTe: 'యేసు ప్రభువు పరలోకమునకు ఆరోహణమగుటకు ముందు మనలను అనాథలుగా విడిచిపెట్టక పరిశుద్ధాత్మను పంపెదనని వాగ్దానమిచ్చెను.',
            explanationEn: 'Jesus promised the Holy Spirit to remain with believers forever as our Helper and Comforter.',
            verses: [{ bookId: 43, ch: 14, v: 16, refTe: 'యోహాను 14:16' }, { bookId: 43, ch: 14, v: 26, refTe: 'యోహాను 14:26' }]
          },
          {
            headingTe: '2. సాక్ష్యమిచ్చుటకు శక్తినిచ్చును',
            headingEn: '2. Power for Daily Witness',
            explanationTe: 'పరిశుద్ధాత్మ మనపైకి వచ్చినప్పుడు భయము తొలగి, క్రీస్తు కొరకు ధైర్యముగా జీవించు శక్తి లభించును.',
            explanationEn: 'The Spirit empowers believers with boldness and strength to live for Christ.',
            verses: [{ bookId: 44, ch: 1, v: 8, refTe: 'అపొస్తలుల కార్యములు 1:8' }]
          },
          {
            headingTe: '3. ఆత్మఫలమును ఫలింపజేయును',
            headingEn: '3. Producing Christlike Character',
            explanationTe: 'ప్రేమ, ఆనందము, సమాధానము, దీర్ఘశాంతము అను ఆత్మఫలములు పరిశుద్ధాత్మ ద్వారా మనలో వృద్ధి చెందును.',
            explanationEn: 'He transforms our character from the inside out with love, joy, peace, and self-control.',
            verses: [{ bookId: 48, ch: 5, v: 22, refTe: 'గలతీయులకు 5:22-23' }]
          }
        ],
        actionStepTe: 'ప్రతిరోజూ బైబిల్ చదువుటకు ముందు "పరిశుద్ధాత్ముడా, ఈ వాక్యమును నాకు బోధించండి" అని ప్రార్థించండి.',
        actionStepEn: 'Before reading Scripture today, ask the Holy Spirit to open your spiritual understanding.',
        prayerTe: 'పరిశుద్ధాత్మ దేవా, నా హృదయములో నివసించి, సత్యమార్గములో నన్ను నడిపించి, ఆత్మఫలములతో నింపండి. ఆమేన్.',
        prayerEn: 'Holy Spirit, fill my heart, teach me God’s truth, and produce Your fruit in my life. Amen.'
      },
      {
        id: 'power-of-bible',
        category: 'foundations',
        icon: '📖',
        questionTe: 'ప్రతిరోజూ బైబిల్ ఎందుకు చదవాలి? దాని శక్తి ఏమిటి?',
        questionEn: 'Why should we read the Bible daily? What is its power?',
        summaryTe: 'దేవుని వాక్యము సజీవమైనది; అది మన జీవిత మార్గమునకు వెలుగును, ఆత్మకు పోషణను ఇచ్చును.',
        summaryEn: 'God’s Word is living and active—it lights our path and nourishes our soul.',
        points: [
          {
            headingTe: '1. దైవావేశము వలన కలిగిన లేఖనములు',
            headingEn: '1. Inspired by God for Our Guidance',
            explanationTe: 'ప్రతి లేఖనము దేవుని ఆత్మ వలన కలిగినదై ఉపదేశించుటకును, తప్పు దిద్దుటకును, నీతియందు శిక్ష చేయుటకును ప్రయోజనకరమై యున్నది.',
            explanationEn: 'Scripture is God-breathed and equips us thoroughly for every good work.',
            verses: [{ bookId: 55, ch: 3, v: 16, refTe: '2 తిమోతికి 3:16-17' }]
          },
          {
            headingTe: '2. పాదములకు దీపము, త్రోవకు వెలుగు',
            headingEn: '2. A Lamp to Our Feet',
            explanationTe: 'చీకటి లోకములో తప్పుడు నిర్ణయములు తీసుకొనకుండా దేవుని వాక్యము మనకు స్పష్టమైన వెలుగును చూపును.',
            explanationEn: 'God’s Word illuminates our daily choices so we do not stumble in spiritual darkness.',
            verses: [{ bookId: 19, ch: 119, v: 105, refTe: 'కీర్తనలు 119:105' }, { bookId: 19, ch: 119, v: 11, refTe: 'కీర్తనలు 119:11' }]
          }
        ],
        actionStepTe: 'రోజుకు కనీసం ఒక అధ్యాయము చదివి, అందులో మీకు నచ్చిన ఒక వాక్యమును బుక్‌మార్క్ చేయండి.',
        actionStepEn: 'Read at least one chapter today and bookmark one verse that speaks to your heart.',
        prayerTe: 'తండ్రీ, నీ వాక్యము పట్ల నాకు ఆకలిదప్పులు కలిగించి, ప్రతిరోజూ నీ స్వరమును విను కృపను అనుగ్రహించండి. ఆమేన్.',
        prayerEn: 'Father, give me a hunger for Your Word so I may hear Your voice every single day. Amen.'
      },
      {
        id: 'how-to-pray',
        category: 'spiritual-life',
        icon: '🙏',
        questionTe: 'దేవునికి ఇష్టమైన రీతిలో ప్రార్థన ఎలా చేయాలి?',
        questionEn: 'How should we pray in a way that pleases God?',
        summaryTe: 'ప్రార్థన అనగా పరలోకపు తండ్రితో హృదయపూర్వకముగా మాట్లాడుట; విశ్వాసముతో, కృతజ్ఞతతో ప్రార్థించాలి.',
        summaryEn: 'Prayer is honest conversation with our Heavenly Father—marked by faith, humility, and gratitude.',
        points: [
          {
            headingTe: '1. ఆడంబరము లేకుండా హృదయపూర్వకముగా',
            headingEn: '1. Sincerely from the Heart, Not for Show',
            explanationTe: 'ప్రజలకు కనబడవలెనని కాదు, రహస్యమందు చూచు తండ్రికి మన హృదయమును కుమ్మరించాలి.',
            explanationEn: 'Jesus taught us to pray privately and sincerely rather than using empty repetition.',
            verses: [{ bookId: 40, ch: 6, v: 6, refTe: 'మత్తయి 6:6-7' }]
          },
          {
            headingTe: '2. కృతజ్ఞతతో కూడిన విజ్ఞాపన',
            headingEn: '2. Bringing Requests with Thanksgiving',
            explanationTe: 'దేనిని గూర్చియు చింతపడక, ప్రతి విషయములో ప్రార్థన విజ్ఞాపనముల చేత కృతజ్ఞతాపూర్వకముగా మన మనవులను దేవునికి తెలియజేయాలి.',
            explanationEn: 'Present every worry to God with a thankful heart, trusting His wise answer.',
            verses: [{ bookId: 50, ch: 4, v: 6, refTe: 'ఫిలిప్పీయులకు 4:6' }, { bookId: 62, ch: 5, v: 14, refTe: '1 యోహాను 5:14' }]
          }
        ],
        actionStepTe: 'స్తుతి (Adoration), క్షమాపణ (Confession), కృతజ్ఞత (Thanksgiving), విజ్ఞాపన (Supplication) అను 4 అంశములతో నేడు 5 నిమిషాలు ప్రార్థించండి.',
        actionStepEn: 'Spend 5 minutes praying through Praise, Confession, Thanksgiving, and Requests today.',
        prayerTe: 'ప్రభువా, శిష్యులకు నేర్పినట్లుగా నాకును విశ్వాసముతో, నీ చిత్తానుసారముగా ప్రార్థించుట నేర్పించండి. ఆమేన్.',
        prayerEn: 'Lord, teach me to pray with faith, humility, and alignment with Your perfect will. Amen.'
      },
      {
        id: 'forgiving-others',
        category: 'spiritual-life',
        icon: '🕊️',
        questionTe: 'మనలను బాధపెట్టిన వారిని క్షమించటం ఎందుకు అవసరం?',
        questionEn: 'Why must we forgive those who hurt us?',
        summaryTe: 'క్రీస్తు మన పాపములను క్షమించినట్లుగా ఇతరులను క్షమించుట ద్వారా మన హృదయములో చేదుభావము తొలగి శాంతి కలుగును.',
        summaryEn: 'Forgiving others frees our heart from bitterness and reflects the mercy Christ showed us.',
        points: [
          {
            headingTe: '1. క్రీస్తు క్షమించినట్లు క్షమించుట',
            headingEn: '1. Forgiving Just as Christ Forgave Us',
            explanationTe: 'ఒకని యెడల ఒకడు దయగలిగి కరుణాహృదయులై క్రీస్తునందు దేవుడు మిమ్మును క్షమించిన ప్రకారము మీరును ఒకరినొకరు క్షమించుడి.',
            explanationEn: 'We forgive not because the other person deserves it, but because God forgave us in Christ.',
            verses: [{ bookId: 49, ch: 4, v: 32, refTe: 'ఎఫెసీయులకు 4:32' }, { bookId: 51, ch: 3, v: 13, refTe: 'కొలొస్సయులకు 3:13' }]
          },
          {
            headingTe: '2. క్షమాపణ మన ఆత్మకు విడుదల',
            headingEn: '2. Forgiveness Releases Our Own Soul',
            explanationTe: 'కోపమును, పగను మనస్సులో ఉంచుకొనుట వలన మన సమాధానమే నశించును; క్షమించుట ద్వారా దేవుని ఆశీర్వాదము పొందుదుము.',
            explanationEn: 'Holding onto resentment harms our own spiritual peace and blocks fellowship with God.',
            verses: [{ bookId: 41, ch: 11, v: 25, refTe: 'మార్కు 11:25' }]
          }
        ],
        actionStepTe: 'మిమ్మును బాధపెట్టిన ఒక వ్యక్తి పేరును దేవుని సన్నిధిలో ఉంచి, వారిని క్షమించి ఆశీర్వదించమని ప్రార్థించండి.',
        actionStepEn: 'Name one person who hurt you in prayer today and ask God to bless them as you release the offense.',
        prayerTe: 'తండ్రీ, నా స్వశక్తితో క్షమించలేని వారిని నీ కృపతో హృదయపూర్వకముగా క్షమించుటకు నాకు బలము దయచేయండి. ఆమేన్.',
        prayerEn: 'Father, grant me Your grace to forgive from my heart everyone who has wounded me. Amen.'
      },
      {
        id: 'walking-by-faith',
        category: 'spiritual-life',
        icon: '⛰️',
        questionTe: 'కష్టసమయములలో విశ్వాసముతో ఎలా నిలబడాలి?',
        questionEn: 'How can we stand strong in faith during hard trials?',
        summaryTe: 'విశ్వాసము అనగా నిరీక్షింపబడు వాటి యొక్క నిజస్వరూపము; శ్రమలు మన విశ్వాసమును బంగారమువలె శుద్ధి చేయును.',
        summaryEn: 'Faith trusts God’s unseen promises; trials refine our faith like pure gold.',
        points: [
          {
            headingTe: '1. కంటిచూపు వలన కాక విశ్వాసము వలన నడుచుట',
            headingEn: '1. Walking by Faith, Not by Sight',
            explanationTe: 'కనిపించు పరిస్థితులు ప్రతికూలముగా ఉన్నప్పటికీ, దేవుని వాగ్దానములు ఎన్నటికీ తప్పిపోవని నమ్ముటయే విశ్వాసము.',
            explanationEn: 'True faith anchors itself in God’s unchanging character rather than temporary circumstances.',
            verses: [{ bookId: 58, ch: 11, v: 1, refTe: 'హెబ్రీయులకు 11:1' }, { bookId: 47, ch: 5, v: 7, refTe: '2 కొరింథీయులకు 5:7' }]
          },
          {
            headingTe: '2. శ్రమల ద్వారా ఓర్పు కలుగును',
            headingEn: '2. Trials Produce Perseverance',
            explanationTe: 'విశ్వాసమునకు కలుగు పరీక్ష ఓర్పును పుట్టించునని ఎరిగి శ్రమలలో కూడా ఆనందించాలి.',
            explanationEn: 'Testing of our faith develops endurance and spiritual maturity.',
            verses: [{ bookId: 59, ch: 1, v: 2, refTe: 'యాకోబు 1:2-4' }]
          }
        ],
        actionStepTe: 'మీరు ఎదుర్కొంటున్న ఒక సమస్య పక్కన దేవుని వాగ్దాన వాక్యమును వ్రాసి ప్రతిరోజూ చదవండి.',
        actionStepEn: 'Write down one Scripture promise next to a current challenge and declare it in prayer.',
        prayerTe: 'యేసయ్యా, నా కంటికి కనిపించు భయముల కంటే నీ వాగ్దానములను ఎక్కువగా నమ్ము స్థిరమైన విశ్వాసమును నాకు అనుగ్రహించండి. ఆమేన్.',
        prayerEn: 'Jesus, strengthen my faith to trust Your promises above everything my eyes see. Amen.'
      },
      {
        id: 'overcoming-temptation',
        category: 'spiritual-life',
        icon: '🛡️',
        questionTe: 'పాపపు శోధనలను ఎలా జయించాలి?',
        questionEn: 'How can a believer overcome temptation?',
        summaryTe: 'శోధన కలిగినప్పుడు దేవుడు తప్పించుకొను మార్గమును సిద్ధపరచును; వాక్యము మరియు ప్రార్థన ద్వారా విజయము పొందగలము.',
        summaryEn: 'God always provides a way of escape; Scripture and watchful prayer bring victory.',
        points: [
          {
            headingTe: '1. దేవుడు తప్పించుకొను మార్గము కలుగజేయును',
            headingEn: '1. God Provides a Way of Escape',
            explanationTe: 'సాధారణముగా మనుష్యులకు కలుగు శోధన తప్ప మరి ఏదియు మీకు సంభవింపలేదు; శోధనతో పాటు తప్పించుకొను మార్గమును దేవుడు కలుగజేయును.',
            explanationEn: 'No temptation is irresistible when we look for the escape route God provides.',
            verses: [{ bookId: 46, ch: 10, v: 13, refTe: '1 కొరింథీయులకు 10:13' }]
          },
          {
            headingTe: '2. దేవునికి లోబడి అపవాదిని ఎదిరించుట',
            headingEn: '2. Submit to God and Resist the Devil',
            explanationTe: 'హృదయములో దేవుని వాక్యమును ఉంచుకొని ప్రార్థనలో మెలకువగా ఉన్నప్పుడు శత్రువు పారిపోవును.',
            verses: [{ bookId: 49, ch: 5, v: 25, refTe: 'ఎఫెసీయులకు 5:25' }, { bookId: 60, ch: 3, v: 7, refTe: '1 పేతురు 3:7' }]
          }
        ],
        actionStepTe: 'ఈరోజు మీ జీవిత భాగస్వామితో కలిసి 2 నిమిషాలు చేతులు పట్టుకొని కుటుంబ క్షేమము కొరకు ప్రార్థించండి.',
        actionStepEn: 'Hold hands with your spouse today and pray together for two minutes.',
        prayerTe: 'తండ్రీ, మా వివాహ బంధములో క్రీస్తు ప్రేమను, ఓర్పును, ఐక్యతను నింపి మా గృహమును ఆశీర్వదించండి. ఆమేన్.',
        prayerEn: 'Father, fill our marriage with Christ’s patience, selfless love, and lasting unity. Amen.'
      },
      {
        id: 'parenting-godly-children',
        category: 'family-life',
        icon: '👶',
        questionTe: 'పిల్లలను దైవభక్తిలో మరియు మంచి నడవడికలో ఎలా పెంచాలి?',
        questionEn: 'How can parents raise children in faith and godly character?',
        summaryTe: 'బాల్యము నుండే పిల్లలకు దేవుని వాక్యమును ప్రేమతో నేర్పిస్తూ, తల్లిదండ్రులు ఆదర్శముగా జీవించాలి.',
        summaryEn: 'Teach children God’s Word early with gentleness and model Christlike love at home.',
        points: [
          {
            headingTe: '1. నడువవలసిన త్రోవను నేర్పుట',
            headingEn: '1. Training a Child in the Way They Should Go',
            explanationTe: 'బాలుడు నడువవలసిన త్రోవను వానికి నేర్పుము; వాడు పెద్దవాడైనప్పుడు దాని నుండి తొలగిపోడు.',
            explanationEn: 'Early spiritual training plants lifelong roots of wisdom and faith.',
            verses: [{ bookId: 20, ch: 22, v: 6, refTe: 'సామెతలు 22:6' }, { bookId: 5, ch: 6, v: 6, refTe: 'ద్వితీయోపదేశకాండము 6:6-7' }]
          },
          {
            headingTe: '2. కోపము రేపక ప్రభువు యొక్క శిక్షలో పెంచుట',
            headingEn: '2. Nurturing Without Provoking Anger',
            explanationTe: 'తల్లిదండ్రులు తమ పిల్లలకు కోపము పుట్టింపక ప్రభువు యొక్క శిక్షలోను బోధలోను వారిని పెంచాలి.',
            explanationEn: 'Discipline paired with warmth, encouragement, and prayer shapes resilient hearts.',
            verses: [{ bookId: 49, ch: 6, v: 4, refTe: 'ఎఫెసీయులకు 6:4' }]
          }
        ],
        actionStepTe: 'ఈ రాత్రి మీ పిల్లలకు ఒక చిన్న బైబిల్ కథ చెప్పి, వారి తలపై చేయి ఉంచి ఆశీర్వాద ప్రార్థన చేయండి.',
        actionStepEn: 'Share a short Bible story with your children tonight and pray a blessing over them.',
        prayerTe: 'యేసయ్యా, మా పిల్లలకు జ్ఞానమును, మంచి స్నేహితులను, బాల్యము నుండే నీ యందలి భయభక్తులను అనుగ్రహించండి. ఆమేన్.',
        prayerEn: 'Jesus, bless our children with wisdom, godly friends, and a lifelong love for You. Amen.'
      },
      {
        id: 'honoring-parents',
        category: 'family-life',
        icon: '🙏',
        questionTe: 'తల్లిదండ్రులను గౌరవించుట గురించి బైబిల్ ఏమి బోధిస్తోంది?',
        questionEn: 'What does the Bible teach about honoring parents and elders?',
        summaryTe: 'తల్లిదండ్రులను సన్మానించుట వాగ్దానముతో కూడిన మొదటి ఆజ్ఞ; వృద్ధాప్యములో వారిని ప్రేమతో ఆదరించాలి.',
        summaryEn: 'Honoring parents is the first commandment with a promise, especially caring for them in old age.',
        points: [
          {
            headingTe: '1. వాగ్దానముతో కూడిన ఆజ్ఞ',
            headingEn: '1. The Commandment with a Promise',
            explanationTe: 'నీవు దీర్ఘాయుష్మంతుడవై భూమి మీద క్షేమముగా ఉండునట్లు నీ తండ్రిని నీ తల్లిని సన్మానించుము.',
            explanationEn: 'Honoring father and mother brings God’s blessing and well-being.',
            verses: [{ bookId: 49, ch: 6, v: 2, refTe: 'ఎఫెసీయులకు 6:2-3' }, { bookId: 2, ch: 20, v: 12, refTe: 'నిర్గమకాండము 20:12' }]
          },
          {
            headingTe: '2. వృద్ధాప్యములో ఆదరించుట',
            headingEn: '2. Caring for Parents in Their Later Years',
            explanationTe: 'తల్లిదండ్రులు ముసలివారైనప్పుడు వారిని తృణీకరింపక ప్రేమతో వారి అవసరతలు తీర్చుట దేవుని దృష్టికి అంగీకారము.',
            explanationEn: 'Caring practically and affectionately for aging parents pleases God.',
            verses: [{ bookId: 20, ch: 23, v: 22, refTe: 'సామెతలు 23:22' }, { bookId: 54, ch: 5, v: 4, refTe: '1 తిమోతికి 5:4' }]
          }
        ],
        actionStepTe: 'ఈరోజు మీ తల్లిదండ్రులతో లేదా ఇంటిలోని పెద్దవారితో ప్రేమగా మాట్లాడి వారి క్షేమము విచారించండి.',
        actionStepEn: 'Call or visit your parents or elders today to encourage them and ask how you can help.',
        prayerTe: 'తండ్రీ, మా తల్లిదండ్రులను మంచి ఆరోగ్యముతో దీవించి, వారిని ప్రేమతో గౌరవించు హృదయమును మాకు అనుగ్రహించండి. ఆమేన్.',
        prayerEn: 'Father, bless our parents with health and peace, and help us honor them with love. Amen.'
      },
      {
        id: 'family-unity',
        category: 'family-life',
        icon: '🏡',
        questionTe: 'కుటుంబములో ఐక్యత మరియు సమాధానము ఎలా నిలుస్తుంది?',
        questionEn: 'How can a family maintain peace and unity at home?',
        summaryTe: 'సహోదరులు ఐక్యత కలిగి నివసించుట ఎంతో మేలు; దీనమనస్సు, ఓర్పు మరియు కలిసి ప్రార్థించుట ద్వారా ఐక్యత నిలుచును.',
        summaryEn: 'Humility, gentle words, and daily family prayer preserve harmony in the home.',
        points: [
          {
            headingTe: '1. ఐక్యత గల చోట దేవుని ఆశీర్వాదము',
            headingEn: '1. God Commands Blessing Where Unity Lives',
            explanationTe: 'సహోదరులు ఐక్యత కలిగి నివసించుట ఎంత మేలు! అక్కడ యెహోవా ఆశీర్వాదమును శాశ్వత జీవమును ఆజ్ఞాపించియున్నాడు.',
            explanationEn: 'Where family members dwell in harmony, God pours out His blessing.',
            verses: [{ bookId: 19, ch: 133, v: 1, refTe: 'కీర్తనలు 133:1-3' }]
          },
          {
            headingTe: '2. మృదువైన మాట క్రోధమును చల్లార్చును',
            headingEn: '2. Gentle Words Turn Away Wrath',
            explanationTe: 'కోపము వచ్చినప్పుడు కఠినమైన మాటలు కాక మృదువైన సమాధానము చెప్పుట వలన గృహశాంతి కాపాడబడును.',
            explanationEn: 'Responding with patience and kindness defuses conflict before it grows.',
            verses: [{ bookId: 20, ch: 15, v: 1, refTe: 'సామెతలు 15:1' }]
          }
        ],
        actionStepTe: 'ఈరోజు సాయంత్రము కుటుంబ సభ్యులందరూ కలిసి కనీసం 5 నిమిషాలు ఒకే మనస్సుతో ప్రార్థించండి.',
        actionStepEn: 'Gather your family for five minutes of shared evening prayer and thanksgiving.',
        prayerTe: 'సమాధానకర్తయైన దేవా, మా గృహములో ప్రతి అపార్థమును తొలగించి, ఐక్యతను ఆనందమును నింపండి. ఆమేన్.',
        prayerEn: 'God of Peace, remove every division from our home and unite us in Your love. Amen.'
      },
      {
        id: 'overcoming-anxiety',
        category: 'peace-healing',
        icon: '💛',
        questionTe: 'ఆందోళన మరియు భయము కలిగినప్పుడు బైబిల్ ఏమి బోధిస్తోంది?',
        questionEn: 'What does the Bible teach when we feel anxious or afraid?',
        summaryTe: 'మీ చింతయావత్తు దేవునిపై వేయుడి, ఆయన మిమ్మును గూర్చి చింతించుచున్నాడు; దేవుని సమాధానము మన హృదయమును కాపాడును.',
        summaryEn: 'Cast every anxiety on God because He cares for you; His peace guards your heart.',
        points: [
          {
            headingTe: '1. భయపడకుము నేను నీకు తోడైయున్నాను',
            headingEn: '1. Do Not Fear, For I Am With You',
            explanationTe: 'నీవు భయపడకుము నేను నీకు తోడైయున్నాను, దిగులుపడకుము నేను నీ దేవుడనై యున్నాను అని దేవుడు అభయమిస్తున్నాడు.',
            explanationEn: 'God promises His personal presence, strength, and upholding hand in every fearful situation.',
            verses: [{ bookId: 23, ch: 41, v: 10, refTe: 'యెషయా 41:10' }, { bookId: 60, ch: 5, v: 7, refTe: '1 పేతురు 5:7' }]
          },
          {
            headingTe: '2. సమస్త జ్ఞానమునకు మించిన దేవుని సమాధానము',
            headingEn: '2. Peace That Surpasses Understanding',
            explanationTe: 'చింతించుటకు బదులు ప్రార్థన ద్వారా మన అవసరతలను దేవునికి చెప్పినప్పుడు ఆయన సమాధానము మన హృదయమునకు కావలి కాయును.',
            explanationEn: 'Replacing worry with thankful prayer invites God’s supernatural calm into our minds.',
            verses: [{ bookId: 50, ch: 4, v: 6, refTe: 'ఫిలిప్పీయులకు 4:6-7' }, { bookId: 43, ch: 14, v: 27, refTe: 'యోహాను 14:27' }]
          }
        ],
        actionStepTe: 'మిమ్మును భయపెడుతున్న విషయమును ప్రార్థనలో దేవుని చేతులకు అప్పగించి, యెషయా 41:10ను 3 సార్లు ధ్యానించండి.',
        actionStepEn: 'Surrender your biggest worry to God in prayer and meditate on Isaiah 41:10 three times.',
        prayerTe: 'సమాధానకర్తయైన ప్రభువా, నా మనస్సులోని భయము ఆందోళన తొలగించి, నీ దివ్య శాంతితో నన్ను నింపండి. ఆమేన్.',
        prayerEn: 'Prince of Peace, calm every storm in my mind and fill me with Your unshakable peace. Amen.'
      },
      {
        id: 'comfort-in-sorrow',
        category: 'peace-healing',
        icon: '🕯️',
        questionTe: 'దుఃఖము మరియు ఒంటరితనములో దేవుడు ఎలా ఆదరిస్తాడు?',
        questionEn: 'How does God comfort us in grief, sorrow, and loneliness?',
        summaryTe: 'విరిగిన హృదయము గలవారికి యెహోవా ఆసన్నుడు; ఆయన మన ప్రతి కన్నీటి బొట్టును తుడిచి ఓదార్చును.',
        summaryEn: 'The Lord is close to the brokenhearted and comforts us in every sorrow.',
        points: [
          {
            headingTe: '1. విరిగిన హృదయము గలవారికి సమీపముగా ఉండును',
            headingEn: '1. Close to the Brokenhearted',
            explanationTe: 'మనము ఒంటరిగా ఏడ్చుచున్నప్పుడు కూడా దేవుడు మనకు ఎంతో దగ్గరగా ఉండి మన వేదనను అర్థము చేసుకొనును.',
            explanationEn: 'God never abandons us in grief; He draws nearest when our heart is crushed.',
            verses: [{ bookId: 19, ch: 34, v: 18, refTe: 'కీర్తనలు 34:18' }, { bookId: 40, ch: 5, v: 4, refTe: 'మత్తయి 5:4' }]
          },
          {
            headingTe: '2. సమస్తమైన ఆదరణను అనుగ్రహించు దేవుడు',
            headingEn: '2. The Father of Compassion and Comfort',
            explanationTe: 'మన శ్రమలన్నిటిలో దేవుడు మనలను ఆదరించి, ఇతరులను ఆదరించు శక్తిని కూడా మనకు అనుగ్రహించును.',
            explanationEn: 'God comforts us in every trouble so we can also comfort others.',
            verses: [{ bookId: 47, ch: 1, v: 3, refTe: '2 కొరింథీయులకు 1:3-4' }]
          }
        ],
        actionStepTe: 'కీర్తనలు 23వ అధ్యాయమును నెమ్మదిగా చదివి, దేవుడు మీ పక్కనే ఉన్నాడని గుర్తుచేసుకోండి.',
        actionStepEn: 'Read Psalm 23 slowly today, resting in the Shepherd’s comforting presence.',
        prayerTe: 'ఆదరణకర్తయైన తండ్రీ, నా దుఃఖమును నీవు ఎరుగుదువు; నీ ప్రేమతో నన్ను ఆదరించి నూతన నిరీక్షణను దయచేయండి. ఆమేన్.',
        prayerEn: 'Father of Compassion, hold my aching heart close and comfort me with Your love. Amen.'
      },
      {
        id: 'healing-hope',
        category: 'peace-healing',
        icon: '🌿',
        questionTe: 'అనారోగ్యములో స్వస్థత మరియు బలము కొరకు బైబిల్ ఏమి చెబుతోంది?',
        questionEn: 'What does the Bible say about healing and strength in sickness?',
        summaryTe: 'యెహోవా మనలను స్వస్థపరచు దేవుడు; విశ్వాసముతో కూడిన ప్రార్థన రోగిని స్వస్థపరచును.',
        summaryEn: 'The Lord is our Healer; the prayer of faith brings strength, comfort, and restoration.',
        points: [
          {
            headingTe: '1. నేనే నిన్ను స్వస్థపరచు యెహోవాను',
            headingEn: '1. I Am the Lord Who Heals You',
            explanationTe: 'దేవుడు మన సమస్త దోషములను క్షమించుచు, మన సంకటములన్నిటిని కుదుర్చువాడు.',
            explanationEn: 'God forgives all our sins and heals all our diseases according to His wisdom.',
            verses: [{ bookId: 19, ch: 103, v: 2, refTe: 'కీర్తనలు 103:2-3' }, { bookId: 2, ch: 15, v: 26, refTe: 'నిర్గమకాండము 15:26' }]
          },
          {
            headingTe: '2. విశ్వాససహితమైన ప్రార్థన',
            headingEn: '2. The Prayer Offered in Faith',
            explanationTe: 'అనారోగ్యము కలిగినప్పుడు సంఘపెద్దలతో కలిసి విశ్వాసముతో ప్రార్థించుట ద్వారా దేవుడు స్వస్థతను బలమును అనుగ్రహించును.',
            explanationEn: 'Praying together in faith invites God’s healing grace and sustaining strength.',
            verses: [{ bookId: 59, ch: 5, v: 14, refTe: 'యాకోబు 5:14-15' }]
          }
        ],
        actionStepTe: 'అనారోగ్యముతో ఉన్న ఒక వ్యక్తి కొరకు పేరు పెట్టి స్వస్థత ప్రార్థన చేసి, వారిని పరామర్శించండి.',
        actionStepEn: 'Pray by name for someone who is sick today and send them an encouraging verse.',
        prayerTe: 'యెహోవా రాఫా, నీ స్వస్థపరచు హస్తమును మాపై ఉంచి, శారీరక బలమును సంపూర్ణ ఆరోగ్యమును అనుగ్రహించండి. ఆమేన్.',
        prayerEn: 'Jehovah Rapha, lay Your healing hand upon us and restore strength and wholeness. Amen.'
      },
      {
        id: 'trusting-gods-timing',
        category: 'peace-healing',
        icon: '⏳',
        questionTe: 'ప్రార్థనకు జవాబు ఆలస్యమైనప్పుడు దేవునిపై నమ్మకము ఎలా ఉంచాలి?',
        questionEn: 'How can we trust God when answers to prayer seem delayed?',
        summaryTe: 'దేవుడు సమస్తమును దాని దాని సమయమునకు అందముగా చేయును; యెహోవా కొరకు ఎదురుచూచువారు నూతన బలము పొందుదురు.',
        summaryEn: 'God makes everything beautiful in His time; those who wait on the Lord renew their strength.',
        points: [
          {
            headingTe: '1. యెహోవా కొరకు ఎదురుచూచువారు బలము పొందుదురు',
            headingEn: '1. Renewed Strength While Waiting on God',
            explanationTe: 'ఆలస్యము అనగా తిరస్కారము కాదు; వేచియుండు సమయములో దేవుడు మన విశ్వాసమును సిద్ధపరచును.',
            explanationEn: 'Waiting is never wasted—God prepares both us and the blessing in His perfect timing.',
            verses: [{ bookId: 23, ch: 40, v: 31, refTe: 'యెషయా 40:31' }, { bookId: 21, ch: 3, v: 11, refTe: 'ప్రసంగి 3:11' }]
          },
          {
            headingTe: '2. సమస్తమును మేలు కొరకే సమకూడి జరుగును',
            headingEn: '2. All Things Work Together for Good',
            explanationTe: 'దేవుని ప్రేమించువారికి మేలు కలుగుటకై సమస్తమును సమకూడి జరుగుచున్నవని మనము ఎరుగుదుము.',
            explanationEn: 'Even unseen delays are woven into God’s good purpose for those who love Him.',
            verses: [{ bookId: 45, ch: 8, v: 28, refTe: 'రోమీయులకు 8:28' }]
          }
        ],
        actionStepTe: 'మీరు ఎదురుచూస్తున్న ఒక ప్రార్థన అవసరతను దేవుని సమయమునకు అప్పగించి కృతజ్ఞత చెప్పండి.',
        actionStepEn: 'Thank God in advance for working behind the scenes while you wait for His answer.',
        prayerTe: 'తండ్రీ, తొందరపడక నీ సరైన సమయము కొరకు ఓర్పుతో విశ్వాసముతో ఎదురుచూచు హృదయమును నాకు అనుగ్రహించండి. ఆమేన్.',
        prayerEn: 'Father, give me patience and unwavering faith to trust Your perfect timing. Amen.'
      },
      {
        id: 'honest-work',
        category: 'work-wisdom',
        icon: '💼',
        questionTe: 'ఉద్యోగము మరియు పని విషయములో బైబిల్ నియమములు ఏమిటి?',
        questionEn: 'What principles does the Bible teach about work and career?',
        summaryTe: 'మనుష్యుల నిమిత్తము కాక ప్రభువు నిమిత్తమే అన్నట్లు నిజాయితీతో, హృదయపూర్వకముగా పనిచేయాలి.',
        summaryEn: 'Work heartily and with integrity as working for the Lord rather than for human eyes.',
        points: [
          {
            headingTe: '1. ప్రభువు నిమిత్తమే పనిచేయుట',
            headingEn: '1. Working as Unto the Lord',
            explanationTe: 'మీరు ఏమి చేసినను అది మనుష్యుల నిమిత్తము కాక ప్రభువు నిమిత్తమే అన్నట్లు మనస్ఫూర్తిగా చేయుడి.',
            explanationEn: 'Dedicating our daily work to Christ turns ordinary labor into meaningful service.',
            verses: [{ bookId: 51, ch: 3, v: 23, refTe: 'కొలొస్సయులకు 3:23-24' }]
          },
          {
            headingTe: '2. శ్రద్ధ మరియు నిజాయితీకి ప్రతిఫలము',
            headingEn: '2. Diligence and Integrity Bring Blessing',
            explanationTe: 'శ్రద్ధగలవారి చేతులు ఏలుబడి చేయును; నిజాయితీతో కూడిన కష్టమును దేవుడు తప్పక దీవించును.',
            explanationEn: 'Faithful diligence and honesty earn trust and God’s favor.',
            verses: [{ bookId: 20, ch: 12, v: 24, refTe: 'సామెతలు 12:24' }, { bookId: 19, ch: 90, v: 17, refTe: 'కీర్తనలు 90:17' }]
          }
        ],
        actionStepTe: 'ఈరోజు మీ పనిని ప్రారంభించుటకు ముందు "ప్రభువా, నా చేతుల కష్టమును దీవించండి" అని ప్రార్థించండి.',
        actionStepEn: 'Before starting work today, dedicate your tasks and workplace to the Lord in prayer.',
        prayerTe: 'ప్రభువా, నా పని స్థలములో నిజాయితీతో, శ్రద్ధతో పనిచేయుచు నీ నామమునకు మహిమ తెచ్చు కృపను అనుగ్రహించండి. ఆమేన్.',
        prayerEn: 'Lord, bless the work of my hands and help me serve with integrity and excellence. Amen.'
      },
      {
        id: 'financial-wisdom',
        category: 'work-wisdom',
        icon: '🌾',
        questionTe: 'డబ్బు, పొదుపు మరియు ఉదారత గురించి బైబిల్ ఏమి చెబుతోంది?',
        questionEn: 'What does the Bible teach about money, contentment, and generosity?',
        summaryTe: 'ధనాపేక్ష సమస్త కీడులకు మూలము; కలిగినదానితో తృప్తి కలిగి, అవసరతలో ఉన్నవారికి ఉదారముగా సహాయపడాలి.',
        summaryEn: 'Contentment with godliness is great gain; steward resources wisely and give generously.',
        points: [
          {
            headingTe: '1. సంతృప్తితో కూడిన దైవభక్తి',
            headingEn: '1. Godliness with Contentment',
            explanationTe: 'ధనాపేక్ష లేనివారై మీకు కలిగినవాటితో తృప్తిపొంది యుండుడి; నేను నిన్ను ఎన్నడును విడువను అని దేవుడు చెప్పెను.',
            explanationEn: 'True security comes from God’s presence, not the size of our bank balance.',
            verses: [{ bookId: 58, ch: 13, v: 5, refTe: 'హెబ్రీయులకు 13:5' }, { bookId: 54, ch: 6, v: 6, refTe: '1 తిమోతికి 6:6-10' }]
          },
          {
            headingTe: '2. ఉదారముగా ఇచ్చువాడు వర్ధిల్లును',
            headingEn: '2. A Generous Person Prospers',
            explanationTe: 'సణుగుకొనక సంతోషముగా ఇచ్చువారిని దేవుడు ప్రేమించును; పేదలకు కనికరము చూపువాడు యెహోవాకు అప్పిచ్చును.',
            explanationEn: 'God loves a cheerful giver and blesses those who share with people in need.',
            verses: [{ bookId: 47, ch: 9, v: 7, refTe: '2 కొరింథీయులకు 9:7' }, { bookId: 20, ch: 19, v: 17, refTe: 'సామెతలు 19:17' }]
          }
        ],
        actionStepTe: 'ఈ వారము మీ ఆదాయము నుండి కొంత భాగమును దేవుని పని కొరకు లేదా అవసరతలో ఉన్న ఒకరికి ప్రేమతో ఇవ్వండి.',
        actionStepEn: 'Set aside a cheerful gift this week to bless someone in need or support God’s work.',
        prayerTe: 'యెహోవా యీరే, మా అవసరతలన్నిటిని తీర్చుచున్నందుకు వందనములు; మాకు తృప్తిని ఉదార హృదయమును దయచేయండి. ఆమేన్.',
        prayerEn: 'Jehovah Jireh, thank You for providing for us; grant us contentment and generous hearts. Amen.'
      },
      {
        id: 'making-wise-decisions',
        category: 'work-wisdom',
        icon: '🧭',
        questionTe: 'జీవితములో ముఖ్యమైన నిర్ణయములు ఎలా తీసుకోవాలి?',
        questionEn: 'How should we make important decisions in life?',
        summaryTe: 'మన స్వబుద్ధిని ఆధారము చేసుకొనక, ప్రార్థన ద్వారా దేవుని జ్ఞానమును అడిగినప్పుడు ఆయన మన త్రోవలను సరాళము చేయును.',
        summaryEn: 'Trust in the Lord with all your heart rather than leaning only on your own understanding.',
        points: [
          {
            headingTe: '1. పూర్ణహృదయముతో యెహోవాయందు నమ్మకముంచుట',
            headingEn: '1. Trust the Lord With All Your Heart',
            explanationTe: 'నీ ప్రవర్తన అంతటియందు ఆయన అధికారమునకు ఒప్పుకొనుము, అప్పుడు ఆయన నీ త్రోవలను సరాళము చేయును.',
            explanationEn: 'Acknowledge God in every decision and He will direct your path.',
            verses: [{ bookId: 20, ch: 3, v: 5, refTe: 'సామెతలు 3:5-6' }]
          },
          {
            headingTe: '2. జ్ఞానము కొదువగా ఉన్నప్పుడు దేవుని అడుగుట',
            headingEn: '2. Ask God Generously for Wisdom',
            explanationTe: 'ఎవరికైనను జ్ఞానము కొదువగా ఉన్నయెడల దేవుని అడుగవలెను; ఆయన గద్దింపక అందరికిని ధారాళముగా దయచేయును.',
            explanationEn: 'God promises generous wisdom whenever we ask Him in faith.',
            verses: [{ bookId: 59, ch: 1, v: 5, refTe: 'యాకోబు 1:5' }]
          }
        ],
        actionStepTe: 'ఏదైనా పెద్ద నిర్ణయము తీసుకొనుటకు ముందు 24 గంటలు ప్రార్థించి, దేవుని వాక్యము మరియు పెద్దల సలహా తీసుకోండి.',
        actionStepEn: 'Before making a major decision, pray for 24 hours and seek biblical counsel.',
        prayerTe: 'సర్వజ్ఞానియైన దేవా, నా స్వంత ఆలోచనల కంటే నీ చిత్తమును గుర్తించి సరైన మార్గములో నడుచు జ్ఞానమును దయచేయండి. ఆమేన్.',
        prayerEn: 'All-Wise God, guide my choices so I walk squarely in Your good and pleasing will. Amen.'
      },
      {
        id: 'gratitude-lifestyle',
        category: 'work-wisdom',
        icon: '🙌',
        questionTe: 'ప్రతి పరిస్థితిలో కృతజ్ఞత కలిగి జీవించటం ఎలా?',
        questionEn: 'How can we cultivate a lifestyle of gratitude in every season?',
        summaryTe: 'ప్రతి విషయమునందు కృతజ్ఞతాస్తుతులు చెల్లించుడి; కృతజ్ఞత మన హృదయమును ఆనందముతో నింపును.',
        summaryEn: 'Giving thanks in all circumstances aligns us with God’s will and fills us with joy.',
        points: [
          {
            headingTe: '1. ప్రతి విషయమునందు కృతజ్ఞతాస్తుతులు',
            headingEn: '1. Give Thanks in All Circumstances',
            explanationTe: 'ఈలాగు చేయుట యేసు క్రీస్తునందు మీ విషయములో దేవుని చిత్తమైయున్నది.',
            explanationEn: 'Gratitude is God’s will for us in Christ, shifting our focus to His faithfulness.',
            verses: [{ bookId: 52, ch: 5, v: 18, refTe: '1 థెస్సలొనీకయులకు 5:18' }, { bookId: 19, ch: 103, v: 2, refTe: 'కీర్తనలు 103:2' }]
          }
        ],
        actionStepTe: 'ఈరోజు దేవుడు మీకు చేసిన 5 మేలులను ఒక కాగితముపై లేదా నోట్స్‌లో వ్రాసి ఆయనకు స్తుతి చెప్పండి.',
        actionStepEn: 'Write down 5 specific blessings God gave you this week and thank Him for each one.',
        prayerTe: 'తండ్రీ, నీవు చేసిన ఉపకారములలో దేనిని మరువక ప్రతిరోజూ కృతజ్ఞతతో నిన్ను స్తుతించు హృదయమును దయచేయండి. ఆమేన్.',
        prayerEn: 'Father, help me never forget Your benefits and live with a grateful heart every day. Amen.'
      },
      {
        id: 'gods-promises',
        category: 'hope-eternity',
        icon: '🌈',
        questionTe: 'దేవుని వాగ్దానములు ఎందుకు నమ్మదగినవి?',
        questionEn: 'Why can we rely completely on God’s promises?',
        summaryTe: 'దేవుడు అబద్ధమాడుటకు ఆయన మానవుడు కాడు; క్రీస్తు నందు దేవుని వాగ్దానములన్నియు "అవును, ఆమేన్" అని నెరవేరును.',
        summaryEn: 'God never lies or breaks His word—every promise in Christ is "Yes" and "Amen."',
        points: [
          {
            headingTe: '1. మాట తప్పని నమ్మకమైన దేవుడు',
            headingEn: '1. God Never Breaks a Promise',
            explanationTe: 'ఆకాశమును భూమియు గతించును గాని నా మాటలు ఏ మాత్రమును గతింపవని యేసు ప్రభువు సెలవిచ్చెను.',
            explanationEn: 'Heaven and earth will pass away, but Christ’s words remain forever.',
            verses: [{ bookId: 40, ch: 24, v: 35, refTe: 'మత్తయి 24:35' }, { bookId: 47, ch: 1, v: 20, refTe: '2 కొరింథీయులకు 1:20' }]
          }
        ],
        actionStepTe: 'మీకు ఇష్టమైన దేవుని వాగ్దాన వాక్యమును Status Card గా తయారు చేసి మీ కుటుంబ సభ్యులకు పంపండి.',
        actionStepEn: 'Create a Status Card with your favorite Bible promise and share it with your family.',
        prayerTe: 'నమ్మకమైన దేవా, నీ వాగ్దానములన్నియు సత్యమని నమ్ముచు నీ కృపపై ఆధారపడుచున్నాను. ఆమేన్.',
        prayerEn: 'Faithful God, I anchor my life on Your unfailing promises today. Amen.'
      },
      {
        id: 'eternal-life',
        category: 'hope-eternity',
        icon: '👑',
        questionTe: 'నిత్యజీవము మరియు పరలోక నిరీక్షణ గురించి బైబిల్ ఏమి చెబుతోంది?',
        questionEn: 'What does the Bible teach about eternal life and heaven?',
        summaryTe: 'యేసు క్రీస్తు నందు విశ్వాసముంచువారికి మరణము అంతము కాదు; పరలోకములో నిత్యజీవము సిద్ధపరచబడి యున్నది.',
        summaryEn: 'For believers in Christ, death is not the end—eternal life in God’s presence awaits.',
        points: [
          {
            headingTe: '1. మన కొరకు స్థలము సిద్ధపరచుచున్న యేసు',
            headingEn: '1. Jesus Prepares a Place for Us',
            explanationTe: 'నా తండ్రి యింట అనేక నివాసములు కలవు; నేను వెళ్లి మీకు స్థలము సిద్ధపరచి మరల వచ్చి మిమ్మును నా యొద్దకు తీసుకొనిపోవుదును.',
            explanationEn: 'Jesus promised to prepare an eternal home for all who belong to Him.',
            verses: [{ bookId: 43, ch: 14, v: 2, refTe: 'యోహాను 14:2-3' }, { bookId: 66, ch: 21, v: 4, refTe: 'ప్రకటన 21:4' }]
          }
        ],
        actionStepTe: 'నిత్యజీవ నిరీక్షణను ఇచ్చిన యేసు ప్రభువుకు కృతజ్ఞతలు చెల్లిస్తూ, ఈ సువార్తను ఒకరికి పంచుకోండి.',
        actionStepEn: 'Thank Jesus for the hope of eternal life and share this good news with someone today.',
        prayerTe: 'యేసయ్యా, మరణమును జయించి మాకు నిత్యజీవమును పరలోక నిరీక్షణను అనుగ్రహించినందుకు స్తుతులు. ఆమేన్.',
        prayerEn: 'Jesus, thank You for conquering death and giving us the certain hope of eternal life. Amen.'
      },
      {
        id: 'second-coming',
        category: 'hope-eternity',
        icon: '🌅',
        questionTe: 'యేసు క్రీస్తు రెండవ రాకడ కొరకు మనము ఎలా సిద్ధపడాలి?',
        questionEn: 'How should believers prepare for the second coming of Jesus Christ?',
        summaryTe: 'యేసు ప్రభువు మరల మహిమతో వచ్చును; పరిశుద్ధ జీవితముతో, ప్రార్థనతో, నమ్మకమైన సేవతో మెలకువగా ఉండాలి.',
        summaryEn: 'Jesus will return in glory; we prepare through watchful prayer, holiness, and faithful service.',
        points: [
          {
            headingTe: '1. మెలకువగా ఉండి ప్రార్థించుట',
            headingEn: '1. Stay Watchful and Ready',
            explanationTe: 'ఏ గడియలో మీ ప్రభువు వచ్చునో మీకు తెలియదు గనుక మెలకువగా ఉండి సిద్ధముగా ఉండాలి.',
            explanationEn: 'Because no one knows the day or hour, believers live each day ready to meet Christ.',
            verses: [{ bookId: 40, ch: 24, v: 42, refTe: 'మత్తయి 24:42-44' }, { bookId: 52, ch: 4, v: 16, refTe: '1 థెస్సలొనీకయులకు 4:16-17' }]
          }
        ],
        actionStepTe: 'ప్రతిరోజూ రాత్రి పడుకొనుటకు ముందు మీ హృదయమును పరిశీలించుకొని దేవుని సన్నిధిలో సిద్ధపడండి.',
        actionStepEn: 'Examine your heart in prayer tonight so you walk closely with Christ every day.',
        prayerTe: 'ప్రభువైన యేసయ్యా, నీ రాకడ కొరకు మెలకువగా, పవిత్రముగా సిద్ధపడి ఉండు కృపను అనుగ్రహించండి. ఆమేన్.',
        prayerEn: 'Lord Jesus, keep my heart watchful, pure, and ready for Your glorious return. Amen.'
      },
      {
        id: 'fruit-of-spirit',
        category: 'hope-eternity',
        icon: '🍇',
        questionTe: 'నిజమైన క్రైస్తవ జీవితమునకు గుర్తులు ఏమిటి?',
        questionEn: 'What are the true marks of a genuine Christian life?',
        summaryTe: 'ఒకరినొకరు ప్రేమించుట ద్వారాను, ఆత్మఫలములు ఫలించుట ద్వారాను మనము క్రీస్తు శిష్యులమని లోకము గుర్తించును.',
        summaryEn: 'Christlike love and the nine-fold fruit of the Spirit reveal genuine discipleship.',
        points: [
          {
            headingTe: '1. ఒకరియెడల ఒకరు ప్రేమ కలిగియుండుట',
            headingEn: '1. Known by Our Love for One Another',
            explanationTe: 'మీరు ఒకనియెడల ఒకడు ప్రేమ గలవారైనయెడల దీనిబట్టి మీరు నా శిష్యులని అందరును తెలిసికొందురని యేసు చెప్పెను.',
            explanationEn: 'Jesus said our genuine love for each other is the clearest proof we belong to Him.',
            verses: [{ bookId: 43, ch: 13, v: 35, refTe: 'యోహాను 13:35' }, { bookId: 48, ch: 5, v: 22, refTe: 'గలతీయులకు 5:22-23' }]
          }
        ],
        actionStepTe: 'ఈరోజు ఆత్మఫలములోని ఒక లక్షణమును (ఓర్పు లేదా దయ) ప్రత్యేకముగా ఆచరణలో చూపించండి.',
        actionStepEn: 'Practice one specific fruit of the Spirit—patience or kindness—intentionally today.',
        prayerTe: 'తండ్రీ, నా మాటలలోను ప్రవర్తనలోను క్రీస్తు ప్రేమ ఆత్మఫలములు ప్రకాశించునట్లు నన్ను మార్చండి. ఆమేన్.',
        prayerEn: 'Father, let the love of Christ and the fruit of Your Spirit shine through my life today. Amen.'
      },
      // 7. TEENS & YOUTH
      {
        id: 'youth-purity-purpose',
        category: 'teens-youth',
        icon: '🧑‍🎓',
        questionTe: 'యౌవనస్థులు దేవుని మార్గములో పవిత్రముగా మరియు ఉద్దేశముతో ఎలా జీవించాలి?',
        questionEn: 'How can teens and young people live with purpose and purity?',
        summaryTe: 'నీ యౌవనమును బట్టి ఎవరును నిన్ను తృణీకరింపనీయకుము; మాటలోను ప్రవర్తనలోను విశ్వాసములోను మాదిరిగా ఉండాలి.',
        summaryEn: 'Set an example in speech, conduct, love, faith, and purity, guarding your heart with God’s Word.',
        points: [
          {
            headingTe: '1. వాక్యము ద్వారా నడవడిని శుద్ధి చేసుకొనుట',
            headingEn: '1. Guarding Your Path Through Scripture',
            explanationTe: 'యౌవనస్థులు తమ నడతను దేనిచేత శుద్ధిపరచుకొందురు? నీ వాక్యమును బట్టి దానిని జాగ్రత్తగా చూచుకొనుట చేతనే.',
            explanationEn: 'Daily Scripture keeps young hearts grounded amidst peer pressure and distractions.',
            verses: [{ bookId: 19, ch: 119, v: 9, refTe: 'కీర్తనలు 119:9' }, { bookId: 54, ch: 4, v: 12, refTe: '1 తిమోతికి 4:12' }]
          }
        ],
        actionStepTe: 'ఈరోజు మీ స్నేహితులతో లేదా సోషల్ మీడియాలో మాట్లాడునప్పుడు ప్రోత్సాహకరమైన, మర్యాదగల మాటలు ఉపయోగించండి.',
        actionStepEn: 'Choose encouraging, honoring words with your friends and online today.',
        prayerTe: 'యేసయ్యా, నా యౌవన దినములలో మంచి స్నేహితులను, జ్ఞానమును మరియు నీ మార్గములో నడుచు ధైర్యమును దయచేయండి. ఆమేన్.',
        prayerEn: 'Jesus, guide my youth with wisdom, true friends, and courage to honor You. Amen.'
      },
      {
        id: 'youth-friendships-studies',
        category: 'teens-youth',
        icon: '🎓',
        questionTe: 'చదువు, లక్ష్యాలు మరియు మంచి స్నేహితులను ఎంచుకొనుట గురించి బైబిల్ సలహా ఏమిటి?',
        questionEn: 'What advice does the Bible give students on studies and choosing friends?',
        summaryTe: 'జ్ఞానులతో సహవాసము చేయువాడు జ్ఞాని అగును; శ్రద్ధతో చదువుతూ దేవుని జ్ఞానమును కోరాలి.',
        summaryEn: 'Walk with wise friends and pursue learning diligently with God’s wisdom.',
        points: [
          {
            headingTe: '1. మంచి సహవాసము విలువ',
            headingEn: '1. The Value of Wise Friendships',
            explanationTe: 'ఇనుము ఇనుమును పదును చేయునట్లు మనుష్యుడు తన స్నేహితుని గుణమును పదును చేయును.',
            explanationEn: 'Good friends sharpen our character and encourage our faith.',
            verses: [{ bookId: 20, ch: 13, v: 20, refTe: 'సామెతలు 13:20' }, { bookId: 20, ch: 27, v: 17, refTe: 'సామెతలు 27:17' }]
          }
        ],
        actionStepTe: 'మీ చదువు లేదా కెరీర్ లక్ష్యాల కొరకు ప్రార్థించి, ఒక మంచి స్నేహితునికి కృతజ్ఞత మెసేజ్ పంపండి.',
        actionStepEn: 'Pray over your studies today and send an encouraging message to a good friend.',
        prayerTe: 'తండ్రీ, నా చదువులో ఏకాగ్రతను, జ్ఞానమును మరియు నన్ను మంచి వైపు నడిపించు స్నేహితులను అనుగ్రహించండి. ఆమేన్.',
        prayerEn: 'Father, bless my studies with focus and surround me with friends who lift me up. Amen.'
      },
      // 8. SCIENCE & BIBLE
      {
        id: 'science-and-creation',
        category: 'science-bible',
        icon: '🔬',
        questionTe: 'విజ్ఞాన శాస్త్రమునకు మరియు బైబిల్‌కు మధ్య పొందిక ఉందా?',
        questionEn: 'Do science and the Bible agree with each other?',
        summaryTe: 'సృష్టిలో కనిపించు క్రమము మరియు నియమములు సృష్టికర్తయైన దేవుని అపార జ్ఞానమును చాటుచున్నవి.',
        summaryEn: 'The order, beauty, and laws of nature reflect the wisdom of the Creator.',
        points: [
          {
            headingTe: '1. ఆకాశములు దేవుని మహిమను వివరించుచున్నవి',
            headingEn: '1. The Heavens Declare God’s Glory',
            explanationTe: 'భూమి శూన్యముపై వ్రేలాడదీయబడి యున్నదని వేల ఏండ్ల క్రితమే యోబు గ్రంథము మరియు యెషయా గ్రంథములు వర్ణించాయి.',
            explanationEn: 'Scripture speaks of Earth hung upon nothing and the orderly laws of the universe.',
            verses: [{ bookId: 19, ch: 19, v: 1, refTe: 'కీర్తనలు 19:1' }, { bookId: 18, ch: 26, v: 7, refTe: 'యోబు 26:7' }]
          }
        ],
        actionStepTe: 'ఈరోజు ప్రకృతిని (ఆకాశం, చెట్లు లేదా నక్షత్రాలు) చూసి సృష్టికర్తకు స్తుతి చెప్పండి.',
        actionStepEn: 'Observe the beauty of creation today and praise God for His marvelous design.',
        prayerTe: 'సృష్టికర్తయైన దేవా, నీ చేతి పనియైన ఈ విశ్వమును చూచి నీ మహాజ్ఞానమును స్తుతిస్తున్నాను. ఆమేన్.',
        prayerEn: 'Creator God, Your handiwork in the universe fills my heart with wonder and praise. Amen.'
      },
      {
        id: 'wonderfully-made',
        category: 'science-bible',
        icon: '🧬',
        questionTe: 'మానవ శరీర నిర్మాణము గురించి బైబిల్ ఏమి చెబుతోంది?',
        questionEn: 'What does the Bible say about how wonderfully humans are made?',
        summaryTe: 'మనము భయభక్తులు పుట్టించునంత అద్భుతముగాను ఆశ్చర్యముగాను సృజించబడితిమి.',
        summaryEn: 'Every human life is fearfully and wonderfully made by God with purpose.',
        points: [
          {
            headingTe: '1. అద్భుతముగా సృజించబడిన జీవితము',
            headingEn: '1. Fearfully and Wonderfully Made',
            explanationTe: 'తల్లి గర్భములో ఉన్నప్పటి నుండే దేవుడు మనలను ఎరిగి ఎంతో శ్రద్ధతో రూపించెను.',
            explanationEn: 'God carefully formed each of us and knows every detail of our lives.',
            verses: [{ bookId: 19, ch: 139, v: 14, refTe: 'కీర్తనలు 139:14' }, { bookId: 1, ch: 1, v: 27, refTe: 'ఆదికాండము 1:27' }]
          }
        ],
        actionStepTe: 'మీ ఆరోగ్యమును దేవుడు ఇచ్చిన ఆలయముగా భావించి ఈరోజు శరీరానికి మంచి విశ్రాంతి, ఆహారము ఇవ్వండి.',
        actionStepEn: 'Care for your health today as a gift entrusted to you by your Creator.',
        prayerTe: 'తండ్రీ, నన్ను ఇంత అద్భుతముగా సృజించినందుకు వందనములు; నా జీవితమును నీ మహిమ కొరకు వాడుకోండి. ఆమేన్.',
        prayerEn: 'Father, thank You for creating me wonderfully; use my life for Your glory. Amen.'
      },
      // 9. HISTORY & BIBLE
      {
        id: 'how-bible-preserved',
        category: 'history-bible',
        icon: '📜',
        questionTe: 'వేల సంవత్సరాలు గడిచినా బైబిల్ మన వరకు ఎలా భద్రపరచబడింది?',
        questionEn: 'How was the Bible preserved accurately across thousands of years?',
        summaryTe: 'ప్రతి సంఘటన మంచిది అని కాదు, కానీ దేవుడు కఠిన పరిస్థితులను సైతము మన ఆత్మీయ మేలు కొరకు మలచును.',
        summaryEn: 'It does not mean everything that happens is good, but God redeems even hard things for our spiritual good.',
        points: [
          {
            headingTe: '1. కష్టాలను మేలుగా మార్చు దేవుని శక్తి',
            headingEn: '1. God Redeems Hardship for Good',
            explanationTe: 'యోసేపు జీవితములో వలె, దేవుని ప్రేమించువారిని ఆయన కుమారుని సారూప్యములోనికి నడిపించుటకు సమస్తమును వాడుకొనును.',
            explanationEn: 'Like Joseph’s story, God weaves even painful chapters into His redemptive purpose.',
            verses: [{ bookId: 45, ch: 8, v: 28, refTe: 'రోమీయులకు 8:28-29' }]
          }
        ],
        actionStepTe: 'గతములో కష్టముగా అనిపించినా తర్వాత మేలుగా మారిన ఒక అనుభవమును తలంచుకొని దేవునికి వందనాలు చెప్పండి.',
        actionStepEn: 'Recall one difficult moment from the past that God turned into a blessing, and thank Him.',
        prayerTe: 'తండ్రీ, నాకు అర్థము కాని పరిస్థితులలో కూడా నీవు మేలును సిద్ధపరచుచున్నావని నమ్ముచున్నాను. ఆమేన్.',
        prayerEn: 'Father, I trust that You are working for my eternal good even when I cannot see the full picture. Amen.'
      }
    ];

    let isTeachingAudioPlaying = false;
    let teachingHydrationToken = 0;

    function getSavedTeachings() {
      const parsed = safeJsonParse(localStorage.getItem('tb_saved_teachings'), []);
      return Array.isArray(parsed) ? parsed : [];
    }

    function updateSavedTeachingsBadge() {
      const el = document.getElementById('saved-teachings-count');
      if (el) el.textContent = String(getSavedTeachings().length);
    }

    function getTeachingOfTheDay() {
      const today = new Date();
      const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 86400000);
      return BIBLE_TEACHINGS_DATA[dayOfYear % BIBLE_TEACHINGS_DATA.length];
    }

    function updateHomeTeachingCard() {
      const t = getTeachingOfTheDay();
      const titleEl = document.getElementById('home-teaching-title');
      if (titleEl && t) {
        titleEl.textContent = STATE.lang === 'en' ? t.questionEn : t.questionTe;
      }
    }

    function openTeachingsCategory(catId) {
      switchTab('teachings');
      selectTeachingCategory(catId || 'all');
      showTeachingsHubScreen();
    }

    function openTeachingOfTheDay() {
      const t = getTeachingOfTheDay();
      switchTab('teachings');
      if (t) openTeachingDetail(t.id);
    }

    function initTeachingsModule() {
      if (!STATE.activeTeachingCategory) STATE.activeTeachingCategory = 'all';
      if (!STATE.teachingLang) STATE.teachingLang = STATE.lang === 'en' ? 'en' : 'te';
      updateHomeTeachingCard();
      updateSavedTeachingsBadge();
      renderTeachingsCategories();
      renderTeachingsGrid();
    }

    function renderTeachingsCategories() {
      const bar = document.getElementById('teachings-categories-bar');
      if (!bar) return;
      const isEn = STATE.lang === 'en';
      bar.innerHTML = TEACHINGS_CATEGORIES.map((c) => {
        const active = !STATE.showSavedTeachingsOnly && STATE.activeTeachingCategory === c.id;
        return `<button onclick="selectTeachingCategory('${c.id}')" class="shrink-0 px-2 py-1 sm:px-3 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-bold border transition ${active ? 'bg-navy-900 text-gold-400 border-navy-900' : 'bg-white dark:bg-navy-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:border-gold-500'}">${c.icon} ${escapeHtml(isEn ? c.en : c.te)}</button>`;
      }).join('');
    }

    function toggleSavedTeachingsFilter() {
      STATE.showSavedTeachingsOnly = !STATE.showSavedTeachingsOnly;
      const pill = document.getElementById('teachings-saved-pill');
      if (pill) {
        pill.className = STATE.showSavedTeachingsOnly
          ? 'px-3 py-1.5 rounded-full bg-navy-900 text-gold-400 border border-navy-900 text-xs font-bold flex items-center gap-1 shrink-0'
          : 'px-3 py-1.5 rounded-full bg-white dark:bg-navy-900 border border-slate-300 dark:border-slate-700 text-xs font-bold flex items-center gap-1 shrink-0';
      }
      renderTeachingsCategories();
      renderTeachingsGrid();
    }

    function renderTeachingsGrid() {
      const grid = document.getElementById('teachings-grid');
      if (!grid) return;
      const isEn = STATE.lang === 'en';
      const q = (document.getElementById('teachings-search-input')?.value || '').trim().toLowerCase();
      const savedSet = new Set(getSavedTeachings());

      const list = BIBLE_TEACHINGS_DATA.filter((t) => {
        if (STATE.showSavedTeachingsOnly && !savedSet.has(t.id)) return false;
        if (!STATE.showSavedTeachingsOnly && STATE.activeTeachingCategory !== 'all' && t.category !== STATE.activeTeachingCategory) return false;
        if (!q) return true;
        const cat = TEACHINGS_CATEGORIES.find((c) => c.id === t.category);
        return (
          t.questionTe.toLowerCase().includes(q) ||
          t.questionEn.toLowerCase().includes(q) ||
          t.summaryTe.toLowerCase().includes(q) ||
          t.summaryEn.toLowerCase().includes(q) ||
          (cat && (cat.te.toLowerCase().includes(q) || cat.en.toLowerCase().includes(q)))
        );
      });

      if (!list.length) {
        grid.innerHTML = `<p class="col-span-full text-center text-sm text-slate-500 py-8">${isEn ? 'No teachings found.' : 'బోధలు కనుగొనబడలేదు.'}</p>`;
        return;
      }

      grid.innerHTML = list.map((t) => {
        const cat = TEACHINGS_CATEGORIES.find((c) => c.id === t.category);
        const verseCount = t.points.reduce((sum, pt) => sum + (pt.verses ? pt.verses.length : 0), 0);
        const isSaved = savedSet.has(t.id);
        return `
          <div role="button" tabindex="0" onclick="openTeachingDetail('${t.id}')" class="cursor-pointer rounded-2xl bg-white dark:bg-navy-900 p-3 sm:p-3.5 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-gold-500 transition space-y-1">
            <div class="flex items-start justify-between gap-2">
              <span class="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-gold-100 dark:bg-navy-800 text-navy-900 dark:text-gold-400">
                ${t.icon} ${escapeHtml(cat ? (isEn ? cat.en : cat.te) : '')}
              </span>
              <button type="button" onclick="event.stopPropagation(); toggleSaveTeaching('${t.id}')" aria-label="Save teaching" class="text-sm leading-none">${isSaved ? '🔖' : '🤍'}</button>
            </div>
            <h4 class="font-bold text-sm text-navy-900 dark:text-white leading-snug">${escapeHtml(isEn ? t.questionEn : t.questionTe)}</h4>
            <p class="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 line-clamp-1 leading-snug">${escapeHtml(isEn ? t.summaryEn : t.summaryTe)}</p>
            <p class="text-[11px] font-bold text-gold-600 dark:text-gold-400">📖 ${verseCount} ${isEn ? 'Bible verses' : 'బైబిల్ వాక్యములు'} →</p>
          </div>`;
      }).join('');
    }

    function toggleSaveTeaching(id) {
      if (!id) return;
      const list = getSavedTeachings();
      const idx = list.indexOf(id);
      if (idx >= 0) list.splice(idx, 1);
      else list.push(id);
      safeStorageSet('tb_saved_teachings', JSON.stringify(list));
      updateSavedTeachingsBadge();
      renderTeachingsGrid();
      if (STATE.activeTeachingId === id) {
        const isEn = STATE.teachingLang === 'en';
        const btn = document.getElementById('teaching-detail-save-btn');
        if (btn) btn.textContent = idx < 0 ? (isEn ? '🔖 Saved' : '🔖 సేవ్ అయింది') : (isEn ? '🤍 Save' : '🤍 సేవ్');
      }
      showToast(STATE.lang === 'en'
        ? (idx < 0 ? 'Teaching saved 🔖' : 'Removed from saved')
        : (idx < 0 ? 'బోధ సేవ్ చేయబడింది 🔖' : 'సేవ్ నుండి తొలగించబడింది'));
    }

    function setTeachingLang(lang) {
      stopTeachingAudio();
      STATE.teachingLang = lang === 'en' ? 'en' : 'te';
      if (STATE.activeTeachingId) openTeachingDetail(STATE.activeTeachingId, true);
    }

    function showTeachingsHubScreen() {
      stopTeachingAudio();
      document.getElementById('teachings-detail-screen')?.classList.add('hidden');
      document.getElementById('teachings-hub-screen')?.classList.remove('hidden');
    }

    function backFromTeachingDetail() {
      showTeachingsHubScreen();
      if (history.state && history.state.teachingDetail) {
        history.back();
      } else if (history && history.replaceState) {
        history.replaceState({ tab: 'teachings' }, '', '#teachings');
      }
    }

    async function getTeachingVerseText(bookId, ch, v, lang) {
      try {
        const bookData = await fetchBookData(bookId, lang);
        const chObj = (bookData.chapters || []).find((c) => parseInt(c.chapter, 10) === ch);
        if (!chObj) return '';
        const verseObj = (chObj.verses || []).find((x) => parseInt(x.verse, 10) === v);
        return verseObj ? verseObj.text : '';
      } catch (e) {
        return '';
      }
    }

    function openTeachingStatusCard(verseId) {
      const card = window.__teachingVerseCache && window.__teachingVerseCache[verseId];
      if (!card) return;
      STATE.statusCardPayload = {
        header: '📚 బైబిలు బోధ • Bible Teaching',
        date: new Date().toLocaleDateString(STATE.lang === 'en' ? 'en-IN' : 'te-IN', { day: 'numeric', month: 'long', year: 'numeric' }),
        textTe: card.textTe || card.textEn || card.ref,
        textEn: card.textEn || card.textTe || card.ref,
        refTe: card.ref,
        refEn: card.refEn || card.ref,
        text: STATE.teachingLang === 'en' ? (card.textEn || card.textTe) : (card.textTe || card.textEn),
        ref: STATE.teachingLang === 'en' ? (card.refEn || card.ref) : card.ref
      };
      renderStatusPhotoPicker();
      openModal('modal-status-card');
      renderStatusCanvas('photo:sunrise');
    }

    async function openTeachingDetail(id, fromPopstate = false) {
      stopTeachingAudio();
      const t = BIBLE_TEACHINGS_DATA.find((x) => x.id === id);
      if (!t) return;
      STATE.activeTeachingId = t.id;
      if (!fromPopstate && history && history.pushState && location.hash !== `#teachings/${t.id}`) {
        history.pushState({ tab: 'teachings', teachingDetail: t.id }, '', `#teachings/${t.id}`);
      }
      const isEn = STATE.teachingLang === 'en';
      const token = ++teachingHydrationToken;
      window.__teachingVerseCache = {};

      document.getElementById('teachings-hub-screen')?.classList.add('hidden');
      document.getElementById('teachings-detail-screen')?.classList.remove('hidden');

      const isSaved = getSavedTeachings().includes(t.id);
      const saveBtn = document.getElementById('teaching-detail-save-btn');
      if (saveBtn) saveBtn.textContent = isSaved ? (isEn ? '🔖 Saved' : '🔖 సేవ్ అయింది') : (isEn ? '🤍 Save' : '🤍 సేవ్');
      const teBtn = document.getElementById('teaching-lang-te');
      const enBtn = document.getElementById('teaching-lang-en');
      if (teBtn) teBtn.className = !isEn ? 'px-2 py-1 rounded-lg bg-navy-900 text-white' : 'px-2 py-1 rounded-lg text-slate-600 dark:text-slate-300';
      if (enBtn) enBtn.className = isEn ? 'px-2 py-1 rounded-lg bg-navy-900 text-white' : 'px-2 py-1 rounded-lg text-slate-600 dark:text-slate-300';

      const content = document.getElementById('teaching-detail-content');
      content.innerHTML = `
        <div style="background: linear-gradient(135deg, #0F2544 0%, #1B3B6B 100%);" class="rounded-3xl bg-navy-900 text-white p-5 border border-gold-500/40 space-y-2.5">
          <div class="flex items-start justify-between gap-2">
            <span class="text-3xl">${t.icon}</span>
            <button onclick="toggleTeachingAudio()" id="btn-teaching-audio" class="px-3.5 py-2 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-900 text-xs font-bold shrink-0">
              🔊 ${isEn ? 'Listen' : 'బోధ వినండి'}
            </button>
          </div>
          <h3 class="font-teluguSerif text-lg sm:text-xl font-bold leading-relaxed">${escapeHtml(isEn ? t.questionEn : t.questionTe)}</h3>
          <p class="text-xs sm:text-sm text-slate-200 leading-relaxed">${escapeHtml(isEn ? t.summaryEn : t.summaryTe)}</p>
        </div>

        ${t.points.map((pt, pi) => `
          <div class="rounded-2xl bg-white dark:bg-navy-900 p-4 border border-slate-200 dark:border-slate-800 space-y-3">
            <h4 class="font-bold text-sm sm:text-base text-navy-900 dark:text-gold-400 leading-relaxed">${escapeHtml(isEn ? pt.headingEn : pt.headingTe)}</h4>
            <p class="telugu-scripture text-sm sm:text-base text-slate-700 dark:text-slate-200">${escapeHtml(isEn ? pt.explanationEn : pt.explanationTe)}</p>
            <div class="space-y-2">
              ${(pt.verses || []).map((v, vi) => {
                const vid = `tv_${pi}_${vi}`;
                return `
                  <div class="rounded-xl bg-gold-100/60 dark:bg-navy-950 p-3 border border-gold-500/40 space-y-2">
                    <p id="${vid}" class="telugu-scripture text-sm text-navy-900 dark:text-slate-100 italic">${isEn ? 'Loading verse...' : 'వాక్యము లోడ్ అవుతోంది...'}</p>
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <span class="text-xs font-bold text-gold-600 dark:text-gold-400">📖 ${escapeHtml(v.refTe)}</span>
                      <div class="flex gap-1.5">
                        <button onclick="chooseChapterFromPicker(${v.bookId}, ${v.ch}, ${v.v})" class="px-2.5 py-1 rounded-lg bg-navy-900 text-white text-[11px] font-bold">📖 ${isEn ? 'Read Chapter' : 'పూర్తి అధ్యాయం'}</button>
                        <button onclick="openTeachingStatusCard('${vid}')" class="px-2.5 py-1 rounded-lg bg-gold-500 text-navy-900 text-[11px] font-bold">🖼️ Status Card</button>
                      </div>
                    </div>
                  </div>`;
              }).join('')}
            </div>
          </div>
        `).join('')}

        <div class="rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 p-4 border border-emerald-300/60 dark:border-emerald-800 space-y-1">
          <h4 class="font-bold text-sm text-emerald-900 dark:text-emerald-300">🎯 ${isEn ? 'Today’s Action Step' : 'నేటి ఆచరణ'}</h4>
          <p class="telugu-scripture text-sm text-slate-800 dark:text-slate-200">${escapeHtml(isEn ? t.actionStepEn : t.actionStepTe)}</p>
        </div>

        <div class="rounded-2xl bg-gold-100/70 dark:bg-navy-900 p-4 border border-gold-500/50 space-y-1">
          <h4 class="font-bold text-sm text-navy-900 dark:text-gold-400">🙏 ${isEn ? 'Closing Prayer' : 'ముగింపు ప్రార్థన'}</h4>
          <p class="telugu-scripture text-sm text-slate-800 dark:text-slate-200">${escapeHtml(isEn ? t.prayerEn : t.prayerTe)}</p>
        </div>
      `;

      window.scrollTo({ top: 0, behavior: 'smooth' });

      // Hydrate live scripture verses asynchronously from IndexedDB / network
      for (let pi = 0; pi < t.points.length; pi++) {
        const pt = t.points[pi];
        for (let vi = 0; vi < (pt.verses || []).length; vi++) {
          const v = pt.verses[vi];
          const vid = `tv_${pi}_${vi}`;
          const [textTe, textEn] = await Promise.all([
            getTeachingVerseText(v.bookId, v.ch, v.v, 'te'),
            getTeachingVerseText(v.bookId, v.ch, v.v, 'en')
          ]);
          if (token !== teachingHydrationToken) return;
          const bk = BOOKS_66.find((b) => b.id === v.bookId);
          window.__teachingVerseCache[vid] = {
            textTe,
            textEn,
            ref: v.refTe,
            refEn: bk ? `${bk.en} ${v.ch}:${v.v}` : v.refTe
          };
          const el = document.getElementById(vid);
          if (el) {
            const shown = isEn ? (textEn || textTe) : (textTe || textEn);
            el.textContent = shown ? `"${shown}"` : (isEn ? 'Open chapter to read offline.' : 'పూర్తి అధ్యాయము తెరిచి చదవండి.');
          }
        }
      }
    }

    function stopTeachingAudio(fromOther = false) {
      if (!fromOther && typeof stopChapterAudio === 'function' && isAudioPlaying) stopChapterAudio(true);
      if (!fromOther && typeof stopPrayerAudio === 'function' && isPrayerAudioPlaying) stopPrayerAudio(true);
      isTeachingAudioPlaying = false;
      if ('speechSynthesis' in window && !fromOther) window.speechSynthesis.cancel();
      const btn = document.getElementById('btn-teaching-audio');
      if (btn) btn.textContent = STATE.teachingLang === 'en' ? '🔊 Listen' : '🔊 బోధ వినండి';
    }

    function toggleTeachingAudio() {
      if (!('speechSynthesis' in window)) {
        showToast(STATE.lang === 'en' ? 'Audio is not supported in this browser.' : 'ఈ బ్రౌజర్‌లో ఆడియో సదుపాయం లేదు');
        return;
      }
      if (isTeachingAudioPlaying) {
        stopTeachingAudio();
        return;
      }
      const t = BIBLE_TEACHINGS_DATA.find((x) => x.id === STATE.activeTeachingId);
      if (!t) return;
      stopChapterAudio(true);
      stopPrayerAudio(true);
      const isEn = STATE.teachingLang === 'en';
      const script = [
        isEn ? t.questionEn : t.questionTe,
        isEn ? t.summaryEn : t.summaryTe,
        ...t.points.map((pt) => `${isEn ? pt.headingEn : pt.headingTe}. ${isEn ? pt.explanationEn : pt.explanationTe}`),
        isEn ? t.actionStepEn : t.actionStepTe,
        isEn ? t.prayerEn : t.prayerTe
      ].join(' ');
      const utter = new SpeechSynthesisUtterance(normalizeTeluguForSpeech(script));
      const bestVoice = getBestSpeechVoice(isEn ? 'en' : 'te', false);
      if (bestVoice) {
        utter.voice = bestVoice;
        utter.lang = bestVoice.lang || (isEn ? 'en-US' : 'te-IN');
      } else {
        utter.lang = isEn ? 'en-US' : 'te-IN';
      }
      utter.rate = STATE.audioSpeed || 1.0;
      utter.onend = () => stopTeachingAudio(true);
      utter.onerror = () => stopTeachingAudio(true);
      isTeachingAudioPlaying = true;
      const btn = document.getElementById('btn-teaching-audio');
      if (btn) btn.textContent = isEn ? '⏹ Stop' : '⏹ ఆపండి';
      window.speechSynthesis.speak(utter);
    }

    function shareCurrentTeaching() {
      const t = BIBLE_TEACHINGS_DATA.find((x) => x.id === STATE.activeTeachingId);
      if (!t) return;
      const isEn = STATE.teachingLang === 'en';
      const body = t.points.map((pt) => `${isEn ? pt.headingEn : pt.headingTe}\n${isEn ? pt.explanationEn : pt.explanationTe}`).join('\n\n');
      const teachOrigin = (window.location && window.location.origin && window.location.origin.startsWith('http')) ? window.location.origin : 'https://etholybible.vercel.app';
      const msg = `📚 ${isEn ? t.questionEn : t.questionTe}\n\n${body}\n\n🎯 ${isEn ? t.actionStepEn : t.actionStepTe}\n\n🙏 ${isEn ? t.prayerEn : t.prayerTe}\n\n${teachOrigin}/#teachings`;
      shareTextSafely(msg);
    }

    function selectFirstTimeLanguage(lang) {
      const isEn = lang === 'en';
      const modal = document.getElementById('modal-first-lang');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
      safeStorageSet('tb_lang', isEn ? 'en' : 'te');
      safeStorageSet('tb_english', String(isEn));
      toggleEnglishLabels(isEn);
    }

    function applyEnglishLabelVisibility() {
      const isEn = STATE.lang === 'en';
      document.documentElement.lang = isEn ? 'en' : 'te';
      document.title = isEn ? 'Holy Bible' : 'పరిశుద్ధ బైబిల్';
      const manifestLink = document.querySelector('link[rel="manifest"]');
      const nextManifest = isEn ? './manifest-en.json' : './manifest.json';
      if (manifestLink && manifestLink.getAttribute('href') !== nextManifest) {
        manifestLink.setAttribute('href', nextManifest);
      }
      const appleTitle = document.querySelector('meta[name="apple-mobile-web-app-title"]');
      if (appleTitle) {
        appleTitle.setAttribute('content', isEn ? 'Holy Bible' : 'పరిశుద్ధ బైబిల్');
      }
      const sub = document.getElementById('header-subtitle');
      if (sub) sub.classList.add('hidden');
      const bmNoteEl = document.getElementById('bm-note');
      if (bmNoteEl) {
        bmNoteEl.placeholder = isEn
          ? 'Write your prayer or reflection note here...'
          : 'మీ ప్రార్థన లేదా ధ్యాన గమనికను ఇక్కడ వ్రాయండి...';
      }
      const langBtn = document.getElementById('lang-btn');
      if (langBtn) {
        langBtn.textContent = isEn ? '🌐 తెలుగు' : '🌐 EN';
        langBtn.className = isEn
          ? 'px-2 sm:px-2.5 py-1.5 rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-900 text-xs sm:text-sm font-bold shadow'
          : 'px-2 sm:px-2.5 py-1.5 rounded-lg bg-navy-800 hover:bg-navy-700 text-xs sm:text-sm font-bold border border-white/10';
      }
      document.querySelectorAll('[data-te]').forEach((el) => {
        el.textContent = isEn ? el.getAttribute('data-en') : el.getAttribute('data-te');
      });
      document.querySelectorAll('[data-aria-te]').forEach((el) => {
        el.setAttribute('aria-label', isEn ? el.getAttribute('data-aria-en') : el.getAttribute('data-aria-te'));
      });
      document.querySelectorAll('[data-title-te]').forEach((el) => {
        el.setAttribute('title', isEn ? el.getAttribute('data-title-en') : el.getAttribute('data-title-te'));
      });
      if (typeof updateAudioAutoNextUI === 'function') updateAudioAutoNextUI();
      document.querySelectorAll('[data-placeholder-te]').forEach((el) => {
        el.placeholder = isEn ? el.getAttribute('data-placeholder-en') : el.getAttribute('data-placeholder-te');
      });
      document.querySelectorAll('[data-alt-te]').forEach((el) => {
        el.setAttribute('alt', isEn ? el.getAttribute('data-alt-en') : el.getAttribute('data-alt-te'));
      });
      if (typeof updateChapterInsightCards === 'function' && STATE.currentVerses && STATE.currentVerses.length) {
        updateChapterInsightCards(STATE.bookId, STATE.chapter);
      }
    }

    function openModal(id) {
      const el = document.getElementById(id);
      if (!el) return;
      const wasHidden = el.classList.contains('hidden');
      el.classList.remove('hidden');
      el.classList.add('flex');
      if (wasHidden && !MODAL_STACK.includes(id)) {
        MODAL_STACK.push(id);
        if (history && history.pushState) {
          history.pushState({ modal: id, tab: currentActiveTab }, '', location.hash || `#${currentActiveTab}`);
        }
      }
    }

    function closeModal(id, skipHistoryBack = false) {
      const el = document.getElementById(id);
      if (!el) return;
      const wasOpen = !el.classList.contains('hidden');
      el.classList.add('hidden');
      el.classList.remove('flex');
      const idx = MODAL_STACK.lastIndexOf(id);
      if (idx >= 0) MODAL_STACK.splice(idx, 1);
      if (!skipHistoryBack && wasOpen && !isClosingModalFromPopstate && history && history.state && history.state.modal === id) {
        isClosingModalFromPopstate = true;
        history.back();
        setTimeout(() => { isClosingModalFromPopstate = false; }, 120);
      }
    }

    function openVisualStudyModal() {
      renderKidsStoriesGrid();
      openModal('modal-visual-study');
    }

    function renderKidsStoriesGrid() {
      const body = document.getElementById('visual-study-body');
      if (!body) return;
      const isEn = STATE.lang === 'en';
      const progress = getStoryProgress();
      const completedSet = new Set(progress.completed || []);
      body.innerHTML = BIBLE_STORIES.map((s) => {
        const sceneCount = getStoryScenes(s).length;
        const isDone = completedSet.has(s.id);
        const isLastViewed = progress.lastStoryId === s.id && !isDone && (progress.lastSceneIdx || 0) > 0;
        const statusBadge = isDone
          ? `<span class="absolute top-2 right-2 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-700/95 text-white">${isEn ? '✓ Read' : '✓ చదివారు'}</span>`
          : (isLastViewed
            ? `<span class="absolute top-2 right-2 text-[11px] font-bold px-2 py-0.5 rounded-full bg-gold-500 text-navy-900">${isEn ? `Resume ${progress.lastSceneIdx + 1}/${sceneCount}` : `${progress.lastSceneIdx + 1}/${sceneCount} కొనసాగించండి`}</span>`
            : `<span class="absolute top-2 right-2 text-[11px] font-bold px-2 py-0.5 rounded-full bg-navy-950/80 text-white">${sceneCount} ${isEn ? 'scenes' : 'దృశ్యాలు'}</span>`);
        return `
        <div role="button" tabindex="0" onclick="closeModal('modal-visual-study', true); openStoryReader('${s.id}')" class="cursor-pointer group rounded-2xl overflow-hidden bg-ivory dark:bg-navy-950 border border-slate-200 dark:border-slate-800 hover:border-gold-500 transition flex flex-col">
          <div class="relative h-28 shrink-0 overflow-hidden bg-navy-900">
            <img src="${s.img}" onerror="handleImgFallback(this)" alt="${escapeHtml(isEn ? s.titleEn : s.titleTe)}" style="object-position: center 18%;" class="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
            ${statusBadge}
            <span class="absolute bottom-2 left-2 text-xs font-bold px-2.5 py-1 rounded-lg bg-navy-950/85 text-gold-400">
              ${escapeHtml(isEn ? s.refEn : s.refTe)}
            </span>
          </div>
          <div class="p-3 flex flex-col justify-center">
            <h4 class="font-bold text-sm text-navy-900 dark:text-white leading-relaxed">${escapeHtml(isEn ? s.titleEn : s.titleTe)}</h4>
            <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">${escapeHtml(isEn ? s.summaryEn : s.summaryTe)}</p>
          </div>
        </div>`;
      }).join('');
    }

    const BIBLE_STORIES = [
      {
        "id": "creation",
        "bookId": 1,
        "ch": 1,
        "img": "./images/creation.jpg",
        "refTe": "ఆదికాండము 1–2",
        "refEn": "Genesis 1–2",
        "titleTe": "దేవుడు ఈ అందమైన ప్రపంచాన్ని సృష్టించిన కథ",
        "titleEn": "How God Made Our Wonderful World",
        "summaryTe": "ఆరు రోజుల్లో దేవుడు వెలుగు, ప్రకృతి, జంతువులు మరియు మనుషులను ప్రేమతో సృష్టించిన పూర్తి కథ.",
        "summaryEn": "The full story of how God lovingly created light, nature, animals, and people.",
        "scenes": [
          {
            "img": "./images/creation.jpg",
            "textTe": "చాలా కాలం క్రితం, ఈ ప్రపంచంలో చెట్లు గాని, నదులు గాని, పక్షులు గాని ఏమీ లేవు. అంతటా నిశ్శబ్దంగా, చీకటిగా ఉండేది. కానీ మన గొప్ప దేవుడు ఎప్పుడూ అక్కడే ఉన్నాడు. ఆ చీకటిలో ఒక అందమైన లోకాన్ని చేయాలని దేవుడు ఆలోచించాడు.",
            "textEn": "Long, long ago, before there were any trees, rivers, birds, or children, everything was completely dark and quiet. Only God was there, and in His great love He had a wonderful plan to create a bright, beautiful world."
          },
          {
            "img": "./images/sunrise.jpg",
            "textTe": "మొదటి రోజు దేవుడు \"వెలుగు కలుగుగాక!\" అని పిలిచాడు. వెంటనే బంగారు వెలుగు విరబూసింది! దేవుడు వెలుగుకు ‘పగలు’ అని, చీకటికి ‘రాత్రి’ అని పేరు పెట్టాడు. రెండవ రోజు నీలి ఆకాశాన్ని, తెల్లని మేఘాలను చేశాడు.",
            "textEn": "On the very first day, God spoke gently: \"Let there be light!\" Instantly, golden light filled the darkness. God called the light Day and the dark Night. On the second day, He stretched out the wide blue sky and fluffy white clouds."
          },
          {
            "img": "./images/galilee.jpg",
            "textTe": "మూడవ రోజు నీళ్ళన్నిటినీ ఒకచోట చేర్చి సముద్రాలు చేశాడు. పొడి నేల మీద పచ్చని గడ్డి, రంగురంగుల పూలు, తీపి పండ్లు ఇచ్చే పెద్ద చెట్లను పెంచాడు. నాలుగవ రోజు పగటి కోసం సూర్యుడిని, రాత్రి కోసం చంద్రుడిని, మెరిసే నక్షత్రాలను పెట్టాడు.",
            "textEn": "On day three, God gathered the waters into sparkling oceans and covered the dry land with soft green grass, colorful flowers, and fruit trees. On day four, He placed the warm sun in the daytime sky, and the glowing moon and twinkling stars at night."
          },
          {
            "img": "./images/flock.jpg",
            "textTe": "ఐదవ రోజు సముద్రంలో ఈదే రంగుల చేపలను, ఆకాశంలో పాడే పక్షులను చేశాడు. ఆరవ రోజు కుందేళ్ళు, జింకలు, గొర్రెలు, ఏనుగులు లాంటి ఎన్నో జంతువులను సృష్టించాడు. అప్పుడు తన పోలికలో మొదటి మనిషి ఆదామును, ఆయనకు తోడుగా హవ్వను ప్రేమతో చేశాడు.",
            "textEn": "On day five, God filled the seas with playful fish and the skies with singing birds. On day six, He made lions, rabbits, lambs, and every animal on land. Best of all, He lovingly created the first people—Adam and Eve—to be His special friends and care for the garden."
          },
          {
            "img": "./images/shepherd.jpg",
            "textTe": "దేవుడు తాను చేసిన లోకమంతటినీ చూసి ఎంతో సంతోషించి \"ఇది చాలా, చాలా బాగుంది!\" అన్నాడు. ఏడవ రోజు దేవుడు విశ్రాంతి తీసుకుని ఆ రోజును ఆశీర్వదించాడు. అందుకే మనం ప్రతి ఉదయం సూర్యుణ్ణి, పూలను చూసినప్పుడల్లా దేవునికి ‘థాంక్యూ’ చెప్పాలి.",
            "textEn": "God looked around at everything He had made—the skies, the animals, and His children—and smiled. \"It is very good!\" He said. On the seventh day, God rested and blessed it. Every morning we see the sunrise or hear a bird sing, we can thank God for His love!"
          }
        ],
        "moralTe": "🌟 పిల్లల నీతి: ఈ ప్రపంచంలో ఉన్న ప్రతి మంచిది, అందమైనది దేవుడు మనపై ప్రేమతో ఇచ్చిన బహుమతి. ఆయన సృష్టిని జాగ్రత్తగా కాపాడుదాం!",
        "moralEn": "🌟 Kid’s Lesson: Everything good and beautiful in this world is a loving gift from God—let’s thank Him and take good care of it!"
      },
      {
        "id": "noah",
        "bookId": 1,
        "ch": 6,
        "img": "./images/noah.jpg",
        "refTe": "ఆదికాండము 6–9",
        "refEn": "Genesis 6–9",
        "titleTe": "నోవహు పెద్ద ఓడ & రంగుల ఇంద్రధనుస్సు",
        "titleEn": "Noah’s Big Boat & the Rainbow Promise",
        "summaryTe": "ఎవరూ నమ్మకపోయినా దేవుని మాట విని, జంతువులన్నింటినీ కాపాడిన నోవహు కథ.",
        "summaryEn": "How Noah obeyed God, saved his family and the animals, and saw the first rainbow.",
        "scenes": [
          {
            "img": "./images/noah.jpg",
            "textTe": "సృష్టి జరిగి చాలా సంవత్సరాల తర్వాత, భూమి మీద ఉన్న ప్రజలందరూ చెడ్డ పనులు చేయడం మొదలుపెట్టారు. దేవుని మాట వినడం మానేశారు. కానీ నోవహు మాత్రం రోజూ దేవునితో నడుస్తూ, మంచివాడిగా జీవించాడు.",
            "textEn": "Many years after God made the world, most people forgot God and were unkind to one another. This made God very sad. But there was one good man named Noah who loved God and obeyed Him every single day."
          },
          {
            "img": "./images/noah.jpg",
            "textTe": "ఒకరోజు దేవుడు నోవహుతో \"పెద్ద జలప్రళయం రాబోతోంది. నువ్వు కొండంత పెద్ద చెక్క ఓడ కట్టు. అందులో నీ కుటుంబం, ప్రతి రకం జంతువులు సురక్షితంగా ఉంటాయి\" అన్నాడు. చుట్టుపక్కల వారు \"వాన లేనిచోట ఓడ ఏంటి?\" అని నవ్వుకున్నా నోవహు ఆపకుండా కట్టాడు.",
            "textEn": "One day God told Noah, \"A great flood is coming. Build a giant wooden ark for your family and the animals.\" Neighbors laughed and teased him because there was not a single raindrop in sight—yet Noah trusted God and kept hammering every board."
          },
          {
            "img": "./images/flock.jpg",
            "textTe": "ఓడ సిద్ధమైనప్పుడు ఒక అద్భుతమైన దృశ్యం జరిగింది! సింహాలు, ఏనుగులు, జిరాఫీలు, కుందేళ్ళు, పావురాలు... అన్నీ దేవుడు పంపగా జతజతగా వరుసలో ఓడలోకి నడుచుకుంటూ వెళ్ళాయి. చివరగా నోవహు కుటుంబం లోపలికి వెళ్ళగానే దేవుడే స్వయంగా తలుపు మూశాడు.",
            "textEn": "When the ark was finally ready, what an amazing parade began! Lions, elephants, giraffes, bunnies, and colorful birds walked right into the boat two by two. Once Noah and his family stepped inside, God Himself gently shut the big door."
          },
          {
            "img": "./images/noah.jpg",
            "textTe": "వెంటనే ఆకాశం నల్లబడి 40 రోజులు రాత్రీ పగలూ కుండపోతగా వర్షం కురిసింది. నీళ్ళు కొండలను కూడా కప్పేశాయి. కానీ ఓడ లోపల నోవహు, ఆయన కుటుంబం, జంతువులన్నీ వెచ్చగా, సురక్షితంగా ఉన్నారు. తర్వాత దేవుడు గాలిని పంపి నీళ్ళను తగ్గించాడు.",
            "textEn": "Soon the sky grew dark and rain poured down for 40 days and 40 nights, covering even the tall mountains! Inside the ark, everyone stayed dry and safe while God watched over them. At last, God sent a warm wind and the waters began to go down."
          },
          {
            "img": "./images/sunrise.jpg",
            "textTe": "నోవహు ఒక పావురాన్ని పంపగా అది పచ్చని ఆలివ్ ఆకును తెచ్చింది! నేల ఆరిపోయిందని అందరూ బయటకు వచ్చి దేవునికి స్తుతులు పాడారు. అప్పుడు దేవుడు ఆకాశంలో రంగుల ఇంద్రధనుస్సును చూపి \"మళ్ళీ భూమిని ప్రళయంతో నాశనం చేయను\" అని వాగ్దానం చేశాడు.",
            "textEn": "Noah sent out a dove, and it returned with a fresh green olive leaf! Soon everyone stepped onto dry land and thanked God. Right then, God painted a shimmering rainbow across the clouds as His promise never to flood the whole earth again."
          }
        ],
        "moralTe": "🌟 పిల్లల నీతి: ఇతరులు నవ్వినా సరే, దేవుని మాటకు విధేయత చూపితే ఆయన మనల్ని ఎల్లప్పుడూ భద్రంగా కాపాడుతాడు.",
        "moralEn": "🌟 Kid’s Lesson: Even when others don’t understand, obeying God keeps us safe and brings beautiful promises."
      },
      {
        "id": "joseph",
        "bookId": 1,
        "ch": 45,
        "img": "./images/story-joseph.jpg",
        "refTe": "ఆదికాండము 37–45",
        "refEn": "Genesis 37–45",
        "titleTe": "రంగుల చొక్కా వేసుకున్న యోసేపు & క్షమాపణ",
        "titleEn": "Joseph’s Colorful Coat & Forgiveness",
        "summaryTe": "అన్నలు కీడు చేసినా, దేవుడు యోసేపును గొప్పవాడిని చేసి కుటుంబాన్ని కలిపిన కథ.",
        "summaryEn": "How God turned Joseph’s hardest days into a blessing and helped him forgive his brothers.",
        "scenes": [
          {
            "img": "./images/story-joseph.jpg",
            "textTe": "యాకోబు తన చిన్న కొడుకు యోసేపును చాలా ప్రేమించి, ఒక అందమైన రంగురంగుల చొక్కాను కుట్టించాడు. దేవుడు యోసేపుకు భవిష్యత్తులో జరిగే ప్రత్యేక కలలను చూపించాడు. కానీ అన్నలు అది చూసి యోసేపుపై అసూయపడ్డారు.",
            "textEn": "Jacob loved his young son Joseph very much and gave him a gorgeous coat of many colors. God also gave Joseph special dreams about his future. Sadly, Joseph’s older brothers grew very jealous of him."
          },
          {
            "img": "./images/story-joseph.jpg",
            "textTe": "ఒకరోజు అన్నలు యోసేపును పొలంలోకి వెళ్ళినప్పుడు పట్టుకుని, ఐగుప్తుకు వెళ్తున్న వ్యాపారులకు బానిసగా అమ్మేశారు! నాన్న దగ్గరకు వెళ్ళి అబద్ధం చెప్పారు. యోసేపు చాలా ఏడ్చాడు, కానీ చీకట్లోనూ దేవుడు అతని చేయి విడవలేదు.",
            "textEn": "One day, the brothers grabbed Joseph and sold him to travelers heading to Egypt, then lied to their father. Joseph was scared and lonely far from home, yet God never left his side for a single moment."
          },
          {
            "img": "./images/story-joseph.jpg",
            "textTe": "ఐగుప్తులో చేయని తప్పుకు యోసేపును జైలులో కూడా వేశారు. అయినా అతను కోపపడకుండా దేవునిపై నమ్మకం ఉంచాడు. ఒకరోజు ఫరో రాజుకు వచ్చిన అర్థం కాని కలకు దేవుని సహాయంతో యోసేపు చక్కని అర్థం చెప్పాడు: \"7 ఏళ్ళు పంటలు, తర్వాత 7 ఏళ్ళు కరువు వస్తుంది!\"",
            "textEn": "In Egypt, Joseph was even thrown into prison for something he didn’t do! Still, he stayed kind and trusted God. When Pharaoh had puzzling dreams, God helped Joseph explain them: \"Seven years of plenty are coming, followed by seven years of famine!\""
          },
          {
            "img": "./images/kingdom.jpg",
            "textTe": "ఫరో రాజు ఎంతో సంతోషించి యోసేపును ఐగుప్తుకంతటికీ ప్రధానమంత్రిగా చేశాడు! యోసేపు తెలివిగా ధాన్యాన్ని గిడ్డంగులలో దాచి ఉంచాడు. కరువు వచ్చినప్పుడు ఆహారం కొనడానికి యోసేపు అన్నలే అక్కడికి వచ్చారు—కానీ యోసేపును గుర్తుపట్టలేదు!",
            "textEn": "Amazed by Joseph’s wisdom, Pharaoh made him second-in-command over all Egypt! Joseph stored up mountains of grain. When the famine struck, Joseph’s own brothers traveled to Egypt to buy food—and didn’t even recognize him!"
          },
          {
            "img": "./images/story-joseph.jpg",
            "textTe": "యోసేపు అన్నలను శిక్షించాలని అనుకోలేదు. సంతోషంతో కళ్ళనీళ్ళు పెట్టుకుని \"నేనే మీ తమ్ముడు యోసేపును! భయపడకండి, మీరు కీడు అనుకున్నా దేవుడు దానిని అందరినీ కాపాడే మేలుగా మార్చాడు\" అని వారిని కౌగిలించుకుని క్షమించాడు. నాన్నను కూడా తీసుకొచ్చి కుటుంబమంతా కలిసిపోయారు.",
            "textEn": "Instead of paying them back, Joseph cried tears of joy: \"I am your brother Joseph! Don’t be afraid—what you meant for harm, God used for good to save many lives!\" He hugged them, forgave them, and brought their whole family together again."
          }
        ],
        "moralTe": "🌟 పిల్లల నీతి: కష్టాలు వచ్చినప్పుడు దేవుడు మనతోనే ఉంటాడు. మనల్ని బాధపెట్టినవారిని కూడా క్షమిస్తే మన హృదయం ఆనందంతో నిండుతుంది.",
        "moralEn": "🌟 Kid’s Lesson: Even when life feels unfair, God works things out for good—and forgiving others brings peace and joy."
      },
      {
        "id": "moses",
        "bookId": 2,
        "ch": 2,
        "img": "./images/story-moses.jpg",
        "refTe": "నిర్గమకాండము 2",
        "refEn": "Exodus 2",
        "titleTe": "నదిలో బుట్టలో తేలిన చిన్నారి మోషే",
        "titleEn": "Baby Moses in the Floating Basket",
        "summaryTe": "ఒక అమ్మ విశ్వాసం, ఒక అక్క జాగ్రత్త, దేవుని అద్భుత కాపుదల కథ.",
        "summaryEn": "How a brave mother, a caring sister, and a princess saved baby Moses.",
        "scenes": [
          {
            "img": "./images/story-moses.jpg",
            "textTe": "ఐగుప్తులో ఫరో రాజు ఇశ్రాయేలీయుల పట్ల చాలా కఠినంగా ఉండేవాడు. మగపిల్లలు పుడితే నదిలో వేయాలని ఒక భయంకరమైన చట్టం పెట్టాడు. సరిగ్గా ఆ సమయంలోనే ఒక మంచి తల్లికి అందమైన చిన్నారి బాబు పుట్టాడు.",
            "textEn": "In Egypt, a mean king named Pharaoh made a scary law against Israel’s baby boys. Right at that time, a loving mother named Jochebed had a sweet, healthy little baby boy."
          },
          {
            "img": "./images/story-moses.jpg",
            "textTe": "ఆ అమ్మ బాబును మూడు నెలల పాటు దాచిపెట్టింది. ఇక దాచడం కష్టమైపోయాక, రెల్లుగడ్డితో ఒక చిన్న బుట్టను అల్లి, నీళ్ళు లోపలికి రాకుండా తారు రాసింది. బాబును మెత్తని బట్టలో చుట్టి, ప్రార్థన చేస్తూ ఆ బుట్టను నైలు నది రెల్లులో ఉంచింది.",
            "textEn": "She hid him safely for three whole months. When he grew too big to hide, she wove a little reed basket, sealed it tight so no water could leak in, and prayed as she floated her baby gently among the tall river reeds."
          },
          {
            "img": "./images/story-moses.jpg",
            "textTe": "మోషే పెద్దక్క మిర్యాము ఏమీ జరగకుండా దూరం నుండి చెట్ల మధ్య దాక్కుని జాగ్రత్తగా చూస్తోంది. సరిగ్గా అప్పుడే ఫరో రాజు కుమార్తె స్నానానికి నదికి వచ్చి, ఆ బుట్టను చూసి తెరిచింది. చిన్నారి ఏడుస్తుంటే ఆమెకు ఎంతో జాలి వేసింది!",
            "textEn": "Moses’ big sister Miriam quietly hid nearby to watch over him. Soon, Pharaoh’s daughter came to the river and spotted the basket! When she peeked inside and heard the tiny baby cry, her heart filled with love and pity."
          },
          {
            "img": "./images/story-moses.jpg",
            "textTe": "వెంటనే మిర్యాము ధైర్యంగా ముందుకు వచ్చి \"అమ్మా, ఈ బాబును పెంచడానికి ఒక తల్లిని పిలిచి తీసుకురానా?\" అని అడిగింది. రాజు కుమార్తె సరే అనగానే మిర్యాము పరిగెత్తుకుంటూ వెళ్ళి మోషే సొంత అమ్మనే తీసుకొచ్చింది! దేవుడు ఎంత తెలివిగా బాబును అమ్మ చేతికే తిరిగిచ్చాడు!",
            "textEn": "Brave Miriam ran right up and asked, \"Shall I find a mother to help take care of this baby?\" The princess said yes—so Miriam dashed home and brought Moses’ very own mom! God gave baby Moses right back into his mother’s arms!"
          },
          {
            "img": "./images/kingdom.jpg",
            "textTe": "బాబు కొంచెం పెద్దయ్యాక రాజు కుమార్తె అతనికి ‘మోషే’ (నీళ్ళలో నుండి తీయబడినవాడు) అని పేరు పెట్టి రాజభవనంలో రాకుమారుడిలా పెంచింది. ఆ చిన్నారి మోషేనే పెద్దయ్యాక దేవుని ప్రజలందరినీ కాపాడే గొప్ప నాయకుడయ్యాడు.",
            "textEn": "When the boy grew older, the princess named him Moses, meaning \"pulled from the water,\" and raised him in the palace. That tiny floating baby grew up to be the brave leader God used to rescue His whole people!"
          }
        ],
        "moralTe": "🌟 పిల్లల నీతి: మనం ఎంత చిన్నవారైనా దేవుని కళ్ళు ఎప్పుడూ మనల్ని ప్రేమతో కాపాడుతూనే ఉంటాయి.",
        "moralEn": "🌟 Kid’s Lesson: No matter how small you are, God is always watching over you and has a special plan for your life!"
      },
      {
        "id": "redsea",
        "bookId": 2,
        "ch": 14,
        "img": "./images/exodus.jpg",
        "refTe": "నిర్గమకాండము 14",
        "refEn": "Exodus 14",
        "titleTe": "రెండుగా చీలిన ఎర్ర సముద్రం",
        "titleEn": "The Night the Red Sea Split Open",
        "summaryTe": "ముందు సముద్రం, వెనుక సైన్యం ఉన్నప్పుడు దేవుడు అద్భుత దారి తీసిన కథ.",
        "summaryEn": "How God made a dry road right through the middle of the sea.",
        "scenes": [
          {
            "img": "./images/exodus.jpg",
            "textTe": "దేవుడు మోషేను పంపి ఇశ్రాయేలీయులను ఐగుప్తు బానిసత్వం నుండి బయటకు తీసుకువచ్చాడు. పగలు మేఘస్తంభం, రాత్రి అగ్నిస్తంభం దారి చూపిస్తూ ఉండగా లక్షలాది మంది ప్రజలు సంతోషంగా ప్రయాణం చేస్తున్నారు.",
            "textEn": "After years of hard slavery, God sent Moses to lead His people out of Egypt! A giant cloud led them by day and a glowing pillar of fire guided them at night as they marched toward freedom."
          },
          {
            "img": "./images/exodus.jpg",
            "textTe": "కానీ వారు ఎర్ర సముద్రం దగ్గరకు రాగానే ఒక పెద్ద సమస్య వచ్చింది! ముందు లోతైన సముద్రం, వెనుక మనస్సు మార్చుకుని వస్తున్న ఫరో గుర్రపు రథాలు! ప్రజలంతా భయంతో \"మోషే, మనం ఇక్కడే అయిపోయాం!\" అని ఏడ్చారు.",
            "textEn": "Suddenly, they reached the edge of the huge Red Sea—and behind them thundered Pharaoh’s chariots! Trapped with water ahead and an army behind, the people cried out to Moses in great fear."
          },
          {
            "img": "./images/exodus.jpg",
            "textTe": "అప్పుడు మోషే ప్రశాంతంగా \"భయపడకండి! స్థిరంగా నిలబడి ఈరోజు దేవుడు మనల్ని ఎలా కాపాడతాడో చూడండి\" అని చెప్పాడు. దేవుని మాట విని మోషే తన చేతిని, కర్రను సముద్రంపైకి చాపాడు.",
            "textEn": "Moses stood tall and said calmly, \"Do not be afraid! Stand still and watch how the Lord will rescue you today!\" Then, just as God commanded, Moses stretched his wooden staff over the water."
          },
          {
            "img": "./images/exodus.jpg",
            "textTe": "రాత్రంతా బలమైన తూర్పు గాలి వీచింది. ఆశ్చర్యం! సముద్రం రెండుగా చీలిపోయి, రెండు వైపులా నీళ్ళు పెద్ద గోడల్లా నిలబడిపోయాయి! మధ్యలో నడవడానికి గట్టిగా, పొడిగా ఉండే ఒక పెద్ద దారి కనిపించింది!",
            "textEn": "All night long, God sent a mighty wind. Suddenly the sea split right down the middle! Tall walls of sparkling water rose up on the left and right, leaving a wide, dry path straight across the ocean floor."
          },
          {
            "img": "./images/sunrise.jpg",
            "textTe": "చిన్నపిల్లలు, పెద్దలు, గొర్రెలు అందరూ సురక్షితంగా ఆరిన నేలమీద దాటి అవతలి ఒడ్డుకు చేరుకున్నారు. సైన్యం వెంబడించగా నీళ్ళు తిరిగి కలిసిపోయాయి! అప్పుడు ప్రజలంతా పాటలు పాడుతూ, నృత్యం చేస్తూ దేవుని స్తుతించారు.",
            "textEn": "Every family, child, and sheep walked safely across to the other shore! When Pharaoh’s army rushed after them, the waters crashed back together. On the safe side, Miriam and everyone danced and sang joyful thank-you songs to God!"
          }
        ],
        "moralTe": "🌟 పిల్లల నీతి: మన ముందు ఎంత పెద్ద సమస్య ఉన్నా, దేవుడు ఎవరూ ఊహించని అద్భుతమైన దారిని తెరుస్తాడు.",
        "moralEn": "🌟 Kid’s Lesson: When you feel stuck with nowhere to go, trust God—He can open a path even through a sea!"
      },
      {
        "id": "jericho",
        "bookId": 6,
        "ch": 6,
        "img": "./images/story-jericho.jpg",
        "refTe": "యెహోషువ 6",
        "refEn": "Joshua 6",
        "titleTe": "కేకలతో కూలిపోయిన యెరికో గోడలు",
        "titleEn": "The Tall Walls of Jericho",
        "summaryTe": "ఆయుధాలతో కాదు, దేవునిపై నమ్మకంతో స్తుతించి విజయం సాధించిన కథ.",
        "summaryEn": "How marching, trumpets, and trusting God brought giant stone walls tumbling down.",
        "scenes": [
          {
            "img": "./images/story-jericho.jpg",
            "textTe": "ఇశ్రాయేలీయులు వాగ్దాన దేశానికి చేరుకున్నారు. కానీ వాళ్ళ ముందు ‘యెరికో’ అనే పెద్ద పట్టణం ఉంది. దాని చుట్టూ ఎవరూ ఎక్కలేనంత ఎత్తైన, గట్టి రాతి గోడలు, గట్టిగా మూసిన తలుపులు ఉన్నాయి.",
            "textEn": "At last God’s people reached the promised land—but right in front of them stood Jericho! It had giant, super-thick stone walls locked up tight so no one could get in."
          },
          {
            "img": "./images/story-jericho.jpg",
            "textTe": "మోషే తర్వాత నాయకుడైన యెహోషువ ఆ గోడలను చూసి ఆలోచిస్తుండగా, దేవుడు ఒక విచిత్రమైన ప్రణాళిక చెప్పాడు: \"యుద్ధం చేయవద్దు! రోజుకు ఒక్కసారి మీరంతా ఆ పట్టణం చుట్టూ నిశ్శబ్దంగా నడవండి.\"",
            "textEn": "Joshua, the new leader, wondered how they could ever pass those walls. Then God gave him a surprising plan: \"Don’t fight with swords! Just march quietly around the city once every day for six days.\""
          },
          {
            "img": "./images/story-jericho.jpg",
            "textTe": "గోడల మీద ఉన్న సైనికులు క్రిందకు చూసి ఆశ్చర్యపోయారు! యాజకులు పొట్టేలు కొమ్ము బూరలు పట్టుకుని, దేవుని నిబంధన మందసాన్ని మోస్తూ ఆరు రోజుల పాటు ప్రతి ఉదయం పట్టణం చుట్టూ నడిచి గుడారాలకు తిరిగి వెళ్ళారు.",
            "textEn": "People peeking from the walls must have been so confused! For six mornings, priests carried trumpets and the ark of God while everyone walked around silently—not a single shout, not a single stone thrown!"
          },
          {
            "img": "./images/story-jericho.jpg",
            "textTe": "ఇక ఏడవ రోజు తెల్లవారుజామున! ఈసారి ఒకసారి కాదు, ఏడుసార్లు పట్టణం చుట్టూ నడిచారు. ఏడవసారి బూరలు పెద్దగా మోగాయి. యెహోషువ \"దేవుడు ఈ పట్టణాన్ని మనకు ఇచ్చాడు, గట్టిగా కేక వేయండి!\" అన్నాడు.",
            "textEn": "On the seventh morning, everyone woke up super early and marched around seven times! On the seventh lap, the priests blew a long, loud blast on the trumpets, and Joshua shouted, \"Shout, for the Lord has given you the city!\""
          },
          {
            "img": "./images/story-jericho.jpg",
            "textTe": "ప్రజలందరూ ఒక్కసారిగా జయధ్వానం చేయగానే, భూమి అదిరిపోయింది—ఆ ఎత్తైన, గట్టి రాతి గోడలన్నీ టపటపా కూలిపోయాయి! అందరూ నేరుగా లోపలికి వెళ్ళి దేవుడు చేసిన అద్భుతానికి స్తుతులు చెల్లించారు.",
            "textEn": "As the crowd shouted praises together, the ground shook and—WHOOSH, CRASH!—the mighty stone walls tumbled straight down! God won the battle because His people trusted and obeyed His exact word."
          }
        ],
        "moralTe": "🌟 పిల్లల నీతి: గొప్ప శబ్దం లేదా బలం కంటే దేవుని మాటకు ఓపికగా లోబడటం మనకు నిజమైన విజయాన్ని ఇస్తుంది.",
        "moralEn": "🌟 Kid’s Lesson: Patient obedience and praising God can knock down the biggest walls in our lives."
      },
      {
        "id": "david",
        "bookId": 9,
        "ch": 17,
        "img": "./images/story-david.jpg",
        "refTe": "1 సమూయేలు 17",
        "refEn": "1 Samuel 17",
        "titleTe": "చిన్నారి దావీదు & మహావీరుడు గొల్యాతు",
        "titleEn": "Young David & the Giant Goliath",
        "summaryTe": "ఆయుధాలు లేకపోయినా దేవుని పేరుతో రాక్షస వీరుడిని ఓడించిన గొర్రెల కాపరి కథ.",
        "summaryEn": "How a brave shepherd boy stood up to a towering giant with faith in God.",
        "scenes": [
          {
            "img": "./images/story-david.jpg",
            "textTe": "ఇశ్రాయేలు సైన్యం ఒక కొండపై, శత్రువుల సైన్యం ఎదుటి కొండపై నిలబడ్డాయి. శత్రువుల వైపు నుండి 9 అడుగులకు పైగా ఎత్తు ఉన్న ‘గొల్యాతు’ అనే మహావీరుడు రోజూ బయటకు వచ్చి గర్జిస్తూ \"నాతో పోరాడటానికి మీలో ఎవరైనా ఉన్నారా?\" అని అరిచేవాడు.",
            "textEn": "Israel’s army faced their enemies across a valley. Every morning and evening for 40 days, a giant named Goliath—over nine feet tall in heavy bronze armor!—roared, \"Send someone brave enough to fight me!\""
          },
          {
            "img": "./images/shepherd.jpg",
            "textTe": "సైనికులంతా భయంతో దాక్కున్నారు. ఆ సమయంలో తన అన్నలకు రొట్టెలు, జున్ను తీసుకొచ్చిన చిన్న గొర్రెల కాపరి దావీదు ఆ మాటలు విన్నాడు. \"మన జీవముగల దేవుడిని అవమానిస్తున్న ఇతన్ని చూసి ఎందుకు భయపడాలి? నేనే వెళ్తాను!\" అన్నాడు.",
            "textEn": "All the big soldiers trembled and hid. Just then, young shepherd David arrived bringing lunch to his older brothers. When he heard Goliath mock God, David asked bravely, \"Why is everyone afraid? With God’s help, I will fight him!\""
          },
          {
            "img": "./images/story-david.jpg",
            "textTe": "సౌలు రాజు తన పెద్ద ఇనుప కవచాన్ని దావీదుకు తొడిగాడు, కానీ అది చాలా బరువుగా ఉండి దావీదు నడవలేకపోయాడు! \"ఇవి నాకు అలవాటు లేవు, నా గొర్రెలను సింహం నుండి కాపాడిన దేవుడే ఇక్కడా కాపాడతాడు\" అని వాగులో నుండి ఐదు నున్నని రాళ్ళు ఏరుకున్నాడు.",
            "textEn": "King Saul gave David his giant armor, but it was way too heavy! David took it off and said, \"The Lord who saved me from lions and bears will save me from this giant.\" He picked five smooth stones from the stream and held his little sling."
          },
          {
            "img": "./images/story-david.jpg",
            "textTe": "చిన్న బాలుడు కర్ర, వడిసెలతో రావడం చూసి గొల్యాతు పగలబడి నవ్వాడు. కానీ దావీదు ధైర్యంగా \"నువ్వు కత్తితో వస్తున్నావు, నేను సర్వశక్తిమంతుడైన యెహోవా నామమున నీ దగ్గరకు వస్తున్నాను!\" అని అరిచి పరుగెత్తాడు.",
            "textEn": "Goliath laughed loudly at the boy holding a stick and sling. David stood firm and answered, \"You come with sword and spear, but I come against you in the name of the Lord Almighty!\" Then David ran straight toward the giant."
          },
          {
            "img": "./images/story-david.jpg",
            "textTe": "దావీదు ఒక్క రాయిని వడిసెలలో పెట్టి గిరగిరా తిప్పి వదిలాడు—అది నేరుగా గొల్యాతు నుదిటికి తగిలింది! మహావీరుడు నేలకొరిగాడు! చిన్న బాలుడి విశ్వాసంతో దేవుడు దేశమంతటినీ కాపాడాడు.",
            "textEn": "David whirled his sling and let one smooth stone fly. ZIP—THUD! It hit Goliath right on the forehead, and the giant crashed to the ground! That day, everyone learned that God is far bigger than any giant."
          }
        ],
        "moralTe": "🌟 పిల్లల నీతి: మనం ఎంత చిన్నవారైనా దేవుడు మన తోడుగా ఉంటే, మన ముందున్న పెద్ద భయాలను ధైర్యంగా జయించగలం.",
        "moralEn": "🌟 Kid’s Lesson: With God on your side, you don’t have to be the biggest or strongest to be brave!"
      },
      {
        "id": "daniel",
        "bookId": 27,
        "ch": 6,
        "img": "./images/story-daniel.jpg",
        "refTe": "దానియేలు 6",
        "refEn": "Daniel 6",
        "titleTe": "సింహాల గుహలో దానియేలు",
        "titleEn": "Daniel in the Lions’ Den",
        "summaryTe": "ప్రాణం పోయే ఆపదలోనూ ప్రార్థన మానని దానియేలును దేవదూత కాపాడిన కథ.",
        "summaryEn": "How Daniel kept praying faithfully and God shut the mouths of hungry lions.",
        "scenes": [
          {
            "img": "./images/story-daniel.jpg",
            "textTe": "దానియేలు దర్యావేషు రాజు రాజ్యంలో చాలా నిజాయితీగల, తెలివైన అధికారి. రాజు అతన్ని ఎంతో నమ్మి గొప్ప పదవి ఇచ్చాడు. కానీ తోటి అధికారులు అసూయపడి \"దానియేలును ఎలాగైనా ఇరికించాలి\" అని కుట్ర పన్నారు.",
            "textEn": "Daniel was a wise and honest helper to King Darius, and the king trusted him above everyone else. Jealous leaders wanted to get Daniel in trouble, yet they couldn’t find a single bad thing he had done!"
          },
          {
            "img": "./images/story-daniel.jpg",
            "textTe": "ఆ అధికారులు రాజు దగ్గరకు వెళ్ళి \"30 రోజులు మిమ్మల్ని తప్ప వేరే ఏ దేవుడికీ ఎవరూ ప్రార్థించకూడదు, ప్రార్థిస్తే సింహాల గుహలో వేయాలి!\" అని సంతకం చేయించారు. దానియేలుకు ఆ చట్టం తెలిసినా, తన ఇంటి మేడమీద కిటికీలు తెరిచి రోజూలాగే మూడుసార్లు దేవునికి ప్రార్థించాడు.",
            "textEn": "So they tricked the king into signing a law: \"For 30 days, anyone who prays to anyone except the king will be thrown to the lions!\" Daniel knew the rule—yet he went straight home, opened his window, and knelt to pray three times a day just like always."
          },
          {
            "img": "./images/story-daniel.jpg",
            "textTe": "అధికారులు రహస్యంగా చూసి రాజుకు చెప్పారు! రాజు తన స్నేహితుడైన దానియేలును కాపాడటానికి సాయంత్రం వరకు ప్రయత్నించాడు, కానీ తన సొంత చట్టాన్ని మార్చలేకపోయాడు. \"నీవు సేవించే దేవుడే నిన్ను కాపాడునుగాక!\" అని ఏడుస్తూ దానియేలును ఆకలిగొన్న సింహాల గుహలో వేశారు.",
            "textEn": "The jealous men caught Daniel praying and told the king. King Darius felt terrible and tried all day to save his friend, but the law couldn’t be undone. With tears, the king whispered, \"May your God rescue you!\" as Daniel was lowered into the dark lions’ den."
          },
          {
            "img": "./images/story-daniel.jpg",
            "textTe": "ఆ రాత్రంతా రాజు అన్నం తినలేదు, ఒక్క నిమిషం కూడా నిద్రపోలేదు. కానీ గుహ లోపల ఏం జరిగిందో తెలుసా? దేవుడు తన వెలుగుల దూతను పంపి సింహాలన్నింటి నోళ్ళనూ గట్టిగా మూసేశాడు! సింహాలు పెద్ద పిల్లుల్లా దానియేలు ప్రక్కన ప్రశాంతంగా పడుకున్నాయి.",
            "textEn": "All night long, the king couldn’t eat or sleep from worry. Inside the den, though, God sent a shining angel to gently close every hungry lion’s mouth! Daniel stayed completely calm and safe through the whole night."
          },
          {
            "img": "./images/sunrise.jpg",
            "textTe": "ఉదయం తెల్లవారగానే రాజు గుహ దగ్గరకు పరిగెత్తుకుంటూ వచ్చి \"దానియేలూ! నీ దేవుడు నిన్ను కాపాడాడా?\" అని అరిచాడు. లోపల నుండి దానియేలు సంతోషంగా \"రాజా చిరంజీవి! నా దేవుడు దూతను పంపి సింహాల నోళ్ళు మూశాడు\" అన్నాడు! ఒక్క గీత కూడా లేకుండా బయటకు వచ్చాడు.",
            "textEn": "At sunrise, the king ran to the stone door and cried, \"Daniel, did your God save you?\" Daniel answered warmly, \"O King! God sent His angel and shut the lions’ mouths!\" When they lifted him out, Daniel didn’t have a single scratch—and the whole kingdom praised God!"
          }
        ],
        "moralTe": "🌟 పిల్లల నీతి: ఎవరు ఏమన్నా దేవునికి ప్రార్థించడం మానొద్దు—నమ్మకంగా ఉండేవారిని దేవుడు ఎప్పుడూ ఒంటరిగా వదిలేయడు.",
        "moralEn": "🌟 Kid’s Lesson: Never stop talking to God—even on scary days, He hears your prayers and stays right beside you."
      },
      {
        "id": "jonah",
        "bookId": 32,
        "ch": 2,
        "img": "./images/story-jonah.jpg",
        "refTe": "యోనా 1–3",
        "refEn": "Jonah 1–3",
        "titleTe": "యోనా & మహా చేప కథ",
        "titleEn": "Jonah, the Storm & the Great Fish",
        "summaryTe": "దేవుని నుండి పారిపోయిన యోనా ప్రార్థన విని రెండవ అవకాశం ఇచ్చిన దేవుడు.",
        "summaryEn": "How God caught a runaway prophet, heard his prayer inside a giant fish, and gave him a second chance.",
        "scenes": [
          {
            "img": "./images/story-jonah.jpg",
            "textTe": "ఒకరోజు దేవుడు ప్రవక్తయైన యోనాతో \"లేచి నినెవె అనే పెద్ద పట్టణానికి వెళ్ళు. అక్కడి ప్రజలకు చెడు పనులు మాని మంచిగా మారమని చెప్పు\" అన్నాడు. కానీ నినెవె ప్రజలు తనకు నచ్చరని యోనా వ్యతిరేక దిశలో ఓడ ఎక్కి పారిపోయాడు!",
            "textEn": "One day God told Jonah, \"Go to the big city of Nineveh and tell the people to stop being bad and turn back to Me.\" Jonah didn’t want to go there at all—so he ran to the docks and jumped on a boat sailing the opposite way!"
          },
          {
            "img": "./images/story-jonah.jpg",
            "textTe": "ఓడ సముద్రం మధ్యలోకి వెళ్ళగానే దేవుడు పెద్ద తుఫానును పంపాడు. అలలు కొండల్లా లేచి ఓడ మునిగిపోబోయింది! నావికులు భయపడి సామాన్లన్నీ నీళ్ళలో పడేశారు. యోనా ధైర్యంగా \"ఈ తుఫాను నా వల్లే వచ్చింది, నన్ను సముద్రంలో వేయండి\" అన్నాడు.",
            "textEn": "Out on the sea, God sent a huge, howling storm! Giant waves tossed the ship like a toy. The scared sailors cried out for help. Jonah admitted, \"This storm is my fault for running from God—throw me into the sea and it will grow calm.\""
          },
          {
            "img": "./images/story-jonah.jpg",
            "textTe": "నావికులు యోనాను నీళ్ళలో వేయగానే తుఫాను వెంటనే ఆగిపోయింది! నీళ్ళలో మునిగిపోతున్న యోనాను కాపాడటానికి దేవుడు ఒక మహా చేపను పంపాడు. ఆ చేప గబుక్కున యోనాను మింగేసింది. మూడు పగళ్ళు, మూడు రాత్రులు యోనా ఆ చీకటి కడుపులో ఉండిపోయాడు.",
            "textEn": "The moment Jonah splashed into the waves, the storm stopped! As Jonah sank deep, God sent an enormous fish to swallow him whole and keep him alive. For three dark days and nights, Jonah sat inside the belly of the big fish."
          },
          {
            "img": "./images/story-jonah.jpg",
            "textTe": "ఆ చీకటిలో యోనా తన తప్పును తెలుసుకున్నాడు. పశ్చాత్తాపంతో \"ప్రభూ! నన్ను క్షమించు, నేను నీ మాట వింటాను\" అని హృదయపూర్వకంగా ప్రార్థించాడు. దేవుడు యోనా ప్రార్థనను ఆలకించి చేపకు ఆజ్ఞాపించగా, అది యోనాను సురక్షితంగా ఒడ్డున వదిలివేసింది!",
            "textEn": "Inside that fish, Jonah finally felt truly sorry and prayed, \"Lord, please forgive me! I will obey You now!\" God heard his prayer, and the big fish swam to the beach and gently spat Jonah right out onto dry sand!"
          },
          {
            "img": "./images/sunrise.jpg",
            "textTe": "ఈసారి యోనా వెంటనే నినెవెకు వెళ్ళి దేవుని సందేశం చెప్పాడు. రాజు నుండి చిన్నపిల్లల వరకు అందరూ తమ తప్పులు తెలుసుకుని దేవుణ్ణి క్షమాపణ అడిగారు. దేవుడు ఆ పట్టణమంతటినీ ప్రేమతో క్షమించి కాపాడాడు!",
            "textEn": "This time Jonah hurried straight to Nineveh and shared God’s message. Every single person—from the king to the families—said sorry and changed their ways. God showed His huge mercy and forgave the whole city!"
          }
        ],
        "moralTe": "🌟 పిల్లల నీతి: మనం తప్పు చేసి పారిపోవాలని చూసినా, నిజాయితీగా సారీ చెప్తే దేవుడు ప్రేమతో క్షమించి రెండో అవకాశం ఇస్తాడు.",
        "moralEn": "🌟 Kid’s Lesson: You can’t run away from God—and when you say sorry from the heart, He always gives second chances!"
      },
      {
        "id": "nativity",
        "bookId": 42,
        "ch": 2,
        "img": "./images/nativity.jpg",
        "refTe": "లూకా 2",
        "refEn": "Luke 2",
        "titleTe": "బెత్లెహేములో బాలయేసు జననం",
        "titleEn": "The Night Baby Jesus Was Born",
        "summaryTe": "పశువుల పాకలో జన్మించి, దేవదూతలు పాటలు పాడిన ఆ అద్భుత రాత్రి.",
        "summaryEn": "Mary, Joseph, singing angels, shepherds, and the bright Bethlehem star.",
        "scenes": [
          {
            "img": "./images/nativity.jpg",
            "textTe": "రోమా చక్రవర్తి అందరూ తమ స్వగ్రామానికి వెళ్ళి పేర్లు రాయించుకోవాలని ఆజ్ఞాపించాడు. యోసేపు, మరియ చాలా దూరం ప్రయాణం చేసి బెత్లెహేము పట్టణానికి చేరుకున్నారు. అప్పటికే పట్టణంలో ఎక్కడ చూసినా జనం నిండిపోయారు—వారికి ఉండటానికి ఒక్క గది కూడా దొరకలేదు.",
            "textEn": "Long ago, Mary and Joseph traveled a long, dusty road to Bethlehem to be counted by the ruler’s decree. The tiny town was overflowing with visitors, so there wasn’t a single empty room left at any inn."
          },
          {
            "img": "./images/nativity.jpg",
            "textTe": "చివరగా ఒక దయాళువైన సత్రపు యజమాని వారికి చిన్న పశువుల పాకను ఇచ్చాడు. ఆ నిశ్శబ్ద రాత్రి, లోక రక్షకుడైన బాలయేసు జన్మించాడు! మరియ ఆ చిన్నారిని మెత్తని బట్టలలో చుట్టి, పశువుల గడ్డి తొట్టిలో ప్రేమతో పడుకోబెట్టింది.",
            "textEn": "Finally, they found shelter in a quiet stable where animals rested. That very night, baby Jesus—God’s own Son—was born! Mary wrapped Him snugly in warm cloths and laid Him gently in a manger filled with soft hay."
          },
          {
            "img": "./images/sunrise.jpg",
            "textTe": "అదే రాత్రి, పొలాల్లో గొర్రెలను కాస్తున్న కాపరుల ముందు ఆకాశం వెలుగుతో నిండిపోయింది! ఒక దేవదూత కనిపించి \"భయపడకండి! మీ కోసం రక్షకుడు జన్మించాడు!\" అన్నాడు. వెంటనే వేలాది దేవదూతలు \"సర్వోన్నతమైన స్థలములలో దేవునికి మహిమ!\" అని పాడారు.",
            "textEn": "Out on the nearby hills, shepherds watching their sheep suddenly saw the dark sky explode with golden light! An angel smiled and announced, \"Don’t be afraid! Today a Savior has been born!\" Then a whole choir of angels sang joyfully to God."
          },
          {
            "img": "./images/shepherd.jpg",
            "textTe": "దేవదూతలు వెళ్ళిపోయాక గొర్రెల కాపరులు ఉత్సాహంతో బెత్లెహేముకు పరిగెత్తారు. దేవదూత చెప్పినట్లే గడ్డి తొట్టిలో పడుకున్న చిన్నారి యేసును చూసి, మోకాళ్ళపై కూర్చుని దేవునికి వందనాలు చెప్పారు. ఆ శుభవార్తను అందరికీ సంతోషంగా పంచారు.",
            "textEn": "The excited shepherds hurried into Bethlehem to see for themselves. When they found Mary, Joseph, and tiny Jesus sleeping peacefully in the manger, they worshipped Him and joyfully told everyone on the street what they had seen!"
          },
          {
            "img": "./images/nativity.jpg",
            "textTe": "తూర్పు దేశం నుండి వచ్చిన జ్ఞానులు కూడా ఒక పెద్ద ప్రకాశించే నక్షత్రాన్ని వెంబడిస్తూ వచ్చి, బాలయేసుకు బంగారము, సాంబ్రాణి, బోళము బహుమతులుగా సమర్పించారు. ఆ రాత్రి ఈ ప్రపంచానికి దేవుని అతి పెద్ద ప్రేమ బహుమతి వచ్చింది!",
            "textEn": "Later, wise men followed a dazzling star from the far East, bringing gifts of gold, frankincense, and myrrh to honor the newborn King. Jesus came down from heaven to show the whole world how deeply God loves us!"
          }
        ],
        "moralTe": "🌟 పిల్లల నీతి: యేసు ప్రభువు గొప్ప రాజైనప్పటికీ, మనందరినీ ప్రేమించడానికి ఒక చిన్న పాపగా ఎంతో దీనంగా ఈ లోకానికి వచ్చాడు.",
        "moralEn": "🌟 Kid’s Lesson: Jesus is God’s greatest gift of love to everyone—rich or poor, big or small."
      },
      {
        "id": "loaves",
        "bookId": 43,
        "ch": 6,
        "img": "./images/story-loaves.jpg",
        "refTe": "యోహాను 6",
        "refEn": "John 6",
        "titleTe": "చిన్న బాలుడి 5 రొట్టెలు & 2 చేపలు",
        "titleEn": "The Boy Who Shared His Lunch",
        "summaryTe": "ఒక అబ్బాయి ఇచ్చిన చిన్న భోజనాన్ని యేసు 5,000 మందికి పైగా పంచిన అద్భుతం.",
        "summaryEn": "How Jesus blessed one boy’s small lunch to feed more than 5,000 hungry people.",
        "scenes": [
          {
            "img": "./images/story-loaves.jpg",
            "textTe": "ఒకరోజు గలిలయ సముద్రం ప్రక్కన ఉన్న కొండపై యేసు ప్రభువు ప్రేమగా బోధిస్తూ, జబ్బుపడినవారిని బాగుచేస్తున్నాడు. ఆయన మాటలు వినడానికి దాదాపు 5,000 మంది పురుషులు, ఎంతోమంది తల్లులు, చిన్నపిల్లలు తరలివచ్చారు.",
            "textEn": "One sunny afternoon by the Sea of Galilee, a gigantic crowd—5,000 men plus lots of women and children—gathered on a green hillside just to listen to Jesus’ wonderful stories and watch Him heal the sick."
          },
          {
            "img": "./images/galilee.jpg",
            "textTe": "సాయంత్రం అయ్యేసరికి అందరికీ ఆకలి వేయడం మొదలైంది! శిష్యులు \"యేసయ్యా, దగ్గరలో దుకాణాలు లేవు, వీళ్ళందరికీ భోజనం ఎక్కడి నుండి వస్తుంది?\" అని కంగారుపడ్డారు. కానీ యేసుకి అప్పుడే ఒక అద్భుతమైన ఆలోచన ఉంది.",
            "textEn": "As the sun dipped low, everyone’s tummies began to rumble! The disciples worried, \"Lord, there are no stores out here—we don’t have enough money to buy dinner for all these people!\" But Jesus already knew what He was going to do."
          },
          {
            "img": "./images/story-loaves.jpg",
            "textTe": "శిష్యుడైన ఆంద్రెయ ఒక చిన్న బాలుడిని యేసు దగ్గరకు తీసుకొచ్చాడు. ఆ అబ్బాయి తన లంచ్ బాక్స్ చూపిస్తూ \"నా దగ్గర 5 చిన్న బార్లీ రొట్టెలు, 2 చిన్న చేపలు ఉన్నాయి... ఇవి సరిపోతాయి అనుకుంటే తీసుకోండి!\" అని సంతోషంగా ఇచ్చాడు.",
            "textEn": "Then Andrew brought forward a kind little boy who held up his lunch: five small barley loaves and two tiny fish. Even though it looked way too small for such a huge crowd, the boy gladly shared everything he had with Jesus!"
          },
          {
            "img": "./images/story-loaves.jpg",
            "textTe": "యేసు ప్రజలందరినీ పచ్చని గడ్డిపై వరుసగా కూర్చోబెట్టాడు. ఆ రొట్టెలను, చేపలను చేతిలోకి తీసుకుని ఆకాశం వైపు చూసి పరలోకపు తండ్రికి కృతజ్ఞతా ప్రార్థన చేశాడు. తర్వాత వాటిని తుంచి శిష్యులకు అందరికీ పంచమని ఇచ్చాడు.",
            "textEn": "Jesus told everyone to sit down comfortably on the soft green grass. Holding the boy’s little lunch, He looked up to heaven, smiled, and prayed a thank-you prayer to God. Then He broke the bread and started handing it out!"
          },
          {
            "img": "./images/story-loaves.jpg",
            "textTe": "ఆశ్చర్యం! శిష్యులు ఎంత పంచుతున్నా గంపలలో రొట్టెలు, చేపలు అయిపోనే లేదు! ప్రతి ఒక్కరూ కడుపునిండా తిన్నారు. చివరకు మిగిలిన ముక్కలను సేకరించగా 12 నిండు గంపలు వచ్చాయి! ఒక చిన్న అబ్బాయి పంచుకోవడంతో ఎంత పెద్ద అద్భుతం జరిగిందో చూశారా!",
            "textEn": "The miracle amazed everyone—the more the disciples handed out, the more bread and fish appeared! Every single person ate until completely full, and the helpers collected 12 full baskets of leftovers! What a joy came from one boy sharing his lunch!"
          }
        ],
        "moralTe": "🌟 పిల్లల నీతి: మన దగ్గర ఉన్నది చిన్నదైనా సరే, ప్రేమతో ఇతరులతో పంచుకుంటే యేసు దానిని గొప్పగా ఆశీర్వదిస్తాడు.",
        "moralEn": "🌟 Kid’s Lesson: Even a tiny gift becomes a huge miracle when you gladly share it with Jesus and others."
      },
      {
        "id": "storm",
        "bookId": 41,
        "ch": 4,
        "img": "./images/story-storm.jpg",
        "refTe": "మార్కు 4",
        "refEn": "Mark 4",
        "titleTe": "తుఫానును నిమ్మళపరచిన యేసు",
        "titleEn": "Jesus Calms the Furious Storm",
        "summaryTe": "భయంకరమైన తుఫానును ఒక్క మాటతో శాంతింపజేసిన యేసు ప్రభువు.",
        "summaryEn": "When waves crashed over the disciples’ boat, one word from Jesus calmed the sea.",
        "scenes": [
          {
            "img": "./images/galilee.jpg",
            "textTe": "రోజంతా ప్రజలకు బోధించి అలసిపోయిన యేసు సాయంత్రం శిష్యులతో \"మనం దోనెలో అవతలి ఒడ్డుకు వెళ్దాం\" అన్నాడు. దోనె ప్రశాంతంగా నీళ్ళలో వెళ్తుండగా, యేసు వెనుక దిండుపై తలపెట్టి గాఢంగా నిద్రపోయాడు.",
            "textEn": "After a long, busy day of teaching crowds, Jesus climbed into a wooden boat with His disciples to sail across the Sea of Galilee. Tired from His work, Jesus rested His head on a cushion in the back and fell fast asleep."
          },
          {
            "img": "./images/story-storm.jpg",
            "textTe": "కొద్దిసేపటికే ఆకాశం చీకటిగా మారి భయంకరమైన గాలితుఫాను లేచింది! పెద్ద అలలు దోనెను అటుఇటూ ఊపేస్తూ లోపలికి నీళ్ళు పోస్తున్నాయి. అనుభవం ఉన్న జాలర్లైన శిష్యులు కూడా ఇక దోనె మునిగిపోతుందని భయపడిపోయారు!",
            "textEn": "Suddenly, black clouds rolled in and a wild wind roared across the lake! Huge waves crashed over the sides, filling the boat with water. Even the fishermen friends thought the boat was going to sink!"
          },
          {
            "img": "./images/story-storm.jpg",
            "textTe": "వారు పరుగెత్తుకుంటూ వెళ్ళి \"యేసయ్యా! మేము మునిగిపోతున్నాము, నీకు చింతలేదా? త్వరగా లేచి మమ్మల్ని కాపాడు!\" అని యేసును నిద్రలేపారు.",
            "textEn": "Panicking, they ran to the back of the boat and shook Jesus awake, crying out: \"Teacher, don’t You care that we’re drowning? Please save us!\""
          },
          {
            "img": "./images/story-storm.jpg",
            "textTe": "యేసు నెమ్మదిగా లేచి, ఆ గర్జిస్తున్న గాలిని సముద్రాన్ని చూసి గట్టిగా \"నిమ్మళమై ఊరకుండుము!\" అన్నాడు. క్షణంలో గాలి ఆగిపోయింది! పెద్ద అలలు వెంటనే అద్దంలా ప్రశాంతమైపోయాయి!",
            "textEn": "Jesus stood up calmly in the rocking boat, looked at the howling wind and wild waves, and spoke gently but firmly: \"Quiet! Be still!\" Instantly, the wind died down and the lake turned as smooth as glass!"
          },
          {
            "img": "./images/galilee.jpg",
            "textTe": "యేసు ప్రేమగా శిష్యులను చూసి \"ఎందుకు ఇంత భయపడ్డారు? మీకు నాపై ఇంకా నమ్మకం లేదా?\" అన్నాడు. శిష్యులు ఆశ్చర్యంతో \"అబ్బో! గాలి, సముద్రం కూడా ఈయన మాట వింటున్నాయే, ఈయన ఎంత గొప్ప దేవుడు!\" అని ఒకరితో ఒకరు చెప్పుకున్నారు.",
            "textEn": "Jesus smiled kindly at His amazed friends and asked, \"Why were you so afraid? Do you still have no faith?\" Whispering in wonder, the disciples said, \"Who is this? Even the wind and the waves obey Him!\""
          }
        ],
        "moralTe": "🌟 పిల్లల నీతి: రాత్రి చీకటిగా ఉన్నా, మనసులో భయం వేసినా యేసు మనతోనే ఉన్నాడు—ఆయన్ను పిలిస్తే వెంటనే శాంతి ఇస్తాడు.",
        "moralEn": "🌟 Kid’s Lesson: No storm is bigger than Jesus—when you feel scared, call on Him and He brings peace."
      },
      {
        "id": "samaritan",
        "bookId": 42,
        "ch": 10,
        "img": "./images/story-samaritan.jpg",
        "refTe": "లూకా 10",
        "refEn": "Luke 10",
        "titleTe": "దయగల మంచి సమరయుడు",
        "titleEn": "The Kind Good Samaritan",
        "summaryTe": "ఆపదలో ఉన్న ప్రతి ఒక్కరికీ సహాయం చేయడమే నిజమైన ప్రేమ అని చెప్పిన యేసు కథ.",
        "summaryEn": "Jesus’ famous story showing that a true neighbor helps anyone in need.",
        "scenes": [
          {
            "img": "./images/story-samaritan.jpg",
            "textTe": "ఒక పండితుడు యేసు దగ్గరకు వచ్చి \"నేను ఎవరిని ప్రేమించాలి? నా పొరుగువారు ఎవరు?\" అని అడిగాడు. అప్పుడు యేసు అందరికీ అర్థమయ్యేలా ఒక హృదయాన్ని తాకే కథ చెప్పడం మొదలుపెట్టాడు.",
            "textEn": "One day a teacher asked Jesus, \"Who is my neighbor that I should love?\" Instead of a hard answer, Jesus smiled and told a wonderful story everyone could picture."
          },
          {
            "img": "./images/story-samaritan.jpg",
            "textTe": "ఒక ప్రయాణికుడు యెరూషలేము నుండి యెరికోకు ఒంటరిగా నడుచుకుంటూ వెళ్తున్నాడు. దారిలో కొందరు దొంగలు దాడి చేసి, అతని బట్టలు డబ్బు లాక్కుని, గట్టిగా కొట్టి రోడ్డు ప్రక్కన వదిలేశారు. అతను కదలలేక సహాయం కోసం చూస్తూ పడి ఉన్నాడు.",
            "textEn": "A traveler was walking down a rocky road from Jerusalem to Jericho when robbers jumped out! They stole everything he had, hurt him badly, and left him all alone on the side of the road."
          },
          {
            "img": "./images/story-samaritan.jpg",
            "textTe": "కొద్దిసేపటికి ఒక యాజకుడు ఆ దారిలో వచ్చాడు. గాయపడిన మనిషిని చూసి కూడా, ఆగకుండా అవతలి ప్రక్క నుండి దాటిపోయాడు! తర్వాత ఒక లేవీయుడు వచ్చి, ఒక్క క్షణం చూసి అతనూ సహాయం చేయకుండా వెళ్ళిపోయాడు.",
            "textEn": "Soon a priest walked by—but when he saw the hurt man, he crossed to the other side and hurried away! Next, a temple helper walked past, peeked over, and kept walking without helping either."
          },
          {
            "img": "./images/story-samaritan.jpg",
            "textTe": "చివరగా అటువైపు ఒక సమరయుడు వచ్చాడు. సాధారణంగా ఆ రెండు ప్రాంతాలవారు మాట్లాడుకోరు—కానీ ఈ సమరయుడి హృదయం జాలితో కరిగిపోయింది! వెంటనే ఆగి, గాయాలను శుభ్రం చేసి మందు రాసి, కట్టుకట్టి తన గాడిదపై కూర్చోబెట్టుకుని సత్రానికి తీసుకెళ్ళాడు.",
            "textEn": "Finally, a Samaritan man rode by. Even though people from their towns usually didn’t get along, his heart filled with kindness! He cleaned and bandaged the man’s hurts, lifted him onto his own donkey, and took him to an inn."
          },
          {
            "img": "./images/story-samaritan.jpg",
            "textTe": "ఆ సమరయుడు సత్రపు యజమానికి డబ్బు ఇచ్చి \"ఈయన్ను జాగ్రత్తగా చూసుకోండి, ఇంకేమైనా ఖర్చయితే తిరిగి వచ్చాక ఇస్తాను\" అన్నాడు. కథ ముగించి యేసు \"వీరిలో ఎవరు నిజమైన పొరుగువారు? మీరు కూడా ఆలాగే దయ చూపండి!\" అని బోధించాడు.",
            "textEn": "He even paid the innkeeper to take care of the traveler until he got well! Jesus asked, \"Which of these three was a true neighbor?\" The teacher answered, \"The one who showed mercy.\" Jesus said, \"Go and do the same!\""
          }
        ],
        "moralTe": "🌟 పిల్లల నీతి: ఎవరి కులమైనా, భాషయినా సరే—కష్టంలో ఉన్నవారికి సహాయం చేయడమే దేవుడు కోరుకునే నిజమైన ప్రేమ.",
        "moralEn": "🌟 Kid’s Lesson: Anyone who needs a helping hand is our neighbor—let’s choose kindness every day!"
      },
      {
        "id": "prodigal",
        "bookId": 42,
        "ch": 15,
        "img": "./images/story-prodigal.jpg",
        "refTe": "లూకా 15",
        "refEn": "Luke 15",
        "titleTe": "తిరిగి ఇంటికి వచ్చిన చిన్న కుమారుడు",
        "titleEn": "The Lost Son Who Came Home",
        "summaryTe": "ఎంత పెద్ద తప్పు చేసినా ప్రేమతో కౌగిలించుకునే తండ్రి హృదయం కథ.",
        "summaryEn": "Jesus’ heartwarming story about God’s forgiving welcome when we come home.",
        "scenes": [
          {
            "img": "./images/story-prodigal.jpg",
            "textTe": "ఒక ప్రేమగల తండ్రికి ఇద్దరు కొడుకులు ఉండేవారు. ఒకరోజు చిన్న కొడుకు \"నాన్నా, నాకు వచ్చే ఆస్తి వాటా ఇప్పుడే ఇచ్చేయండి, నేను దూరంగా వెళ్ళి నాకు నచ్చినట్లు బతుకుతాను\" అని అడిగాడు. తండ్రి బాధపడినా అతని వాటాను ఇచ్చాడు.",
            "textEn": "A loving father had two sons. One day the younger son said, \"Dad, give me my share of your money now—I want to go far away and live my own way!\" With a heavy heart, the father gave it to him."
          },
          {
            "img": "./images/story-prodigal.jpg",
            "textTe": "ఆ కొడుకు దూరదేశానికి వెళ్ళి డబ్బంతా అల్లరి పనులకు, అనవసర ఖర్చులకు వృథా చేసేశాడు. సరిగ్గా అప్పుడే ఆ దేశంలో కరువు వచ్చింది! డబ్బు అయిపోయింది, స్నేహితులంతా వెళ్ళిపోయారు. తినడానికి ఏమీ లేక పందులను కాసే పనిలో చేరాడు.",
            "textEn": "The son traveled far away and wasted every coin on silly, selfish things. Soon a famine hit, his money was gone, and all his \"friends\" vanished. Hungry and alone, he got a job feeding pigs in a muddy field."
          },
          {
            "img": "./images/story-prodigal.jpg",
            "textTe": "ఒకరోజు అతను కూర్చుని \"నా తండ్రి ఇంట్లో పనివారికి కూడా కడుపునిండా భోజనం దొరుకుతుంది, నేనేమో ఇక్కడ ఆకలితో చస్తున్నాను! నేను తిరిగి వెళ్ళి నాన్నకు సారీ చెప్పి, కనీసం ఒక పనివాడిలా ఉండనివ్వమని అడుగుతాను\" అని నిర్ణయించుకున్నాడు.",
            "textEn": "Sitting there hungry, he finally remembered home: \"Even the workers in my father’s house have plenty to eat! I’ll walk back home, tell Dad I’m truly sorry, and ask to be just one of his helpers.\""
          },
          {
            "img": "./images/story-prodigal.jpg",
            "textTe": "ఇంటికి దగ్గరకు వస్తుండగానే ఒక అద్భుతం జరిగింది! ఆ ప్రేమగల తండ్రి రోజూలాగే దారివైపు చూస్తున్నాడు. దూరం నుండే తన కొడుకును గుర్తుపట్టి, ఆగకుండా పరుగెత్తుకుంటూ వచ్చి గట్టిగా కౌగిలించుకుని ముద్దుపెట్టుకున్నాడు!",
            "textEn": "While the son was still far down the road, guess who spotted him? His loving father had been watching and waiting every day! He hiked up his robe, ran straight to his son, threw his arms around him, and hugged him tight!"
          },
          {
            "img": "./images/story-prodigal.jpg",
            "textTe": "కొడుకు \"నాన్నా, నన్ను క్షమించు!\" అని ఏడుస్తుండగా తండ్రి పనివారిని పిలిచి \"త్వరగా మంచి బట్టలు, ఉంగరం, చెప్పులు తీసుకురండి! నా తప్పిపోయిన కొడుకు తిరిగి దొరికాడు, పెద్ద విందు చేద్దాం!\" అని సంతోషపడ్డాడు. పరలోకపు తండ్రి మనల్ని కూడా అంతే ప్రేమిస్తాడు!",
            "textEn": "As the son apologized, the father joyfully called out, \"Bring the finest robe, a shiny ring, and sandals! Let’s celebrate—my lost son is home safe!\" Jesus told this story so we always know how eagerly God forgives and loves us."
          }
        ],
        "moralTe": "🌟 పిల్లల నీతి: మనం ఎంత దూరం వెళ్ళినా, తప్పు ఒప్పుకుని తిరిగి వస్తే దేవుడు ఎప్పుడూ తెరిచిన చేతులతో మనల్ని కౌగిలించుకుంటాడు.",
        "moralEn": "🌟 Kid’s Lesson: No matter what mistake we make, God is always waiting to forgive us with a giant welcome hug."
      },
      {
        "id": "zacchaeus",
        "bookId": 42,
        "ch": 19,
        "img": "./images/story-zacchaeus.jpg",
        "refTe": "లూకా 19",
        "refEn": "Luke 19",
        "titleTe": "చెట్టుమీద కూర్చున్న చిన్న జక్కయ్య",
        "titleEn": "Little Zacchaeus in the Sycamore Tree",
        "summaryTe": "యేసు ప్రేమతో పేరు పెట్టి పిలిచినప్పుడు మారిపోయిన జక్కయ్య కథ.",
        "summaryEn": "How climbing a tree to see Jesus changed Zacchaeus’ heart forever.",
        "scenes": [
          {
            "img": "./images/story-zacchaeus.jpg",
            "textTe": "యెరికో పట్టణంలో జక్కయ్య అనే పెద్ద ధనవంతుడు ఉండేవాడు. అతను ప్రజల నుండి అవసరానికి మించి పన్నులు వసూలు చేసేవాడు కాబట్టి ఎవరూ అతనితో స్నేహం చేయలేదు. దానికితోడు జక్కయ్య చాలా పొట్టిగా ఉండేవాడు!",
            "textEn": "In the busy city of Jericho lived a rich tax collector named Zacchaeus. Nobody liked him because he often took extra money that didn’t belong to him. Plus, Zacchaeus was very short!"
          },
          {
            "img": "./images/story-zacchaeus.jpg",
            "textTe": "ఒకరోజు యేసు ప్రభువు యెరికో గుండా వస్తున్నాడని తెలిసింది. జక్కయ్యకు యేసు ఎలా ఉంటాడో చూడాలని ఎంతో ఆశగా ఉంది. కానీ జనాలంతా అడ్డుగా నిలబడటంతో అతనికి ఏమీ కనిపించలేదు!",
            "textEn": "One exciting day, everyone shouted, \"Jesus is coming through Jericho!\" Zacchaeus really wanted to see Jesus—but the crowd was packed shoulder to shoulder, and being so short, he couldn’t peek over anyone’s head."
          },
          {
            "img": "./images/story-zacchaeus.jpg",
            "textTe": "వెంటనే జక్కయ్య ఓ మంచి ఉపాయం చేశాడు! ముందుకు పరుగెత్తి, దారి ప్రక్కన ఉన్న ఒక పెద్ద మేడి చెట్టును చకచకా ఎక్కి కొమ్మమీద కూర్చున్నాడు. \"అమ్మయ్య, ఇక్కడి నుండి యేసు బాగా కనిపిస్తాడు!\" అనుకున్నాడు.",
            "textEn": "So Zacchaeus had a clever idea! He ran ahead down the road and scrambled right up into the branches of a big leafy sycamore tree. \"Aha! Now I can see Jesus clearly,\" he grinned."
          },
          {
            "img": "./images/story-zacchaeus.jpg",
            "textTe": "యేసు సరిగ్గా ఆ చెట్టు క్రిందకు వచ్చి ఆగి, పైకి చూసి చిరునవ్వు నవ్వాడు! \"జక్కయ్యా! త్వరగా దిగిరా, ఈరోజు నేను నీ ఇంటికే భోజనానికి రావాలి!\" అన్నాడు. యేసు తన పేరు పెట్టి పిలవడంతో జక్కయ్య ఆనందంతో ఎగిరి గంతేసి దిగివచ్చాడు!",
            "textEn": "When Jesus reached that exact tree, He stopped, looked straight up into the leaves, and smiled warmly: \"Zacchaeus, hurry down! I want to come stay at your house today!\" Thrilled that Jesus even knew his name, Zacchaeus slid down right away!"
          },
          {
            "img": "./images/story-zacchaeus.jpg",
            "textTe": "యేసు ప్రేమను చూసి జక్కయ్య హృదయం పూర్తిగా మారిపోయింది! \"యేసయ్యా, నా ఆస్తిలో సగం పేదలకు ఇస్తాను, ఎవరికైనా మోసం చేసి ఉంటే నాలుగు రెట్లు తిరిగి ఇచ్చేస్తాను!\" అన్నాడు. యేసు సంతోషించి \"ఈరోజు ఈ ఇంటికి రక్షణ వచ్చింది!\" అన్నాడు.",
            "textEn": "Being treated with Jesus’ love completely changed Zacchaeus’ heart! He promised joyfully, \"Lord, I will give half of all I have to the poor, and pay back four times more to anyone I cheated!\" Jesus smiled and said, \"Today salvation has come to this house!\""
          }
        ],
        "moralTe": "🌟 పిల్లల నీతి: మనం తప్పులు చేసినా యేసు మన పేరు పెట్టి పిలిచి ప్రేమిస్తాడు—ఆయన ప్రేమ మనల్ని మంచివారిగా మారుస్తుంది.",
        "moralEn": "🌟 Kid’s Lesson: Jesus knows your name, loves you deeply, and helps your heart grow kind and generous."
      },
      {
        "id": "resurrection",
        "bookId": 43,
        "ch": 20,
        "img": "./images/story-resurrection.jpg",
        "refTe": "యోహాను 19–20",
        "refEn": "John 19–20",
        "titleTe": "ఖాళీ సమాధి — యేసు తిరిగి లేచాడు!",
        "titleEn": "The Empty Tomb — Jesus Is Alive!",
        "summaryTe": "దుఃఖాన్ని శాశ్వత సంతోషంగా మార్చిన ఆదివారం ఉదయపు మహా అద్భుతం.",
        "summaryEn": "How Sunday morning turned everyone’s tears into everlasting joy.",
        "scenes": [
          {
            "img": "./images/cross.jpg",
            "textTe": "యేసు మనందరినీ ఎంతో ప్రేమించి, మన తప్పులన్నింటినీ క్షమించడానికి సిలువపై తన ప్రాణం ఇచ్చాడు. ఆయన స్నేహితులు, తల్లి చాలా ఏడుస్తూ ఆయన శరీరాన్ని ఒక రాతి గుహ సమాధిలో ఉంచారు. దాని ముందు పెద్ద రాయిని దొర్లించి మూసేశారు.",
            "textEn": "Because Jesus loved us so much, He gave His life on the cross so our sins could be forgiven. Feeling heartbroken, His friends placed Him gently in a stone cave tomb and rolled a huge heavy rock across the doorway."
          },
          {
            "img": "./images/story-resurrection.jpg",
            "textTe": "శనివారం నిశ్శబ్దంగా గడిచిపోయింది. ఆదివారం తెల్లవారుజామున ఇంకా చీకటి ఉండగానే, మగ్దలేనే మరియ సమాధి దగ్గరకు వెళ్ళింది. కానీ అక్కడ చూసి ఒక్కసారిగా ఆశ్చర్యపోయింది—ఆ పెద్ద రాయి ఎప్పుడో దొర్లించబడి, సమాధి తెరిచి ఉంది!",
            "textEn": "Saturday felt long and sad. Early on Sunday morning, while the sky was just turning pink, Mary Magdalene walked to the tomb. She gasped in shock—the gigantic stone had been rolled right away, and the tomb was wide open!"
          },
          {
            "img": "./images/story-resurrection.jpg",
            "textTe": "మరియ పరుగెత్తి పేతురు, యోహానులను పిలుచుకొచ్చింది. వాళ్ళు లోపల చూసి ఖాళీగా ఉందని తిరిగి వెళ్ళిపోయారు. మరియ మాత్రం అక్కడే నిలబడి ఏడుస్తుండగా, సమాధి లోపల తెల్లని బట్టలలో ఇద్దరు దేవదూతలు \"ఎందుకు ఏడుస్తున్నావు?\" అని అడిగారు.",
            "textEn": "Mary ran to tell Peter and John, who hurried to peek inside and saw only folded cloths—Jesus wasn’t there! Later, while Mary stood outside crying softly, two shining angels in white asked, \"Woman, why are you weeping?\""
          },
          {
            "img": "./images/sunrise.jpg",
            "textTe": "మరియ వెనుకకు తిరిగేసరికి అక్కడ ఒకాయన నిలబడి \"మరియా!\" అని ప్రేమగా పిలిచాడు. ఆ స్వరం వినగానే మరియ ఆనందంతో \"రబ్బూనీ (గురువా)!\" అని గుర్తుపట్టింది! అది సాక్షాత్తూ మరణాన్ని జయించి తిరిగి లేచిన యేసు ప్రభువే!",
            "textEn": "When Mary turned around, someone spoke her name warmly: \"Mary!\" Instantly she knew that loving voice—it was JESUS, alive again! Overwhelmed with joy, she ran straight back to tell all the disciples: \"I have seen the Lord!\""
          },
          {
            "img": "./images/pentecost.jpg",
            "textTe": "ఆ సాయంత్రం యేసు శిష్యుల మధ్యకు వచ్చి \"మీకు సమాధానం కలుగుగాక!\" అని ఆశీర్వదించి, తన చేతులను చూపించాడు. అందరి భయం పోయి మహా సంతోషం నిండింది! యేసు ఇప్పటికీ జీవించి ఉండి, మనందరినీ ప్రేమిస్తూ పరలోకంలో స్థలం సిద్ధం చేస్తున్నాడు.",
            "textEn": "That evening, Jesus appeared right among His friends, saying, \"Peace be with you!\" Their sadness turned into cheers of pure joy! Best of all, Jesus is still alive today—listening to our prayers and loving us forever!"
          }
        ],
        "moralTe": "🌟 పిల్లల నీతి: యేసు కేవలం కథలో ఉన్న వ్యక్తి కాదు—ఆయన ఈరోజు కూడా జీవించి ఉండి మనకు మంచి స్నేహితుడిగా తోడుంటాడు!",
        "moralEn": "🌟 Kid’s Lesson: Because Jesus is alive forever, we never have to lose hope—He is always with us!"
      },
      {
        "id": "lost-sheep",
        "bookId": 42,
        "ch": 15,
        "img": "./images/shepherd.jpg",
        "refTe": "కీర్తనలు 23 • లూకా 15",
        "refEn": "Psalms 23 • Luke 15",
        "titleTe": "మంచి కాపరి & తప్పిపోయిన గొఱ్ఱెపిల్ల",
        "titleEn": "The Good Shepherd & the Lost Sheep",
        "summaryTe": "వంద గొఱ్ఱెలలో తప్పిపోయిన ఒక్క గొఱ్ఱెపిల్లను కాపరి ప్రేమతో వెతికి భుజంపై ఎత్తుకున్న కథ.",
        "summaryEn": "How a loving shepherd searched for one tiny lost lamb and carried it home with joy.",
        "scenes": [
          {
            "img": "./images/shepherd.jpg",
            "textTe": "ఒక మంచి కాపరికి వంద అందమైన గొఱ్ఱెలు ఉండేవి. ప్రతి ఉదయం ఆయన వాటిని పచ్చని గడ్డి మైదానాలకు, ప్రశాంతమైన నీటి చెలమల దగ్గరకు తీసుకెళ్ళి ఎంతో ప్రేమగా చూసుకునేవాడు. ఆ గొఱ్ఱెలన్నింటికీ కాపరి స్వరం బాగా తెలుసు!",
            "textEn": "A kind shepherd cared for one hundred fluffy sheep. Every morning he led them to soft green grass and cool, quiet streams. Every single lamb knew the shepherd’s gentle voice!"
          },
          {
            "img": "./images/flock.jpg",
            "textTe": "సాయంత్రం చీకటి పడుతుండగా కాపరి గొఱ్ఱెలన్నింటినీ దొడ్డిలోకి పిలిచి ఒక్కొక్కటిగా లెక్కపెట్టాడు: \"...97, 98, 99... అయ్యో! ఒక్క చిన్న గొఱ్ఱెపిల్ల కనిపించడం లేదు!\" అని చాలా దిగులుపడ్డాడు. ఒక అల్లరి గొఱ్ఱెపిల్ల ఆటలాడుతూ దారి తప్పిపోయింది.",
            "textEn": "As the sun began to set, the shepherd led the flock home and counted them: \"...97, 98, 99... Oh no! One little lamb is missing!\" That playful little sheep had wandered too far away and gotten lost."
          },
          {
            "img": "./images/shepherd.jpg",
            "textTe": "\"పోనీలే, నా దగ్గర ఇంకా 99 ఉన్నాయి కదా\" అని కాపరి వదిలేయలేదు! ఆ 99 గొఱ్ఱెలను సురక్షితంగా ఉంచి, తన కర్ర పట్టుకుని కొండలు, ముళ్ళ పొదల మధ్య \"చిన్నారి గొఱ్ఱెపిల్లా, ఎక్కడున్నావు?\" అని పిలుస్తూ వెతకడానికి బయలుదేరాడు.",
            "textEn": "Did the shepherd say, \"Oh well, 99 is enough\"? No! He tucked the 99 safely in the meadow and climbed up rocky hills and dark valleys calling softly, \"Little lamb, where are you?\""
          },
          {
            "img": "./images/shepherd.jpg",
            "textTe": "కొద్దిసేపటికి ఒక రాళ్ళ చాటు నుండి \"మే... మే...\" అని చిన్న ఏడుపు వినిపించింది! ఆ తప్పిపోయిన గొఱ్ఱెపిల్ల భయంతో వణుకుతోంది. కాపరి వెంటనే పరుగెత్తి దానిని కౌగిలించుకుని, ప్రేమతో తన భుజాలపై ఎత్తుకుని ఇంటికి మోసుకొచ్చాడు!",
            "textEn": "At last he heard a tiny frightened \"Baa!\" hiding behind a rocky bush. The shepherd ran over with a huge smile, wrapped the shivering lamb in his arms, lifted it onto his shoulders, and carried it safely all the way home!"
          },
          {
            "img": "./images/flock.jpg",
            "textTe": "ఇంటికి రాగానే కాపరి స్నేహితులందరినీ పిలిచి \"నాతో కలిసి సంతోషించండి! తప్పిపోయిన నా గొఱ్ఱెపిల్ల మళ్ళీ దొరికింది!\" అన్నాడు. యేసు ప్రభువే మన మంచి కాపరి—మనం ఎప్పుడైనా భయపడినా లేదా దారి తప్పినా ఆయన ప్రేమతో మనల్ని వెతికి కాపాడతాడు!",
            "textEn": "Back home, the shepherd cheered with all his friends: \"Rejoice with me! I have found my lost sheep!\" Jesus is our Good Shepherd—no matter what, He knows our name and always loves us!"
          }
        ],
        "moralTe": "🌟 పిల్లల నీతి: యేసు దృష్టిలో మనం ప్రతి ఒక్కరమూ ఎంతో విలువైనవారము—ఆయన ఎప్పుడూ మనల్ని ఒంటరిగా వదిలేయడు!",
        "moralEn": "🌟 Kid’s Lesson: Every single one of us is deeply precious to Jesus—our Good Shepherd never stops loving us!"
      },
      {
        "id": "bless-children",
        "bookId": 41,
        "ch": 10,
        "img": "./images/story-bless-children.jpg",
        "refTe": "మార్కు 10:13-16",
        "refEn": "Mark 10:13-16",
        "titleTe": "చిన్నపిల్లలను దీవించిన యేసయ్య",
        "titleEn": "Jesus Blesses the Little Children",
        "summaryTe": "\"చిన్నపిల్లలను నా యొద్దకు రానియ్యుడి\" అని యేసు ప్రభువు పిల్లలను కౌగిలించుకొని ఆశీర్వదించిన కథ.",
        "summaryEn": "How Jesus smiled warmly, hugged the little children, and blessed every one of them.",
        "scenes": [
          {
            "img": "./images/story-bless-children.jpg",
            "textTe": "ఒకరోజు యేసు ప్రభువు ఒక గ్రామంలో ప్రేమగా బోధిస్తుండగా, చుట్టుపక్కల తల్లులు తమ చిన్నపిల్లలను యేసు దగ్గరకు తీసుకొచ్చారు. \"యేసయ్య మా పిల్లల తలపై చేయి ఉంచి ఆశీర్వదిస్తే ఎంత బాగుండు!\" అని ఆశగా వచ్చారు.",
            "textEn": "One bright day, parents hurried through the village carrying their smiling little boys and girls to meet Jesus. They wanted Jesus to touch their children and say a special blessing over them."
          },
          {
            "img": "./images/story-bless-children.jpg",
            "textTe": "కానీ యేసు శిష్యులు \"యేసయ్య పెద్దవారితో ముఖ్యమైన విషయాలు మాట్లాడుతున్నారు, పిల్లల్ని ఇక్కడికి తీసుకురాకండి, వెళ్ళండి!\" అని అడ్డుకున్నారు. అది చూసి చిన్నపిల్లలు, తల్లులు ఎంతో నిరాశపడ్డారు.",
            "textEn": "Suddenly, the disciples stepped in front and scolded the parents: \"Jesus is way too busy with important grown-ups right now! Please take the children away!\" The families felt very sad."
          },
          {
            "img": "./images/story-bless-children.jpg",
            "textTe": "యేసు అది చూసి వెంటనే శిష్యులను సున్నితంగా వారించి ఇలా అన్నాడు: \"చిన్నపిల్లలను నా యొద్దకు రానియ్యుడి! వారిని ఆపకండి. దేవుని రాజ్యం ఇలాంటి చిన్నపిల్లల వంటివారిదే!\"",
            "textEn": "When Jesus saw this, He wasn’t happy with His disciples. With loving eyes, He said clearly: \"Let the little children come to Me, and do not stop them! The kingdom of God belongs to little ones just like these!\""
          },
          {
            "img": "./images/story-bless-children.jpg",
            "textTe": "వెంటనే పిల్లలందరూ నవ్వుతూ పరుగెత్తుకుంటూ యేసయ్య దగ్గరకు వచ్చారు! యేసు ఒక్కొక్కరినీ ప్రేమతో తన ఒడిలో కూర్చోబెట్టుకుని కౌగిలించుకున్నాడు. ఆయన ముఖంలో ఎంతో సంతోషం, ప్రశాంతత వెల్లివిరిసింది.",
            "textEn": "With big giggles and bright smiles, the children ran right into Jesus’ open arms! Jesus hugged them closely, listened to them laugh, and made every single child feel loved and important."
          },
          {
            "img": "./images/story-bless-children.jpg",
            "textTe": "చివరగా యేసు తన చేతులను ఆ పిల్లల తలలపై ఉంచి అందరినీ ఆశీర్వదించాడు. ఈరోజు కూడా మనం చిన్నవారమైనా సరే, యేసయ్య మన ప్రార్థనలను ఎంతో ఇష్టంగా వింటాడు మరియు మనల్ని ఎల్లప్పుడూ దీవిస్తాడు!",
            "textEn": "Then Jesus gently placed His hands on their heads and blessed every child. Even today, you are never too small for Jesus—He loves hearing your prayers and being your best friend!"
          }
        ],
        "moralTe": "🌟 పిల్లల నీతి: యేసు ప్రభువుకు చిన్నపిల్లలంటే ఎంతో ఇష్టం—మనం ఎప్పుడూ ఆయన దగ్గరకు ధైర్యంగా ప్రార్థనతో వెళ్ళవచ్చు.",
        "moralEn": "🌟 Kid’s Lesson: You are never too small for Jesus—He always has time to listen to you and bless you!"
      }
    ];

    let activeStoryObj = null;
    let activeStorySceneIdx = 0;
    let storyLangMode = STATE.lang === 'en' ? 'en' : 'te';
    let isStoryAudioSpeaking = false;

    function getStoryProgress() {
      const fallback = { completed: [], lastStoryId: null, lastSceneIdx: 0 };
      const parsed = safeJsonParse(localStorage.getItem('tb_story_progress'), fallback);
      if (!parsed || typeof parsed !== 'object') return fallback;
      return {
        completed: Array.isArray(parsed.completed) ? parsed.completed : [],
        lastStoryId: parsed.lastStoryId || null,
        lastSceneIdx: Number.isInteger(parsed.lastSceneIdx) ? parsed.lastSceneIdx : 0
      };
    }

    function saveStoryProgress(storyId, sceneIdx, completedNow = false) {
      const p = getStoryProgress();
      p.lastStoryId = storyId;
      p.lastSceneIdx = sceneIdx;
      if (completedNow && !p.completed.includes(storyId)) {
        p.completed.push(storyId);
      }
      safeStorageSet('tb_story_progress', JSON.stringify(p));
    }

    function getStoryScenes(story) {
      if (Array.isArray(story.scenes) && story.scenes.length > 0) return story.scenes;
      return [{ img: story.img, textTe: story.bodyTe || story.summaryTe, textEn: story.bodyEn || story.summaryEn }];
    }

    function setStoryAudioButtonUI(speaking) {
      isStoryAudioSpeaking = speaking;
      const isEn = storyLangMode === 'en';
      const iconEl = document.getElementById('story-listen-icon');
      const labelEl = document.getElementById('story-listen-label');
      if (iconEl) iconEl.textContent = speaking ? '⏹' : '🔊';
      if (labelEl) labelEl.textContent = speaking ? (isEn ? 'Stop' : 'ఆపండి') : (isEn ? 'Listen' : 'వినండి');
    }

    function stopStoryAudio() {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      setStoryAudioButtonUI(false);
    }

    function setStoryLangMode(mode) {
      stopStoryAudio();
      storyLangMode = (mode === 'en' || mode === 'both') ? mode : 'te';
      renderStoryScene();
    }

    function renderStoryScene() {
      if (!activeStoryObj) return;
      const isEn = storyLangMode === 'en';
      const isBoth = storyLangMode === 'both';
      const scenes = getStoryScenes(activeStoryObj);
      const total = scenes.length;
      activeStorySceneIdx = Math.max(0, Math.min(activeStorySceneIdx, total - 1));
      const scene = scenes[activeStorySceneIdx];
      const isLast = activeStorySceneIdx === total - 1;

      saveStoryProgress(activeStoryObj.id, activeStorySceneIdx, isLast);

      const imgEl = document.getElementById('story-reader-img');
      if (imgEl) imgEl.src = scene.img || activeStoryObj.img;
      document.getElementById('story-scene-badge').textContent = `${activeStorySceneIdx + 1} / ${total}`;
      document.getElementById('story-reader-ref').textContent = isEn ? activeStoryObj.refEn : activeStoryObj.refTe;
      document.getElementById('story-reader-title').textContent = isBoth
        ? `${activeStoryObj.titleTe} • ${activeStoryObj.titleEn}`
        : (isEn ? activeStoryObj.titleEn : activeStoryObj.titleTe);

      document.getElementById('story-reader-text').textContent = isEn ? scene.textEn : scene.textTe;
      const altTextEl = document.getElementById('story-reader-text-alt');
      if (altTextEl) {
        altTextEl.textContent = isBoth ? scene.textEn : '';
        altTextEl.classList.toggle('hidden', !isBoth);
      }

      document.getElementById('story-reader-moral').textContent = isEn ? activeStoryObj.moralEn : activeStoryObj.moralTe;
      const altMoralEl = document.getElementById('story-reader-moral-alt');
      if (altMoralEl) {
        altMoralEl.textContent = isBoth ? activeStoryObj.moralEn : '';
        altMoralEl.classList.toggle('hidden', !isBoth);
      }
      document.getElementById('story-reader-moral-box').classList.toggle('hidden', !isLast);

      ['te', 'en', 'both'].forEach((m) => {
        const b = document.getElementById(`story-lang-${m}`);
        if (!b) return;
        b.className = m === storyLangMode
          ? 'px-2 py-0.5 rounded-md bg-gold-500 text-navy-900'
          : 'px-2 py-0.5 rounded-md text-slate-200 hover:text-white';
      });

      const dotsEl = document.getElementById('story-scene-dots');
      if (dotsEl) {
        const inactiveBg = STATE.darkMode ? '#475569' : '#CBD5E1';
        dotsEl.innerHTML = scenes.map((_, i) => {
          const isAct = i === activeStorySceneIdx;
          return `<button onclick="goToStoryScene(${i})" aria-label="Scene ${i + 1}" style="width: ${isAct ? '24px' : '8px'}; height: 8px; border-radius: 9999px; background-color: ${isAct ? '#D4AF37' : inactiveBg}; border: none; padding: 0; cursor: pointer;" class="transition-all"></button>`;
        }).join('');
      }

      const prevBtn = document.getElementById('btn-story-prev');
      const nextBtn = document.getElementById('btn-story-next');
      prevBtn.disabled = activeStorySceneIdx === 0;
      prevBtn.textContent = isEn ? '◀ Back' : '◀ వెనుకకు';
      nextBtn.textContent = isLast ? (isEn ? '✓ Done' : '✓ పూర్తయింది') : (isEn ? 'Next ▶' : 'తర్వాత ▶');
      setStoryAudioButtonUI(isStoryAudioSpeaking);
      document.getElementById('btn-story-chapter').textContent = isEn ? '📖 Read Full Chapter →' : '📖 అధ్యాయము చదవండి →';
    }

    function openStoryReader(storyId) {
      const story = BIBLE_STORIES.find((s) => s.id === storyId);
      if (!story) return;
      stopStoryAudio();
      activeStoryObj = story;
      storyLangMode = STATE.lang === 'en' ? 'en' : 'te';
      const progress = getStoryProgress();
      const isDone = (progress.completed || []).includes(story.id);
      if (!isDone && progress.lastStoryId === story.id) {
        activeStorySceneIdx = Math.max(0, Math.min(progress.lastSceneIdx || 0, getStoryScenes(story).length - 1));
      } else {
        activeStorySceneIdx = 0;
      }
      renderStoryScene();
      openModal('modal-story-reader');
    }

    function goToStoryScene(idx) {
      stopStoryAudio();
      activeStorySceneIdx = idx;
      renderStoryScene();
    }

    function prevStoryScene() {
      if (activeStorySceneIdx > 0) goToStoryScene(activeStorySceneIdx - 1);
    }

    function nextStoryScene() {
      if (!activeStoryObj) return;
      const total = getStoryScenes(activeStoryObj).length;
      if (activeStorySceneIdx < total - 1) {
        goToStoryScene(activeStorySceneIdx + 1);
      } else {
        saveStoryProgress(activeStoryObj.id, activeStorySceneIdx, true);
        closeStoryModal();
      }
    }

    function closeStoryModal(skipHistoryBack = false) {
      stopStoryAudio();
      closeModal('modal-story-reader', skipHistoryBack);
    }

    function listenCurrentStory() {
      if (!activeStoryObj || !('speechSynthesis' in window)) return;
      if (isStoryAudioSpeaking) {
        stopStoryAudio();
        return;
      }
      stopChapterAudio();
      const isEn = storyLangMode === 'en';
      const scenes = getStoryScenes(activeStoryObj);
      const scene = scenes[activeStorySceneIdx];
      const title = isEn ? activeStoryObj.titleEn : activeStoryObj.titleTe;
      const body = isEn ? scene.textEn : scene.textTe;
      const spoken = activeStorySceneIdx === 0 ? `${title}. ${body}` : body;
      const utter = new SpeechSynthesisUtterance(normalizeTeluguForSpeech(spoken));
      const bestVoice = getBestSpeechVoice(isEn ? 'en' : 'te');
      if (bestVoice) {
        utter.voice = bestVoice;
        utter.lang = bestVoice.lang || (isEn ? 'en-US' : 'te-IN');
      } else {
        utter.lang = isEn ? 'en-US' : 'te-IN';
      }
      utter.rate = STATE.audioSpeed || 1.0;
      utter.onend = () => setStoryAudioButtonUI(false);
      utter.onerror = () => setStoryAudioButtonUI(false);
      setStoryAudioButtonUI(true);
      window.speechSynthesis.speak(utter);
    }

    function shareCurrentStory() {
      if (!activeStoryObj) return;
      const isEn = storyLangMode === 'en';
      const title = isEn ? activeStoryObj.titleEn : `${activeStoryObj.titleTe} (${activeStoryObj.titleEn})`;
      const ref = isEn ? activeStoryObj.refEn : activeStoryObj.refTe;
      const scenes = getStoryScenes(activeStoryObj);
      const body = scenes.map((s) => (isEn ? s.textEn : s.textTe)).join('\n\n');
      const moral = isEn ? activeStoryObj.moralEn : activeStoryObj.moralTe;
      const storyOrigin = (window.location && window.location.origin && window.location.origin.startsWith('http')) ? window.location.origin : 'https://etholybible.vercel.app';
      const msg = `🧒 ${title}\n📖 ${ref}\n\n${body}\n\n${moral}\n\n${storyOrigin}/#home`;
      shareTextSafely(msg);
    }

    function openStoryChapter() {
      if (!activeStoryObj) return;
      const { bookId, ch } = activeStoryObj;
      closeStoryModal();
      chooseChapterFromPicker(bookId, ch);
    }

    // ==================== DAILY BIBLE QUIZ MODULE ====================
    const BIBLE_QUIZ_QUESTIONS = [
      {
        qTe: 'దేవుడు ఈ ప్రపంచాన్ని ఎన్ని రోజులలో సృష్టించాడు?',
        qEn: 'In how many days did God create the world (resting on the 7th)?',
        optsTe: ['3 రోజులు', '6 రోజులు', '12 రోజులు', '40 రోజులు'],
        optsEn: ['3 days', '6 days', '12 days', '40 days'],
        ans: 1,
        refTe: 'ఆదికాండము 1:31 • 2:2',
        refEn: 'Genesis 1:31 • 2:2',
        bookId: 1, ch: 1
      },
      {
        qTe: 'జలప్రళయం నుండి రక్షించబడటానికి పెద్ద ఓడను నిర్మించినదెవరు?',
        qEn: 'Who built the great ark to survive the flood?',
        optsTe: ['అబ్రాహాము', 'మోషే', 'నోవహు', 'దావీదు'],
        optsEn: ['Abraham', 'Moses', 'Noah', 'David'],
        ans: 2,
        refTe: 'ఆదికాండము 6:13-14',
        refEn: 'Genesis 6:13-14',
        bookId: 1, ch: 6
      },
      {
        qTe: 'బాలుడైన దావీదు ఏ ఆయుధంతో గొల్యాతును ఓడించాడు?',
        qEn: 'What did young David use to defeat Goliath?',
        optsTe: ['కత్తి మరియు డాలు', 'విల్లు మరియు బాణం', 'వడిసెల మరియు రాయి', 'ఈటె'],
        optsEn: ['Sword and shield', 'Bow and arrow', 'Sling and a stone', 'Spear'],
        ans: 2,
        refTe: '1 సమూయేలు 17:49',
        refEn: '1 Samuel 17:49',
        bookId: 9, ch: 17
      },
      {
        qTe: 'గొప్ప చేప కడుపులో మూడు రోజులు ఉన్న ప్రవక్త ఎవరు?',
        qEn: 'Which prophet spent three days inside a great fish?',
        optsTe: ['ఏలీయా', 'యోనా', 'దానియేలు', 'యెషయా'],
        optsEn: ['Elijah', 'Jonah', 'Daniel', 'Isaiah'],
        ans: 1,
        refTe: 'యోనా 1:17',
        refEn: 'Jonah 1:17',
        bookId: 32, ch: 1
      },
      {
        qTe: 'సింహాల బోనులో వేయబడినప్పటికీ దేవునిచే కాపాడబడినదెవరు?',
        qEn: 'Who was thrown into the lions’ den and protected by God?',
        optsTe: ['దానియేలు', 'యోసేపు', 'యెహోషువ', 'గిద్యోను'],
        optsEn: ['Daniel', 'Joseph', 'Joshua', 'Gideon'],
        ans: 0,
        refTe: 'దానియేలు 6:22',
        refEn: 'Daniel 6:22',
        bookId: 27, ch: 6
      },
      {
        qTe: 'యేసు క్రీస్తు ఏ పట్టణంలో జన్మించాడు?',
        qEn: 'In which town was Jesus Christ born?',
        optsTe: ['నజరేతు', 'యెరూషలేము', 'బేత్లెహేము', 'కపెర్నహూము'],
        optsEn: ['Nazareth', 'Jerusalem', 'Bethlehem', 'Capernaum'],
        ans: 2,
        refTe: 'మత్తయి 2:1',
        refEn: 'Matthew 2:1',
        bookId: 40, ch: 2
      },
      {
        qTe: 'యేసు 5,000 మందికి ఆహారం పెట్టినప్పుడు బాలుడి వద్ద ఎన్ని రొట్టెలు, చేపలు ఉన్నాయి?',
        qEn: 'How many loaves and fish did the boy bring when Jesus fed 5,000 people?',
        optsTe: ['3 రొట్టెలు, 3 చేపలు', '5 రొట్టెలు, 2 చేపలు', '7 రొట్టెలు, 5 చేపలు', '2 రొట్టెలు, 1 చేప'],
        optsEn: ['3 loaves, 3 fish', '5 loaves, 2 fish', '7 loaves, 5 fish', '2 loaves, 1 fish'],
        ans: 1,
        refTe: 'యోహాను 6:9',
        refEn: 'John 6:9',
        bookId: 43, ch: 6
      },
      {
        qTe: 'యేసును చూడటానికి అత్తి చెట్టు ఎక్కిన చిన్న పన్ను వసూలుదారుడు ఎవరు?',
        qEn: 'Who climbed a sycamore tree to see Jesus pass by?',
        optsTe: ['మత్తయి', 'జక్కయ్య', 'నతానియేలు', 'బార్తిమయి'],
        optsEn: ['Matthew', 'Zacchaeus', 'Nathanael', 'Bartimaeus'],
        ans: 1,
        refTe: 'లూకా 19:4',
        refEn: 'Luke 19:4',
        bookId: 42, ch: 19
      },
      {
        qTe: '"యెహోవా నా కాపరి, నాకు లేమి కలుగదు" అనే ప్రసిద్ధ వాక్యం ఏ కీర్తనలో ఉంది?',
        qEn: 'Which Psalm begins with "The Lord is my shepherd; I shall not want"?',
        optsTe: ['కీర్తన 1', 'కీర్తన 23', 'కీర్తన 91', 'కీర్తన 121'],
        optsEn: ['Psalm 1', 'Psalm 23', 'Psalm 91', 'Psalm 121'],
        ans: 1,
        refTe: 'కీర్తనలు 23:1',
        refEn: 'Psalm 23:1',
        bookId: 19, ch: 23
      },
      {
        qTe: 'ఎర్ర సముద్రాన్ని రెండుగా చీల్చడానికి దేవుడు ఎవరిని ఉపయోగించాడు?',
        qEn: 'Whom did God use to part the Red Sea?',
        optsTe: ['అహరోను', 'యెహోషువ', 'మోషే', 'కాలేబు'],
        optsEn: ['Aaron', 'Joshua', 'Moses', 'Caleb'],
        ans: 2,
        refTe: 'నిర్గమకాండము 14:21',
        refEn: 'Exodus 14:21',
        bookId: 2, ch: 14
      },
      {
        qTe: 'యేసు చేసిన మొట్టమొదటి అద్భుతం ఏది?',
        qEn: 'What was the very first miracle Jesus performed?',
        optsTe: ['నీటిపై నడచుట', 'నీటిని ద్రాక్షారసంగా మార్చుట', 'కుష్ఠరోగిని స్వస్థపరచుట', 'లాజరును లేపుట'],
        optsEn: ['Walking on water', 'Turning water into wine', 'Healing a leper', 'Raising Lazarus'],
        ans: 1,
        refTe: 'యోహాను 2:11',
        refEn: 'John 2:11',
        bookId: 43, ch: 2
      },
      {
        qTe: 'దెబ్బలు తిని పడిపోయిన ప్రయాణికునికి సహాయం చేసిన ఉపమానంలోని వ్యక్తి ఎవరు?',
        qEn: 'In Jesus’ parable, who stopped to help the wounded traveler?',
        optsTe: ['యాజకుడు', 'లేవీయుడు', 'మంచి సమరయుడు', 'వ్యాపారి'],
        optsEn: ['A priest', 'A Levite', 'The Good Samaritan', 'A merchant'],
        ans: 2,
        refTe: 'లూకా 10:33',
        refEn: 'Luke 10:33',
        bookId: 42, ch: 10
      },
      {
        qTe: 'ఇశ్రాయేలీయులు ఏ పట్టణపు గోడల చుట్టూ 7వ రోజు ఏడుసార్లు తిరిగినప్పుడు ఆ గోడలు కూలిపోయాయి?',
        qEn: 'Which city’s walls fell after Israel marched around them seven times on the seventh day?',
        optsTe: ['యెరూషలేము', 'యెరికో', 'బబులోను', 'సమరియ'],
        optsEn: ['Jerusalem', 'Jericho', 'Babylon', 'Samaria'],
        ans: 1,
        refTe: 'యెహోషువ 6:20',
        refEn: 'Joshua 6:20',
        bookId: 6, ch: 6
      },
      {
        qTe: 'రంగురంగుల చొక్కా వేసుకొని, ఐగుప్తులో ప్రధానమంత్రిగా హెచ్చించబడినదెవరు?',
        qEn: 'Who received a coat of many colors and later became ruler in Egypt?',
        optsTe: ['బెన్యామీను', 'యోసేపు', 'రూబేను', 'యూదా'],
        optsEn: ['Benjamin', 'Joseph', 'Reuben', 'Judah'],
        ans: 1,
        refTe: 'ఆదికాండము 37:3 • 41:41',
        refEn: 'Genesis 37:3 • 41:41',
        bookId: 1, ch: 37
      },
      {
        qTe: 'యేసు మరణించిన ఎన్ని రోజుల తర్వాత మృతులలో నుండి తిరిగి లేచాడు?',
        qEn: 'After how many days did Jesus rise from the dead?',
        optsTe: ['1వ రోజు', '2వ రోజు', '3వ రోజు', '7వ రోజు'],
        optsEn: ['1st day', '2nd day', '3rd day', '7th day'],
        ans: 2,
        refTe: 'లూకా 24:6-7',
        refEn: 'Luke 24:6-7',
        bookId: 42, ch: 24
      },
      {
        qTe: 'బైబిల్లోని అతి పొడవైన అధ్యాయం ఏది?',
        qEn: 'Which is the longest chapter in the Bible?',
        optsTe: ['ఆదికాండము 1', 'కీర్తన 119', 'యెషయా 53', 'మత్తయి 5'],
        optsEn: ['Genesis 1', 'Psalm 119', 'Isaiah 53', 'Matthew 5'],
        ans: 1,
        refTe: 'కీర్తనలు 119',
        refEn: 'Psalm 119',
        bookId: 19, ch: 119
      },
      {
        qTe: '"నేను నాకు బలమునిచ్చు క్రీస్తు నందు సమస్తమును చేయగలను" అనే వాక్యం ఎక్కడ ఉంది?',
        qEn: 'Where is "I can do all things through Christ who strengthens me" found?',
        optsTe: ['రోమీయులకు 8:28', 'ఫిలిప్పీయులకు 4:13', 'ఎఫెసీయులకు 2:8', '2 కొరింథీ 12:9'],
        optsEn: ['Romans 8:28', 'Philippians 4:13', 'Ephesians 2:8', '2 Corinthians 12:9'],
        ans: 1,
        refTe: 'ఫిలిప్పీయులకు 4:13',
        refEn: 'Philippians 4:13',
        bookId: 50, ch: 4
      },
      {
        qTe: 'బైబిల్లో మొత్తం ఎన్ని పుస్తకాలు ఉన్నాయి?',
        qEn: 'How many total books are in the Bible?',
        optsTe: ['39 పుస్తకాలు', '27 పుస్తకాలు', '66 పుస్తకాలు', '72 పుస్తకాలు'],
        optsEn: ['39 books', '27 books', '66 books', '72 books'],
        ans: 2,
        refTe: '39 పాత నిబంధన + 27 క్రొత్త నిబంధన',
        refEn: '39 Old Testament + 27 New Testament',
        bookId: 1, ch: 1
      },
      {
        qTe: 'యేసు ప్రభువుకు ఎంతమంది అపొస్తలులు (శిష్యులు) ఉన్నారు?',
        qEn: 'How many apostles did Jesus choose?',
        optsTe: ['7 మంది', '10 మంది', '12 మంది', '24 మంది'],
        optsEn: ['7', '10', '12', '24'],
        ans: 2,
        refTe: 'మార్కు 3:14',
        refEn: 'Mark 3:14',
        bookId: 41, ch: 3
      },
      {
        qTe: '"యెహోవా యందు భయభక్తులు కలిగియుండుటయే జ్ఞానమునకు మూలము" అని ఏ పుస్తకంలో వ్రాయబడింది?',
        qEn: 'Which book says "The fear of the Lord is the beginning of wisdom"?',
        optsTe: ['సామెతలు', 'ప్రసంగి', 'యోబు', 'విలాపవాక్యములు'],
        optsEn: ['Proverbs', 'Ecclesiastes', 'Job', 'Lamentations'],
        ans: 0,
        refTe: 'సామెతలు 9:10',
        refEn: 'Proverbs 9:10',
        bookId: 20, ch: 9
      },
      { qTe: 'దేవుడు భూమిని మరియు ఆకాశాన్ని ఎన్ని రోజులలో సృష్టించాడు?', qEn: 'In how many days did God create the heavens and the earth?', optsTe: ['5 రోజులు', '6 రోజులు', '7 రోజులు', '10 రోజులు'], optsEn: ['5 days', '6 days', '7 days', '10 days'], ans: 1, refTe: 'ఆదికాండము 1:31', refEn: 'Genesis 1:31', bookId: 1, ch: 1 },
      { qTe: 'నోవహు ఓడలో ఎంతకాలం వర్షం కురిసింది?', qEn: 'For how many days and nights did it rain during Noah’s flood?', optsTe: ['7 రోజులు', '30 రోజులు', '40 రోజులు', '100 రోజులు'], optsEn: ['7 days', '30 days', '40 days', '100 days'], ans: 2, refTe: 'ఆదికాండము 7:12', refEn: 'Genesis 7:12', bookId: 1, ch: 7 },
      { qTe: 'జలప్రళయం తర్వాత దేవుడు నిబంధన గుర్తుగా ఆకాశంలో ఏమి ఉంచాడు?', qEn: 'What sign did God put in the sky as His covenant after the flood?', optsTe: ['నక్షత్రం', 'ఇంద్రధనుస్సు', 'మేఘం', 'చంద్రుడు'], optsEn: ['A star', 'A rainbow', 'A cloud', 'The moon'], ans: 1, refTe: 'ఆదికాండము 9:13', refEn: 'Genesis 9:13', bookId: 1, ch: 9 },
      { qTe: 'అబ్రాహాముకు వృద్ధాప్యంలో పుట్టిన వాగ్దాన కుమారుడి పేరు ఏమిటి?', qEn: 'Who was the promised son born to Abraham in his old age?', optsTe: ['ఇస్సాకు', 'యాకోబు', 'యోసేపు', 'లోతు'], optsEn: ['Isaac', 'Jacob', 'Joseph', 'Lot'], ans: 0, refTe: 'ఆదికాండము 21:3', refEn: 'Genesis 21:3', bookId: 1, ch: 21 },
      { qTe: 'తనకు నిచ్చెన కల వచ్చినప్పుడు యాకోబు ఏ స్థలానికి బేతేలు అని పేరు పెట్టాడు?', qEn: 'What did Jacob name the place where he dreamed of a ladder to heaven?', optsTe: ['హెబ్రోను', 'బేతేలు', 'షెకెము', 'గిబియోను'], optsEn: ['Hebron', 'Bethel', 'Shechem', 'Gibeon'], ans: 1, refTe: 'ఆదికాండము 28:19', refEn: 'Genesis 28:19', bookId: 1, ch: 28 },
      { qTe: 'రంగురంగుల వస్త్రం పొందిన యోసేపును అతని సోదరులు ఏ దేశానికి అమ్మేశారు?', qEn: 'To which country did Joseph’s brothers sell him as a slave?', optsTe: ['బబులోను', 'ఐగుప్తు', 'అష్షూరు', 'సిరియా'], optsEn: ['Babylon', 'Egypt', 'Assyria', 'Syria'], ans: 1, refTe: 'ఆదికాండము 37:28', refEn: 'Genesis 37:28', bookId: 1, ch: 37 },
      { qTe: 'మండుతున్న పొద యొద్ద దేవుడు ఎవరిని పిలిచాడు?', qEn: 'Whom did God call at the burning bush?', optsTe: ['అహరోను', 'యెహోషువ', 'మోషే', 'గిద్యోను'], optsEn: ['Aaron', 'Joshua', 'Moses', 'Gideon'], ans: 2, refTe: 'నిర్గమకాండము 3:4', refEn: 'Exodus 3:4', bookId: 2, ch: 3 },
      { qTe: 'ఐగుప్తుపై దేవుడు ఎన్ని తెగుళ్ళను పంపించాడు?', qEn: 'How many plagues did God send upon Egypt?', optsTe: ['7', '10', '12', '3'], optsEn: ['7', '10', '12', '3'], ans: 1, refTe: 'నిర్గమకాండము 11:1', refEn: 'Exodus 11:1', bookId: 2, ch: 11 },
      { qTe: 'ఏ సముద్రాన్ని దేవుడు రెండుగా పాయలు చేసి ఇశ్రాయేలీయులను నడిపించాడు?', qEn: 'Which sea did God part for the Israelites to cross on dry ground?', optsTe: ['మృత సముద్రం', 'గలిలయ సముద్రం', 'ఎర్ర సముద్రం', 'మధ్యధరా సముద్రం'], optsEn: ['Dead Sea', 'Sea of Galilee', 'Red Sea', 'Mediterranean Sea'], ans: 2, refTe: 'నిర్గమకాండము 14:21', refEn: 'Exodus 14:21', bookId: 2, ch: 14 },
      { qTe: 'అరణ్యంలో ఆకాశం నుండి దేవుడు పంపిన ఆహారం పేరు ఏమిటి?', qEn: 'What food did God send from heaven to feed Israel in the wilderness?', optsTe: ['అత్తిపండ్లు', 'మన్నా', 'గోధుమలు', 'ద్రాక్షారసం'], optsEn: ['Figs', 'Manna', 'Wheat', 'Grapes'], ans: 1, refTe: 'నిర్గమకాండము 16:31', refEn: 'Exodus 16:31', bookId: 2, ch: 16 },
      { qTe: 'యెరికో గోడలు కూలిపోయే ముందు ఇశ్రాయేలీయులు ఏడవ రోజు ఎన్నిసార్లు చుట్టూ తిరిగారు?', qEn: 'How many times did Israel march around Jericho on the seventh day?', optsTe: ['3 సార్లు', '5 సార్లు', '7 సార్లు', '12 సార్లు'], optsEn: ['3 times', '5 times', '7 times', '12 times'], ans: 2, refTe: 'యెహోషువ 6:4', refEn: 'Joshua 6:4', bookId: 6, ch: 6 },
      { qTe: 'దేవుడు గిద్యోను సైన్యాన్ని ఎంత మందికి తగ్గించి విజయం ఇచ్చాడు?', qEn: 'To how many men did God reduce Gideon’s army before victory?', optsTe: ['300 మంది', '1,000 మంది', '500 మంది', '100 మంది'], optsEn: ['300 men', '1,000 men', '500 men', '100 men'], ans: 0, refTe: 'న్యాయాధిపతులు 7:7', refEn: 'Judges 7:7', bookId: 7, ch: 7 },
      { qTe: '"నీ దేవుడే నా దేవుడు" అని నయోమితో చెప్పిన కోడలు ఎవరు?', qEn: 'Which daughter-in-law told Naomi, "Your God will be my God"?', optsTe: ['ఓర్పా', 'రూతు', 'ఎస్తేరు', 'శారా'], optsEn: ['Orpah', 'Ruth', 'Esther', 'Sarah'], ans: 1, refTe: 'రూతు 1:16', refEn: 'Ruth 1:16', bookId: 8, ch: 1 },
      { qTe: 'తన కన్నీటి ప్రార్థన ద్వారా సమూయేలును పొందిన తల్లి ఎవరు?', qEn: 'Which mother prayed earnestly and was blessed with Samuel?', optsTe: ['ఎలీషబెతు', 'హన్నా', 'రిబ్కా', 'రాహేలు'], optsEn: ['Elizabeth', 'Hannah', 'Rebekah', 'Rachel'], ans: 1, refTe: '1 సమూయేలు 1:20', refEn: '1 Samuel 1:20', bookId: 9, ch: 1 },
      { qTe: 'సొలొమోను రాజు దేవుని దగ్గర ఏ గుణాన్ని పొందడానికి ప్రార్థించాడు?', qEn: 'What did Solomon ask God for when offered any wish?', optsTe: ['దీర్ఘాయుష్షు', 'ఐశ్వర్యం', 'జ్ఞానముగల హృదయం', 'గొప్ప సైన్యం'], optsEn: ['Long life', 'Riches', 'A wise & discerning heart', 'A huge army'], ans: 2, refTe: '1 రాజులు 3:9', refEn: '1 Kings 3:9', bookId: 11, ch: 3 },
      { qTe: 'కర్మెలు పర్వతంపై ఆకాశం నుండి అగ్ని దింపమని ప్రార్థించిన ప్రవక్త ఎవరు?', qEn: 'Which prophet prayed for fire from heaven on Mount Carmel?', optsTe: ['ఎలీషా', 'ఏలీయా', 'యెషయా', 'యిర్మీయా'], optsEn: ['Elisha', 'Elijah', 'Isaiah', 'Jeremiah'], ans: 1, refTe: '1 రాజులు 18:38', refEn: '1 Kings 18:38', bookId: 11, ch: 18 },
      { qTe: 'కుష్ఠరోగం నుండి స్వస్థత పొందడానికి యొర్దాను నదిలో 7 సార్లు మునిగిన సేనాధిపతి ఎవరు?', qEn: 'Which commander dipped seven times in the Jordan to be healed of leprosy?', optsTe: ['నయమాను', 'గొల్యాతు', 'సిసెరా', 'గెహజీ'], optsEn: ['Naaman', 'Goliath', 'Sisera', 'Gehazi'], ans: 0, refTe: '2 రాజులు 5:14', refEn: '2 Kings 5:14', bookId: 12, ch: 5 },
      { qTe: '52 రోజులలో యెరూషలేము ప్రాకారాన్ని పునర్నిర్మించిన నాయకుడు ఎవరు?', qEn: 'Who rebuilt Jerusalem’s walls in just 52 days?', optsTe: ['ఎజ్రా', 'నెహెమ్యా', 'దానియేలు', 'జెరుబ్బాబెలు'], optsEn: ['Ezra', 'Nehemiah', 'Daniel', 'Zerubbabel'], ans: 1, refTe: 'నెహెమ్యా 6:15', refEn: 'Nehemiah 6:15', bookId: 16, ch: 6 },
      { qTe: 'తన ప్రజలను రక్షించడానికి రాజు ముందు ధైర్యంగా వెళ్ళిన రాణి ఎవరు?', qEn: 'Which queen risked her life to save her people?', optsTe: ['వష్తి', 'ఎస్తేరు', 'దెబోరా', 'మిర్యాము'], optsEn: ['Vashti', 'Esther', 'Deborah', 'Miriam'], ans: 1, refTe: 'ఎస్తేరు 4:16', refEn: 'Esther 4:16', bookId: 17, ch: 4 },
      { qTe: 'సింహాల గుహలో నుండి దేవుడు ఎవరిని కాపాడాడు?', qEn: 'Whom did God rescue safely from the lions’ den?', optsTe: ['దావీదు', 'దానియేలు', 'యెహెజ్కేలు', 'యోనా'], optsEn: ['David', 'Daniel', 'Ezekiel', 'Jonah'], ans: 1, refTe: 'దానియేలు 6:22', refEn: 'Daniel 6:22', bookId: 27, ch: 6 },
      { qTe: 'పెద్ద చేప కడుపులో మూడు రోజులు ఉన్న ప్రవక్త ఎవరు?', qEn: 'Which prophet spent three days inside a great fish?', optsTe: ['మీకా', 'ఆమోసు', 'యోనా', 'హోషేయ'], optsEn: ['Micah', 'Amos', 'Jonah', 'Hosea'], ans: 2, refTe: 'యోనా 1:17', refEn: 'Jonah 1:17', bookId: 32, ch: 1 },
      { qTe: 'బైబిలులో అతి పొడవైన అధ్యాయం ఏది?', qEn: 'Which chapter is the longest in the entire Bible?', optsTe: ['కీర్తన 23', 'కీర్తన 119', 'యెషయా 53', 'ఆదికాండము 1'], optsEn: ['Psalm 23', 'Psalm 119', 'Isaiah 53', 'Genesis 1'], ans: 1, refTe: 'కీర్తన 119', refEn: 'Psalm 119', bookId: 19, ch: 119 },
      { qTe: 'బైబిలులో అతి చిన్న అధ్యాయం ఏది?', qEn: 'Which chapter is the shortest in the entire Bible?', optsTe: ['కీర్తన 117', 'కీర్తన 1', 'కీర్తన 100', 'ఓబద్యా 1'], optsEn: ['Psalm 117', 'Psalm 1', 'Psalm 100', 'Obadiah 1'], ans: 0, refTe: 'కీర్తన 117', refEn: 'Psalm 117', bookId: 19, ch: 117 },
      { qTe: 'యేసు తన మొదటి అద్భుతాన్ని ఎక్కడ చేశాడు?', qEn: 'Where did Jesus perform His first miracle (water to wine)?', optsTe: ['నజరేతు', 'కానా', 'యెరూషలేము', 'బేత్లెహేము'], optsEn: ['Nazareth', 'Cana', 'Jerusalem', 'Bethlehem'], ans: 1, refTe: 'యోహాను 2:11', refEn: 'John 2:11', bookId: 43, ch: 2 },
      { qTe: 'రాత్రివేళ యేసును కలవడానికి వచ్చిన పరిసయ్యుడు ఎవరు?', qEn: 'Which Pharisee came to visit Jesus at night?', optsTe: ['నికొదేము', 'గమలీయేలు', 'కయఫా', 'జక్కయ్య'], optsEn: ['Nicodemus', 'Gamaliel', 'Caiaphas', 'Zacchaeus'], ans: 0, refTe: 'యోహాను 3:1-2', refEn: 'John 3:1-2', bookId: 43, ch: 3 },
      { qTe: 'యేసును చూడటానికి మేడిచెట్టు ఎక్కిన సుంకరి ఎవరు?', qEn: 'Who climbed a sycamore tree to see Jesus?', optsTe: ['మత్తయి', 'జక్కయ్య', 'పేతురు', 'బర్తిమయి'], optsEn: ['Matthew', 'Zacchaeus', 'Peter', 'Bartimaeus'], ans: 1, refTe: 'లూకా 19:4', refEn: 'Luke 19:4', bookId: 42, ch: 19 },
      { qTe: 'పది మంది కుష్ఠరోగులలో ఎంత మంది తిరిగి వచ్చి యేసుకు కృతజ్ఞత చెప్పారు?', qEn: 'How many of the ten healed lepers returned to thank Jesus?', optsTe: ['ఒక్కడు', 'ముగ్గురు', 'ఐదుగురు', 'అందరూ'], optsEn: ['One', 'Three', 'Five', 'All ten'], ans: 0, refTe: 'లూకా 17:17', refEn: 'Luke 17:17', bookId: 42, ch: 17 },
      { qTe: 'నాలుగు రోజులు సమాధిలో ఉన్న ఏ స్నేహితుడిని యేసు బ్రతికించాడు?', qEn: 'Which friend did Jesus raise after four days in the tomb?', optsTe: ['లాజరు', 'స్తెఫను', 'బర్నబా', 'యాకోబు'], optsEn: ['Lazarus', 'Stephen', 'Barnabas', 'James'], ans: 0, refTe: 'యోహాను 11:43', refEn: 'John 11:43', bookId: 43, ch: 11 },
      { qTe: 'నీటిపై యేసు వైపు నడిచిన శిష్యుడు ఎవరు?', qEn: 'Which disciple stepped out and walked on water toward Jesus?', optsTe: ['యోహాను', 'అంద్రెయ', 'పేతురు', 'ఫిలిప్పు'], optsEn: ['John', 'Andrew', 'Peter', 'Philip'], ans: 2, refTe: 'మత్తయి 14:29', refEn: 'Matthew 14:29', bookId: 40, ch: 14 },
      { qTe: 'పునరుత్థానుడైన యేసును చూసి "నా ప్రభువా, నా దేవా!" అన్న శిష్యుడు ఎవరు?', qEn: 'Which disciple confessed "My Lord and my God!" to the risen Jesus?', optsTe: ['తోమా', 'పేతురు', 'మత్తయి', 'యాకోబు'], optsEn: ['Thomas', 'Peter', 'Matthew', 'James'], ans: 0, refTe: 'యోహాను 20:28', refEn: 'John 20:28', bookId: 43, ch: 20 },
      { qTe: 'మొదటి క్రైస్తవ హతసాక్షి ఎవరు?', qEn: 'Who was the first Christian martyr in Acts?', optsTe: ['ఫిలిప్పు', 'స్తెఫను', 'పౌలు', 'తిమోతి'], optsEn: ['Philip', 'Stephen', 'Paul', 'Timothy'], ans: 1, refTe: 'అపొ. కార్యములు 7:59', refEn: 'Acts 7:59', bookId: 44, ch: 7 },
      { qTe: 'ఏ నగరంలో శిష్యులు మొదటిసారిగా "క్రైస్తవులు" అని పిలువబడ్డారు?', qEn: 'In which city were the disciples first called "Christians"?', optsTe: ['యెరూషలేము', 'అంతియొకయ', 'కొరింథు', 'రోమా'], optsEn: ['Jerusalem', 'Antioch', 'Corinth', 'Rome'], ans: 1, refTe: 'అపొ. కార్యములు 11:26', refEn: 'Acts 11:26', bookId: 44, ch: 11 },
      { qTe: 'అర్ధరాత్రి చెరసాలలో పౌలుతో కలిసి పాటలు పాడిన సహచరుడు ఎవరు?', qEn: 'Who sang hymns with Paul in prison at midnight?', optsTe: ['బర్నబా', 'సీల', 'లూకా', 'తీతు'], optsEn: ['Barnabas', 'Silas', 'Luke', 'Titus'], ans: 1, refTe: 'అపొ. కార్యములు 16:25', refEn: 'Acts 16:25', bookId: 44, ch: 16 },
      { qTe: 'అపోస్తలుల కార్యములు పుస్తకాన్ని వ్రాసిన రచయిత ఎవరు?', qEn: 'Who wrote the Book of Acts?', optsTe: ['పౌలు', 'లూకా', 'పేతురు', 'యోహాను'], optsEn: ['Paul', 'Luke', 'Peter', 'John'], ans: 1, refTe: 'అపొ. కార్యములు 1:1', refEn: 'Acts 1:1', bookId: 44, ch: 1 },
      { qTe: 'ప్రేమ అధ్యాయంగా ప్రసిద్ధి చెందిన అధ్యాయం ఏది?', qEn: 'Which chapter is known as the "Love Chapter"?', optsTe: ['రోమీయులకు 8', '1 కొరింథీయులకు 13', 'గలతీయులకు 5', 'ఫిలిప్పీయులకు 4'], optsEn: ['Romans 8', '1 Corinthians 13', 'Galatians 5', 'Philippians 4'], ans: 1, refTe: '1 కొరింథీయులకు 13', refEn: '1 Corinthians 13', bookId: 46, ch: 13 },
      { qTe: '"నన్ను బలపరచు క్రీస్తులో నేను సమస్తము చేయగలను" అనే వచనం ఏ పత్రికలో ఉంది?', qEn: 'In which letter is "I can do all things through Christ who strengthens me"?', optsTe: ['ఎఫెసీయులకు', 'ఫిలిప్పీయులకు', 'కొలొస్సయులకు', 'హెబ్రీయులకు'], optsEn: ['Ephesians', 'Philippians', 'Colossians', 'Hebrews'], ans: 1, refTe: 'ఫిలిప్పీయులకు 4:13', refEn: 'Philippians 4:13', bookId: 50, ch: 4 },
      { qTe: 'గలతీయులకు 5 ప్రకారం ఆత్మ ఫలములలో మొదటిది ఏది?', qEn: 'Which is the first fruit of the Spirit listed in Galatians 5:22?', optsTe: ['సంతోషము', 'సమాధానము', 'ప్రేమ', 'దీర్ఘశాంతము'], optsEn: ['Joy', 'Peace', 'Love', 'Patience'], ans: 2, refTe: 'గలతీయులకు 5:22', refEn: 'Galatians 5:22', bookId: 48, ch: 5 },
      { qTe: 'పౌలు కొత్త నిబంధనలో ఎన్ని పత్రికలు వ్రాశాడు?', qEn: 'How many New Testament letters are traditionally attributed to Paul?', optsTe: ['7', '10', '13', '21'], optsEn: ['7', '10', '13', '21'], ans: 2, refTe: 'రోమీయులకు 1:1', refEn: 'Romans 1:1', bookId: 45, ch: 1 },
      { qTe: 'ప్రకటన గ్రంథాన్ని వ్రాసిన అపొస్తలుడు ఎవరు?', qEn: 'Which apostle wrote the Book of Revelation?', optsTe: ['పేతురు', 'పౌలు', 'యోహాను', 'యాకోబు'], optsEn: ['Peter', 'Paul', 'John', 'James'], ans: 2, refTe: 'ప్రకటన 1:1', refEn: 'Revelation 1:1', bookId: 66, ch: 1 }
    ];

    const QUIZ_STATE = {
      questions: [],
      index: 0,
      score: 0,
      answered: false
    };

    function renderBibleQuizBestBadge() {
      const pill = document.getElementById('home-quiz-best-pill');
      if (!pill) return;
      const best = parseInt(localStorage.getItem('tb_quiz_best') || '0', 10);
      if (best > 0) {
        pill.classList.remove('hidden');
        const label = best <= 5 ? `${best}/5` : `${best}%`;
        pill.textContent = STATE.lang === 'en' ? `🏆 Best: ${label}` : `🏆 అత్యుత్తమం: ${label}`;
      } else {
        pill.classList.add('hidden');
      }
    }

    // ==================== DEDICATED QUIZ HUB & DYNAMIC 1,189-CHAPTER ENGINE ====================
    const QUIZ_HUB_STATE = {
      length: 10,
      mode: 'curated',
      modeLabel: '',
      questions: [],
      index: 0,
      score: 0,
      answered: false,
      lastBookId: 43,
      lastCh: 3
    };

    function initQuizHub() {
      const hub = document.getElementById('quiz-hub-screen');
      const runner = document.getElementById('quiz-runner-screen');
      if (hub && runner && runner.classList.contains('hidden')) {
        hub.classList.remove('hidden');
      }
      setQuizLength(QUIZ_HUB_STATE.length || 10);
      if (typeof setQuizDifficulty === 'function') setQuizDifficulty(quizDifficulty);
      populateQuizBookSelect();
      renderQuizHubBestBadge();
    }

    function renderQuizHubBestBadge() {
      const best = parseInt(localStorage.getItem('tb_quiz_best') || '0', 10);
      const pill = document.getElementById('quiz-hub-best-pill');
      const homePill = document.getElementById('home-quiz-best-pill');
      const isEn = STATE.lang === 'en';
      if (pill) {
        if (best > 0) {
          pill.classList.remove('hidden');
          pill.textContent = isEn ? `🏆 Best: ${best}%` : `🏆 అత్యుత్తమం: ${best}%`;
        } else {
          pill.classList.add('hidden');
        }
      }
      if (homePill && best > 0) {
        homePill.classList.remove('hidden');
        homePill.textContent = isEn ? `🏆 ${best}%` : `🏆 ${best}%`;
      }
    }

    function setQuizLength(len) {
      QUIZ_HUB_STATE.length = len;
      [5, 10, 15, 20].forEach((n) => {
        const btn = document.getElementById(`quiz-len-${n}`);
        if (!btn) return;
        btn.className = n === len
          ? 'py-2 rounded-xl bg-navy-900 text-gold-400 text-xs font-bold border border-navy-900'
          : 'py-2 rounded-xl bg-slate-100 dark:bg-navy-800 text-navy-900 dark:text-slate-200 text-xs font-bold border border-slate-200 dark:border-slate-700';
      });
    }

    function populateQuizBookSelect() {
      const sel = document.getElementById('quiz-book-select');
      if (!sel) return;
      const isEn = STATE.lang === 'en';
      const prev = parseInt(sel.value, 10) || STATE.bookId || 43;
      sel.innerHTML = BOOKS_66.map((b) => `<option value="${b.id}">${escapeHtml(isEn ? b.en : `${b.te} (${b.en})`)}</option>`).join('');
      sel.value = String(BOOKS_66.some((b) => b.id === prev) ? prev : 43);
      populateQuizChapterSelect();
    }

    function populateQuizChapterSelect() {
      const bSel = document.getElementById('quiz-book-select');
      const cSel = document.getElementById('quiz-chapter-select');
      if (!bSel || !cSel) return;
      const bookId = parseInt(bSel.value, 10) || 43;
      const book = BOOKS_66.find((b) => b.id === bookId) || BOOKS_66[42];
      const prevCh = parseInt(cSel.value, 10) || (bookId === STATE.bookId ? STATE.chapter : 1);
      const isEn = STATE.lang === 'en';
      let opts = '';
      for (let i = 1; i <= book.ch; i++) {
        opts += `<option value="${i}">${isEn ? `Ch ${i}` : `అధ్యా. ${i}`}</option>`;
      }
      cSel.innerHTML = opts;
      cSel.value = String(Math.min(Math.max(1, prevCh), book.ch));
    }

    function shuffleArray(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    }

    let quizDifficulty = 'easy';
    try {
      const savedDiff = localStorage.getItem('tb_quiz_diff');
      if (savedDiff && ['easy', 'medium', 'hard'].includes(savedDiff)) quizDifficulty = savedDiff;
    } catch (e) {}

    function setQuizDifficulty(diff) {
      quizDifficulty = ['easy', 'medium', 'hard'].includes(diff) ? diff : 'easy';
      safeStorageSet('tb_quiz_diff', quizDifficulty);
      ['easy', 'medium', 'hard'].forEach((d) => {
        const btn = document.getElementById(`quiz-diff-${d}`);
        if (!btn) return;
        btn.className = d === quizDifficulty
          ? 'py-1.5 rounded-xl bg-gold-500 text-navy-900 text-xs font-bold border border-gold-500 transition'
          : 'py-1.5 rounded-xl bg-white/10 text-white text-xs font-bold border border-white/20 transition';
      });
      const descEl = document.getElementById('quiz-diff-desc');
      if (descEl) {
        const isEn = STATE.lang === 'en';
        const labels = {
          easy: isEn
            ? '🟢 Classic trivia + book name (with Testament hint)'
            : '🟢 క్లాసిక్ ట్రివియా + పుస్తకం పేరు (నిబంధన సూచనతో)',
          medium: isEn
            ? '🟡 Exact book & chapter (same-Testament choices + reflections)'
            : '🟡 పుస్తకం & అధ్యాయం (ఒకే నిబంధన ఎంపికలు + ఆత్మీయ పాఠాలు)',
          hard: isEn
            ? '🔴 Expert: same-book chapters & reverse summary match'
            : '🔴 నిపుణుడు: అదే పుస్తకంలోని అధ్యాయాలు & సారాంశ ఎంపిక'
        };
        descEl.textContent = labels[quizDifficulty] || labels.easy;
      }
    }

    async function startHubCuratedQuiz() {
      const targetLen = QUIZ_HUB_STATE.length || 10;
      const isEn = STATE.lang === 'en';
      const diff = quizDifficulty || 'easy';
      setQuizDifficulty(diff);

      if (diff === 'easy') {
        // Easy: balanced mix of classic Bible Trivia (up to 50% of each round) + book-level chapter summary Qs with Testament hint (1,248 total unique Qs!)
        const sumData = EXTERNAL_CHAPTER_INSIGHTS || await loadChapterSummariesJson();
        const curatedPoolKeys = BIBLE_QUIZ_QUESTIONS.map((_, i) => `c:${i}`);
        const sumPoolKeys = (sumData && typeof sumData === 'object') ? Object.keys(sumData).map((k) => `s:${k}`) : [];
        const validSet = new Set([...curatedPoolKeys, ...sumPoolKeys]);

        let seenEasy = safeJsonParse(localStorage.getItem('tb_quiz_seen_easy_all'), []);
        let lastRound = safeJsonParse(localStorage.getItem('tb_quiz_last'), []);
        if (!Array.isArray(seenEasy)) seenEasy = [];
        if (!Array.isArray(lastRound)) lastRound = [];
        seenEasy = seenEasy.filter((k) => validSet.has(k));

        let remCurated = curatedPoolKeys.filter((k) => !seenEasy.includes(k));
        let remSum = sumPoolKeys.filter((k) => !seenEasy.includes(k));
        if (remCurated.length === 0) {
          seenEasy = seenEasy.filter((k) => !k.startsWith('c:') || lastRound.includes(k));
          remCurated = curatedPoolKeys.filter((k) => !seenEasy.includes(k));
          if (remCurated.length === 0) remCurated = [...curatedPoolKeys];
        }
        if (remSum.length < targetLen) {
          seenEasy = seenEasy.filter((k) => !k.startsWith('s:') || lastRound.includes(k));
          remSum = sumPoolKeys.filter((k) => !seenEasy.includes(k));
          if (remSum.length < targetLen) remSum = [...sumPoolKeys];
        }

        const curatedTake = Math.min(Math.ceil(targetLen * 0.5), remCurated.length);
        const sumTake = Math.min(Math.max(0, targetLen - curatedTake), remSum.length);
        const chosenKeys = shuffleArray([
          ...shuffleArray(remCurated).slice(0, curatedTake),
          ...shuffleArray(remSum).slice(0, sumTake)
        ]);
        seenEasy.push(...chosenKeys);
        safeStorageSet('tb_quiz_seen_easy_all', JSON.stringify(seenEasy));
        safeStorageSet('tb_quiz_last', JSON.stringify(chosenKeys));

        const questions = chosenKeys.map((token) => {
          if (token.startsWith('c:')) {
            const idx = parseInt(token.slice(2), 10);
            const q = BIBLE_QUIZ_QUESTIONS[idx];
            return {
              rawIdx: idx,
              prompt: isEn ? q.qEn : q.qTe,
              opts: isEn ? q.optsEn : q.optsTe,
              ans: q.ans,
              ref: isEn ? q.refEn : q.refTe,
              bookId: q.bookId,
              ch: q.ch,
              v: 1
            };
          }
          const key = token.slice(2);
          const [bStr, cStr] = key.split(':');
          const bId = parseInt(bStr, 10);
          const chNum = parseInt(cStr, 10);
          const correctBook = BOOKS_66.find((b) => b.id === bId) || BOOKS_66[0];
          const entry = sumData[key];
          const summaryLine = isEn ? entry.en : entry.te;
          const correctBookLabel = isEn ? correctBook.en : correctBook.te;
          const fullRef = isEn ? `${correctBook.en} ${chNum}` : `${correctBook.te} ${chNum}`;
          const testamentHint = correctBook.t === 'OT'
            ? (isEn ? 'Hint: Old Testament' : 'సూచన: పాత నిబంధన')
            : (isEn ? 'Hint: New Testament' : 'సూచన: కొత్త నిబంధన');

          // Easy distractors: 3 very different books (opposite testament preferred)
          const distractors = [];
          const usedBooks = new Set([correctBook.id]);
          const otherTestamentBooks = BOOKS_66.filter((b) => b.t !== correctBook.t);
          for (let tries = 0; tries < 50 && distractors.length < 3; tries++) {
            const src = distractors.length < 2 ? otherTestamentBooks : BOOKS_66;
            const dBook = src[Math.floor(Math.random() * src.length)];
            if (!usedBooks.has(dBook.id)) {
              usedBooks.add(dBook.id);
              distractors.push(isEn ? dBook.en : dBook.te);
            }
          }
          const opts = shuffleArray([correctBookLabel, ...distractors]);
          return {
            prompt: isEn
              ? `Which Bible book includes this? (${testamentHint})\n“${summaryLine}”`
              : `ఈ సారాంశం ఏ బైబిల్ పుస్తకంలో ఉంది? (${testamentHint})\n“${summaryLine}”`,
            opts,
            ans: opts.indexOf(correctBookLabel),
            ref: fullRef,
            bookId: bId,
            ch: chNum,
            v: 1
          };
        });
        launchHubQuiz('curated', isEn ? '🟢 Trivia • Easy' : '🟢 ట్రివియా • సులభం', questions);
        return;
      }

      // Medium & Hard: draw from ALL 1,189 chapters in chapter-summaries.json
      const sumData = EXTERNAL_CHAPTER_INSIGHTS || await loadChapterSummariesJson();
      if (!sumData || typeof sumData !== 'object') {
        showToast(isEn ? 'Unable to load chapter questions right now' : 'ప్రశ్నలు లోడ్ చేయలేకపోయాము');
        return;
      }
      const allKeys = Object.keys(sumData);
      const storageSeenKey = diff === 'hard' ? 'tb_quiz_seen_hard' : 'tb_quiz_seen_med';
      let seenKeys = safeJsonParse(localStorage.getItem(storageSeenKey), []);
      if (!Array.isArray(seenKeys)) seenKeys = [];
      let pool = allKeys.filter((k) => !seenKeys.includes(k));
      if (pool.length < targetLen) {
        seenKeys = [];
        pool = [...allKeys];
      }
      const chosenKeys = shuffleArray(pool).slice(0, Math.min(targetLen, pool.length));
      seenKeys.push(...chosenKeys);
      safeStorageSet(storageSeenKey, JSON.stringify(seenKeys));

      const formatRef = (bObj, chNum) => (isEn ? `${bObj.en} ${chNum}` : `${bObj.te} ${chNum}`);
      const shortSum = (txt) => {
        const s = String(txt || '').trim();
        return s.length > 92 ? `${s.slice(0, 89).trim()}…` : s;
      };

      const questions = chosenKeys.map((key, qIdx) => {
        const [bStr, cStr] = key.split(':');
        const bId = parseInt(bStr, 10);
        const chNum = parseInt(cStr, 10);
        const correctBook = BOOKS_66.find((b) => b.id === bId) || BOOKS_66[0];
        const entry = sumData[key];
        const summaryLine = isEn ? entry.en : entry.te;
        const reflectionLine = isEn ? entry.rEn : entry.rTe;
        const correctRef = formatRef(correctBook, chNum);

        if (diff === 'hard') {
          const candidateBooks = BOOKS_66.filter((b) => b.t === correctBook.t);
          const pickAltKeys = () => {
            const alts = [];
            const used = new Set([key]);
            // Strongly prefer OTHER chapters in the exact same book!
            if (correctBook.ch >= 4) {
              for (let tries = 0; tries < 50 && alts.length < 3; tries++) {
                const offset = (Math.random() < 0.5 ? 1 : -1) * (1 + Math.floor(Math.random() * Math.min(8, correctBook.ch - 1)));
                const dCh = ((chNum - 1 + offset + correctBook.ch) % correctBook.ch) + 1;
                const dKey = `${correctBook.id}:${dCh}`;
                if (!used.has(dKey) && sumData[dKey]) {
                  used.add(dKey);
                  alts.push(dKey);
                }
              }
            }
            // Fallback for 1–3 chapter books: nearby books in the same testament
            for (let tries = 0; tries < 60 && alts.length < 3; tries++) {
              const dBook = candidateBooks[Math.floor(Math.random() * candidateBooks.length)];
              const dCh = 1 + Math.floor(Math.random() * dBook.ch);
              const dKey = `${dBook.id}:${dCh}`;
              if (!used.has(dKey) && sumData[dKey]) {
                used.add(dKey);
                alts.push(dKey);
              }
            }
            return alts;
          };

          const altKeys = pickAltKeys();
          if (qIdx % 2 === 0) {
            // Hard Format A: Reverse summary match (pick the right summary out of 4 same-book chapters!)
            const correctOpt = shortSum(summaryLine);
            const usedTexts = new Set([correctOpt]);
            const distTexts = [];
            altKeys.forEach((ak) => {
              const t = shortSum(isEn ? sumData[ak].en : sumData[ak].te);
              if (t && !usedTexts.has(t)) {
                usedTexts.add(t);
                distTexts.push(t);
              }
            });
            if (distTexts.length === 3) {
              const opts = shuffleArray([correctOpt, ...distTexts]);
              return {
                prompt: isEn
                  ? `What happens in ${correctRef}?`
                  : `${correctRef} లో ఏమి జరుగుతుంది?`,
                opts,
                ans: opts.indexOf(correctOpt),
                ref: correctRef,
                bookId: bId,
                ch: chNum,
                v: 1
              };
            }
          }

          // Hard Format B: Pinpoint exact chapter among same-book chapters
          const opts = shuffleArray([
            correctRef,
            ...altKeys.map((ak) => {
              const [ab, ac] = ak.split(':');
              const bObj = BOOKS_66.find((b) => b.id === parseInt(ab, 10)) || correctBook;
              return formatRef(bObj, parseInt(ac, 10));
            })
          ]);
          return {
            prompt: isEn
              ? (correctBook.ch >= 4
                ? `Which chapter in ${correctBook.en} matches this?\n“${summaryLine}”`
                : `Which chapter matches this summary?\n“${summaryLine}”`)
              : (correctBook.ch >= 4
                ? `${correctBook.te} లో ఈ సారాంశం ఏ అధ్యాయానికి చెందినది?\n“${summaryLine}”`
                : `ఈ సారాంశం ఏ అధ్యాయానికి చెందినది?\n“${summaryLine}”`),
            opts,
            ans: opts.indexOf(correctRef),
            ref: correctRef,
            bookId: bId,
            ch: chNum,
            v: 1
          };
        }

        // Medium: same-testament distinct books (no Testament hint!) + ~35% reflection-based prompts
        const sameTestamentBooks = BOOKS_66.filter((b) => b.t === correctBook.t && b.id !== correctBook.id);
        const distractors = [];
        const usedLabels = new Set([correctRef]);
        for (let tries = 0; tries < 50 && distractors.length < 3; tries++) {
          const dBook = sameTestamentBooks[Math.floor(Math.random() * sameTestamentBooks.length)];
          const dCh = 1 + Math.floor(Math.random() * dBook.ch);
          const label = formatRef(dBook, dCh);
          if (!usedLabels.has(label)) {
            usedLabels.add(label);
            distractors.push(label);
          }
        }
        const opts = shuffleArray([correctRef, ...distractors]);
        const useReflection = Boolean(reflectionLine) && (qIdx % 3 === 1);
        return {
          prompt: useReflection
            ? (isEn
              ? `Which chapter teaches this reflection?\n“${reflectionLine}”`
              : `ఈ ఆత్మీయ పాఠం ఏ అధ్యాయానికి చెందినది?\n“${reflectionLine}”`)
            : (isEn
              ? `Which chapter matches this summary?\n“${summaryLine}”`
              : `ఈ సారాంశం ఏ అధ్యాయానికి చెందినది?\n“${summaryLine}”`),
          opts,
          ans: opts.indexOf(correctRef),
          ref: correctRef,
          bookId: bId,
          ch: chNum,
          v: 1
        };
      });

      const modeTitle = diff === 'hard'
        ? (isEn ? '🔴 Trivia • Hard' : '🔴 ట్రివియా • కఠినం')
        : (isEn ? '🟡 Trivia • Medium' : '🟡 ట్రివియా • మధ్యస్థం');
      launchHubQuiz('curated', modeTitle, questions);
    }

    function openChapterQuizFromReader() {
      const fromKjv = STATE.readerVersion === 'kjv';
      switchTab('quiz');
      const bSel = document.getElementById('quiz-book-select');
      const cSel = document.getElementById('quiz-chapter-select');
      if (bSel) bSel.value = String(STATE.bookId);
      populateQuizChapterSelect();
      if (cSel) cSel.value = String(STATE.chapter);
      startSelectedChapterQuiz(fromKjv ? 'en' : null);
    }

    function generateQuestionsFromVerses(versesPool, count, mode, langOverride = null) {
      const isEn = (langOverride || STATE.lang) === 'en';
      if (!versesPool || versesPool.length < 4) return [];
      const shuffled = shuffleArray(versesPool);
      const questions = [];

      const allWords = [];
      versesPool.forEach((v) => {
        String(v.text || '').split(/\s+/).forEach((w) => {
          const clean = w.replace(/["'.,;:!?()\[\]]/g, '').trim();
          if (clean.length >= (isEn ? 4 : 3) && !allWords.includes(clean)) allWords.push(clean);
        });
      });

      const allRefs = [];
      versesPool.forEach((v) => {
        const label = mode === 'chapter'
          ? (isEn ? `Verse ${v.verse}` : `వచనము ${v.verse}`)
          : (isEn ? `${v.bookEn} ${v.chapter}:${v.verse}` : `${v.bookTe} ${v.chapter}:${v.verse}`);
        if (!allRefs.includes(label)) allRefs.push(label);
      });

      for (let i = 0; i < shuffled.length && questions.length < count; i++) {
        const v = shuffled[i];
        const refLabel = mode === 'chapter'
          ? (isEn ? `Verse ${v.verse}` : `వచనము ${v.verse}`)
          : (isEn ? `${v.bookEn} ${v.chapter}:${v.verse}` : `${v.bookTe} ${v.chapter}:${v.verse}`);
        const fullRef = isEn ? `${v.bookEn} ${v.chapter}:${v.verse}` : `${v.bookTe} ${v.chapter}:${v.verse}`;
        const rawWords = String(v.text || '').split(/\s+/).filter(Boolean);
        const candidates = rawWords.map((w) => w.replace(/["'.,;:!?()\[\]]/g, '').trim()).filter((w) => w.length >= (isEn ? 5 : 4));

        // Alternate between Fill-in-the-Blank and Verse Reference Match
        const useBlank = (i % 2 === 0) && candidates.length >= 2 && allWords.length >= 6;
        if (useBlank) {
          const answerWord = candidates[Math.floor(Math.random() * candidates.length)];
          const distractors = shuffleArray(allWords.filter((w) => w !== answerWord)).slice(0, 3);
          if (distractors.length === 3) {
            const maskedText = String(v.text || '').replace(answerWord, '_____');
            const opts = shuffleArray([answerWord, ...distractors]);
            questions.push({
              prompt: isEn
                ? `Fill in the blank (${fullRef}): "${maskedText}"`
                : `ఖాళీని పూరించండి (${fullRef}): "${maskedText}"`,
              opts,
              ans: opts.indexOf(answerWord),
              ref: fullRef,
              bookId: v.bookId,
              ch: v.chapter,
              v: v.verse
            });
            continue;
          }
        }
        if (allRefs.length >= 4) {
          const distractors = shuffleArray(allRefs.filter((r) => r !== refLabel)).slice(0, 3);
          if (distractors.length === 3) {
            const snippet = String(v.text || '').length > 140 ? `${String(v.text).slice(0, 140)}...` : String(v.text || '');
            const opts = shuffleArray([refLabel, ...distractors]);
            questions.push({
              prompt: isEn
                ? `Which ${mode === 'chapter' ? 'verse in this chapter' : 'reference'} says: "${snippet}"?`
                : `ఈ వాక్యము ఏ ${mode === 'chapter' ? 'వచనములో' : 'పుస్తకము/వచనములో'} ఉంది: "${snippet}"?`,
              opts,
              ans: opts.indexOf(refLabel),
              ref: fullRef,
              bookId: v.bookId,
              ch: v.chapter,
              v: v.verse
            });
          }
        }
      }
      return questions;
    }

    async function startSelectedChapterQuiz(langOverride = null) {
      const bSel = document.getElementById('quiz-book-select');
      const cSel = document.getElementById('quiz-chapter-select');
      const bookId = parseInt(bSel ? bSel.value : STATE.bookId, 10) || 43;
      const ch = parseInt(cSel ? cSel.value : STATE.chapter, 10) || 1;
      const book = BOOKS_66.find((b) => b.id === bookId) || BOOKS_66[42];
      const quizLang = langOverride || STATE.lang;
      const isEn = quizLang === 'en';
      QUIZ_HUB_STATE.lastBookId = bookId;
      QUIZ_HUB_STATE.lastCh = ch;

      showToast(isEn ? `Generating quiz for ${book.en} ${ch}...` : `${book.te} ${ch} క్విజ్ సిద్ధమవుతోంది...`);
      try {
        const data = await fetchBookData(bookId, quizLang);
        const chObj = data && data.chapters && data.chapters.find((c) => parseInt(c.chapter, 10) === ch);
        const verses = (chObj && Array.isArray(chObj.verses)) ? chObj.verses.map((v) => ({
          bookId: book.id, bookTe: book.te, bookEn: book.en, chapter: ch, verse: parseInt(v.verse, 10), text: v.text
        })) : [];
        const qs = generateQuestionsFromVerses(verses, QUIZ_HUB_STATE.length || 10, 'chapter', quizLang);
        if (!qs.length) {
          showToast(isEn ? 'Not enough verses in this chapter for a quiz.' : 'ఈ అధ్యాయంలో క్విజ్‌కు సరిపడా వచనాలు లేవు.');
          return;
        }
        launchHubQuiz('chapter', isEn ? `📖 ${book.en} ${ch}` : `📖 ${book.te} ${ch}`, qs);
      } catch (e) {
        showToast(isEn ? 'Connect to internet to load this chapter.' : 'ఈ అధ్యాయం లోడ్ చేయడానికి ఇంటర్నెట్ అవసరం.');
      }
    }

    async function startJumbledScriptureQuiz() {
      const isEn = STATE.lang === 'en';
      const targetLen = QUIZ_HUB_STATE.length || 10;
      showToast(isEn ? 'Building jumbled Scripture quiz...' : 'జంబుల్డ్ వాక్య క్విజ్ సిద్ధమవుతోంది...');
      const sampleIds = shuffleArray([1, 19, 20, 23, 40, 42, 43, 44, 45, 49, 50, 59]).slice(0, 4);
      const pool = [];
      for (const bid of sampleIds) {
        try {
          const data = await fetchBookData(bid, STATE.lang);
          const book = BOOKS_66.find((b) => b.id === bid);
          if (data && Array.isArray(data.chapters) && data.chapters.length && book) {
            const randCh = data.chapters[Math.floor(Math.random() * data.chapters.length)];
            const verses = shuffleArray(randCh.verses || []).slice(0, 6);
            verses.forEach((v) => pool.push({
              bookId: book.id, bookTe: book.te, bookEn: book.en, chapter: parseInt(randCh.chapter, 10), verse: parseInt(v.verse, 10), text: v.text
            }));
          }
        } catch (e) {}
      }
      const qs = generateQuestionsFromVerses(pool, targetLen, 'jumbled');
      if (!qs.length) {
        showToast(isEn ? 'Offline — try Trivia Mix or a cached chapter.' : 'ఆఫ్‌లైన్ — ట్రివియా మిక్స్ లేదా సేవ్ అయిన అధ్యాయం ప్రయత్నించండి.');
        return;
      }
      launchHubQuiz('jumbled', isEn ? '🎲 Jumbled Scripture' : '🎲 జంబుల్డ్ వాక్య క్విజ్', qs);
    }

    function launchHubQuiz(mode, label, questions) {
      QUIZ_HUB_STATE.mode = mode;
      QUIZ_HUB_STATE.modeLabel = label;
      QUIZ_HUB_STATE.questions = questions;
      QUIZ_HUB_STATE.index = 0;
      QUIZ_HUB_STATE.score = 0;
      QUIZ_HUB_STATE.answered = false;
      QUIZ_HUB_STATE.missed = [];
      document.getElementById('quiz-hub-screen').classList.add('hidden');
      document.getElementById('quiz-runner-screen').classList.remove('hidden');
      if (history && history.pushState && location.hash !== '#quiz/play') {
        history.pushState({ tab: 'quiz', quizActive: true }, '', '#quiz/play');
      }
      const modeEl = document.getElementById('quiz-runner-mode');
      if (modeEl) modeEl.textContent = label;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      renderHubQuizQuestion();
    }

    function backToQuizHub(fromPopstate = false) {
      const runner = document.getElementById('quiz-runner-screen');
      const hub = document.getElementById('quiz-hub-screen');
      if (runner) runner.classList.add('hidden');
      if (hub) hub.classList.remove('hidden');
      renderQuizHubBestBadge();
      if (!fromPopstate && location.hash === '#quiz/play' && history && history.back) {
        history.back();
      }
    }

    function renderHubQuizQuestion() {
      const body = document.getElementById('quiz-runner-body');
      const prog = document.getElementById('quiz-runner-progress');
      const scoreEl = document.getElementById('quiz-runner-score');
      const bar = document.getElementById('quiz-runner-bar');
      if (!body) return;
      const total = QUIZ_HUB_STATE.questions.length;
      const q = QUIZ_HUB_STATE.questions[QUIZ_HUB_STATE.index];
      const isEn = STATE.lang === 'en';
      if (!q) {
        renderHubQuizResult();
        return;
      }
      if (prog) prog.textContent = isEn ? `Question ${QUIZ_HUB_STATE.index + 1} of ${total}` : `ప్రశ్న ${QUIZ_HUB_STATE.index + 1} / ${total}`;
      if (scoreEl) scoreEl.textContent = `${QUIZ_HUB_STATE.score} / ${total}`;
      if (bar) bar.style.width = `${Math.round(((QUIZ_HUB_STATE.index) / total) * 100)}%`;

      const letters = ['A', 'B', 'C', 'D'];
      body.innerHTML = `
        <div class="rounded-2xl bg-white dark:bg-navy-900 p-4 border border-slate-200 dark:border-slate-800 shadow-sm">
          <p class="telugu-scripture font-teluguSerif text-base sm:text-lg font-bold text-navy-900 dark:text-white leading-relaxed">${escapeHtml(q.prompt)}</p>
        </div>
        <div class="space-y-2">
          ${q.opts.map((opt, idx) => `
            <button type="button" onclick="selectHubQuizOption(${idx})" id="hub-quiz-opt-${idx}" class="w-full text-left px-4 py-3 rounded-xl bg-white dark:bg-navy-900 border border-slate-300 dark:border-slate-700 hover:border-gold-500 text-sm font-semibold text-navy-900 dark:text-slate-100 transition flex items-center gap-3">
              <span class="w-6 h-6 rounded-full bg-slate-100 dark:bg-navy-800 text-navy-900 dark:text-gold-400 text-xs font-bold flex items-center justify-center shrink-0">${letters[idx]}</span>
              <span class="leading-snug">${escapeHtml(opt)}</span>
            </button>
          `).join('')}
        </div>
        <div id="hub-quiz-feedback" class="hidden rounded-xl p-3.5 border space-y-2.5"></div>
      `;
    }

    function selectHubQuizOption(selectedIdx) {
      if (QUIZ_HUB_STATE.answered) return;
      QUIZ_HUB_STATE.answered = true;
      const total = QUIZ_HUB_STATE.questions.length;
      const q = QUIZ_HUB_STATE.questions[QUIZ_HUB_STATE.index];
      const isEn = STATE.lang === 'en';
      const isCorrect = selectedIdx === q.ans;
      if (isCorrect) {
        QUIZ_HUB_STATE.score += 1;
      } else {
        if (!Array.isArray(QUIZ_HUB_STATE.missed)) QUIZ_HUB_STATE.missed = [];
        QUIZ_HUB_STATE.missed.push({
          prompt: q.prompt,
          correctOpt: q.opts[q.ans] || '',
          ref: q.ref,
          bookId: q.bookId,
          ch: q.ch,
          v: q.v || 1
        });
      }

      const scoreEl = document.getElementById('quiz-runner-score');
      if (scoreEl) scoreEl.textContent = `${QUIZ_HUB_STATE.score} / ${total}`;

      for (let i = 0; i < q.opts.length; i++) {
        const btn = document.getElementById(`hub-quiz-opt-${i}`);
        if (!btn) continue;
        btn.disabled = true;
        if (i === q.ans) {
          btn.style.backgroundColor = '#DCFCE7';
          btn.style.borderColor = '#16A34A';
          btn.style.color = '#14532D';
        } else if (i === selectedIdx && !isCorrect) {
          btn.style.backgroundColor = '#FEE2E2';
          btn.style.borderColor = '#DC2626';
          btn.style.color = '#7F1D1D';
        } else {
          btn.style.opacity = '0.55';
        }
      }

      const fb = document.getElementById('hub-quiz-feedback');
      if (fb) {
        fb.classList.remove('hidden');
        fb.className = isCorrect
          ? 'rounded-xl p-3.5 border border-emerald-400/60 bg-emerald-100/60 dark:bg-emerald-900/20 space-y-2.5'
          : 'rounded-xl p-3.5 border border-amber-400/60 bg-amber-100/60 dark:bg-amber-900/20 space-y-2.5';
        const statusText = isCorrect
          ? (isEn ? '✅ Correct!' : '✅ సరైన సమాధానం!')
          : (isEn ? '💡 Good try! Answer shown above.' : '💡 పర్వాలేదు! సరైన సమాధానం పైన చూపబడింది.');
        const nextLabel = QUIZ_HUB_STATE.index < total - 1
          ? (isEn ? 'Next Question →' : 'తదుపరి ప్రశ్న →')
          : (isEn ? 'See Results →' : 'ఫలితం చూడండి →');
        fb.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="font-bold text-xs sm:text-sm text-navy-900 dark:text-white">${statusText}</span>
            <button type="button" onclick="chooseChapterFromPicker(${q.bookId}, ${q.ch}, ${q.v || 1})" class="text-xs font-bold text-gold-600 dark:text-gold-400 hover:underline">📖 ${escapeHtml(q.ref)} →</button>
          </div>
          <button type="button" onclick="nextHubQuizQuestion()" class="w-full py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-gold-400 font-bold text-xs shadow">
            ${nextLabel}
          </button>
        `;
      }
    }

    function nextHubQuizQuestion() {
      QUIZ_HUB_STATE.index += 1;
      QUIZ_HUB_STATE.answered = false;
      if (QUIZ_HUB_STATE.index >= QUIZ_HUB_STATE.questions.length) {
        renderHubQuizResult();
      } else {
        renderHubQuizQuestion();
      }
    }

    function renderHubQuizResult() {
      const body = document.getElementById('quiz-runner-body');
      const prog = document.getElementById('quiz-runner-progress');
      const bar = document.getElementById('quiz-runner-bar');
      if (!body) return;
      const isEn = STATE.lang === 'en';
      const total = QUIZ_HUB_STATE.questions.length || 1;
      const score = QUIZ_HUB_STATE.score;
      const pct = Math.round((score / total) * 100);
      const prevBest = parseInt(localStorage.getItem('tb_quiz_best') || '0', 10);
      const best = Math.max(prevBest, pct);
      safeStorageSet('tb_quiz_best', best);
      renderQuizHubBestBadge();

      if (bar) bar.style.width = '100%';
      if (prog) prog.textContent = isEn ? 'Quiz Completed!' : 'క్విజ్ పూర్తయింది!';
      const msg = pct === 100
        ? (isEn ? '🌟 Perfect score! Outstanding!' : '🌟 అద్భుతం! పూర్తి మార్కులు సాధించారు!')
        : pct >= 60
          ? (isEn ? '👏 Well done! Keep growing in God’s Word.' : '👏 చాలా బాగుంది! దేవుని వాక్యంలో మరింతగా ఎదగండి.')
          : (isEn ? '📖 Great effort! Try another round to learn more.' : '📖 మంచి ప్రయత్నం! మరోసారి ఆడి మరిన్ని నేర్చుకోండి.');

      const replayFn = QUIZ_HUB_STATE.mode === 'chapter'
        ? 'startSelectedChapterQuiz()'
        : QUIZ_HUB_STATE.mode === 'jumbled'
          ? 'startJumbledScriptureQuiz()'
          : 'startHubCuratedQuiz()';

      const missedList = Array.isArray(QUIZ_HUB_STATE.missed) ? QUIZ_HUB_STATE.missed : [];
      const reviewHtml = missedList.length ? `
        <div class="rounded-2xl bg-white dark:bg-navy-900 p-4 border border-slate-200 dark:border-slate-800 space-y-2.5 text-left">
          <h5 class="font-bold text-xs sm:text-sm text-navy-900 dark:text-gold-400">📖 ${isEn ? `Review Missed Answers (${missedList.length})` : `తప్పు సమాధానాల సమీక్ష (${missedList.length})`}</h5>
          <div class="space-y-2">
            ${missedList.map((m) => `
              <div class="p-2.5 rounded-xl bg-ivory dark:bg-navy-950 border border-slate-200 dark:border-slate-800 space-y-1">
                <p class="text-xs font-semibold text-navy-900 dark:text-white leading-snug">${escapeHtml(m.prompt)}</p>
                <div class="flex flex-wrap items-center justify-between gap-1.5">
                  <span class="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">✓ ${escapeHtml(m.correctOpt)}</span>
                  <button type="button" onclick="chooseChapterFromPicker(${m.bookId}, ${m.ch}, ${m.v})" class="text-[11px] font-bold text-gold-600 dark:text-gold-400 hover:underline">📖 ${escapeHtml(m.ref)} →</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : '';

      body.innerHTML = `
        <div class="space-y-3">
          <div class="rounded-2xl bg-white dark:bg-navy-900 p-6 border border-slate-200 dark:border-slate-800 text-center space-y-3 shadow-sm">
            <div class="text-4xl">${pct >= 80 ? '🏆' : pct >= 60 ? '🌟' : '📖'}</div>
            <h4 class="font-teluguSerif text-2xl font-bold text-navy-900 dark:text-gold-400">${score} / ${total} (${pct}%)</h4>
            <p class="text-sm font-semibold text-slate-700 dark:text-slate-200 leading-relaxed">${msg}</p>
            <p class="text-xs text-slate-500 dark:text-slate-400">${isEn ? `Best Score: ${best}%` : `అత్యుత్తమ స్కోర్: ${best}%`}</p>
            <div class="flex flex-col sm:flex-row gap-2 pt-2">
              <button type="button" onclick="${replayFn}" class="flex-1 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-900 font-bold text-xs shadow">
                🔄 ${isEn ? 'Play Again' : 'మరో సెట్ ఆడండి'}
              </button>
              <button type="button" onclick="shareQuizChallenge(${score}, ${total}, ${pct})" style="background-color: #059669; color: #ffffff;" class="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow">
                📤 ${isEn ? 'Challenge Friends' : 'స్నేహితులతో షేర్'}
              </button>
              <button type="button" onclick="backToQuizHub()" class="flex-1 py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-bold text-xs">
                ← ${isEn ? 'Back to Quiz Hub' : 'క్విజ్ హబ్'}
              </button>
            </div>
          </div>
          ${reviewHtml}
        </div>
      `;
    }

    function shareQuizChallenge(score, total, pct) {
      const isEn = STATE.lang === 'en';
      const label = QUIZ_HUB_STATE.modeLabel || (isEn ? 'Bible Quiz' : 'బైబిల్ క్విజ్');
      const appUrl = (window.location && window.location.origin && window.location.origin.startsWith('http'))
        ? `${window.location.origin}/#quiz`
        : 'https://etholybible.vercel.app/#quiz';
      const text = isEn
        ? `🧠 I scored ${score}/${total} (${pct}%) on ${label}!\nCan you beat my score? Try it now:\n${appUrl}`
        : `🧠 ${label} లో నేను ${score}/${total} (${pct}%) మార్కులు సాధించాను!\nమీరు కూడా ఆడి మీ స్కోర్ చూడండి:\n${appUrl}`;
      openShareChoiceModal({
        header: isEn ? '🧠 Bible Quiz Challenge' : '🧠 బైబిల్ క్విజ్ ఛాలెంజ్',
        text,
        imgText: isEn
          ? `I scored ${score}/${total} (${pct}%)\non ${label}!\nCan you beat my score?`
          : `${label} లో నేను ${score}/${total} (${pct}%)\nమార్కులు సాధించాను!`,
        ref: isEn ? 'Holy Bible Quiz' : 'పరిశుద్ధ బైబిల్ క్విజ్',
        theme: 'photo:sunrise',
        fileName: 'quiz_score.png'
      });
      return;
      if (navigator.share) {
        navigator.share({ title: isEn ? 'Bible Quiz Challenge' : 'బైబిల్ క్విజ్ ఛాలెంజ్', text }).catch(() => {});
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text)
          .then(() => showToast(isEn ? 'Quiz challenge copied! 📤' : 'క్విజ్ ఛాలెంజ్ కాపీ చేయబడింది! 📤'))
          .catch(() => showToast(isEn ? 'Unable to share' : 'షేర్ చేయలేకపోయాము'));
      }
    }

    function openBibleQuizModal() {
      switchTab('quiz');
    }

    function startBibleQuizSet() {
      const total = BIBLE_QUIZ_QUESTIONS.length;
      let seen = safeJsonParse(localStorage.getItem('tb_quiz_seen'), []);
      if (!Array.isArray(seen)) seen = [];
      let remaining = [];
      for (let i = 0; i < total; i++) {
        if (!seen.includes(i)) remaining.push(i);
      }
      if (remaining.length < 5) {
        seen = [];
        remaining = Array.from({ length: total }, (_, i) => i);
      }
      for (let i = remaining.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [remaining[i], remaining[j]] = [remaining[j], remaining[i]];
      }
      const chosenIndices = remaining.slice(0, 5);
      seen.push(...chosenIndices);
      safeStorageSet('tb_quiz_seen', JSON.stringify(seen));
      QUIZ_STATE.questions = chosenIndices.map((idx) => BIBLE_QUIZ_QUESTIONS[idx]);
      QUIZ_STATE.index = 0;
      QUIZ_STATE.score = 0;
      QUIZ_STATE.answered = false;
      renderBibleQuizQuestion();
    }

    function renderBibleQuizQuestion() {
      const body = document.getElementById('bible-quiz-body');
      const prog = document.getElementById('bible-quiz-progress');
      const scorePill = document.getElementById('bible-quiz-score-pill');
      if (!body) return;
      const isEn = STATE.lang === 'en';
      const q = QUIZ_STATE.questions[QUIZ_STATE.index];
      if (!q) {
        renderBibleQuizResult();
        return;
      }
      if (prog) prog.textContent = isEn ? `Question ${QUIZ_STATE.index + 1} of 5` : `ప్రశ్న ${QUIZ_STATE.index + 1} / 5`;
      if (scorePill) scorePill.textContent = `${QUIZ_STATE.score} / 5`;

      const qText = isEn ? q.qEn : q.qTe;
      const opts = isEn ? q.optsEn : q.optsTe;
      const letters = ['A', 'B', 'C', 'D'];

      body.innerHTML = `
        <div class="rounded-2xl bg-ivory dark:bg-navy-950 p-4 border border-slate-200 dark:border-slate-800">
          <p class="font-teluguSerif text-base sm:text-lg font-bold text-navy-900 dark:text-white leading-relaxed">${escapeHtml(qText)}</p>
        </div>
        <div id="bible-quiz-options" class="space-y-2">
          ${opts.map((opt, idx) => `
            <button type="button" onclick="selectBibleQuizOption(${idx})" id="quiz-opt-${idx}" class="w-full text-left px-4 py-3 rounded-xl bg-white dark:bg-navy-950 border border-slate-300 dark:border-slate-700 hover:border-gold-500 text-sm font-semibold text-navy-900 dark:text-slate-100 transition flex items-center gap-3">
              <span class="w-6 h-6 rounded-full bg-slate-100 dark:bg-navy-800 text-navy-900 dark:text-gold-400 text-xs font-bold flex items-center justify-center shrink-0">${letters[idx]}</span>
              <span class="leading-snug">${escapeHtml(opt)}</span>
            </button>
          `).join('')}
        </div>
        <div id="bible-quiz-feedback" class="hidden rounded-xl p-3.5 border space-y-2"></div>
      `;
    }

    function selectBibleQuizOption(selectedIdx) {
      if (QUIZ_STATE.answered) return;
      QUIZ_STATE.answered = true;
      const q = QUIZ_STATE.questions[QUIZ_STATE.index];
      const isEn = STATE.lang === 'en';
      const isCorrect = selectedIdx === q.ans;
      if (isCorrect) QUIZ_STATE.score += 1;

      const scorePill = document.getElementById('bible-quiz-score-pill');
      if (scorePill) scorePill.textContent = `${QUIZ_STATE.score} / 5`;

      for (let i = 0; i < 4; i++) {
        const btn = document.getElementById(`quiz-opt-${i}`);
        if (!btn) continue;
        btn.disabled = true;
        if (i === q.ans) {
          btn.className = 'w-full text-left px-4 py-3 rounded-xl bg-emerald-100 dark:bg-emerald-900/40 border-2 border-emerald-500 text-sm font-bold text-emerald-900 dark:text-emerald-200 flex items-center gap-3';
        } else if (i === selectedIdx && !isCorrect) {
          btn.className = 'w-full text-left px-4 py-3 rounded-xl bg-red-100 dark:bg-red-900/40 border-2 border-red-500 text-sm font-bold text-red-900 dark:text-red-200 flex items-center gap-3';
        } else {
          btn.className = 'w-full text-left px-4 py-3 rounded-xl bg-white dark:bg-navy-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-400 flex items-center gap-3 opacity-60';
        }
      }

      const fb = document.getElementById('bible-quiz-feedback');
      if (fb) {
        fb.classList.remove('hidden');
        fb.className = isCorrect
          ? 'rounded-xl p-3.5 border border-emerald-400/60 bg-emerald-100/60 dark:bg-emerald-900/20 space-y-2.5'
          : 'rounded-xl p-3.5 border border-amber-400/60 bg-amber-100/60 dark:bg-amber-900/20 space-y-2.5';
        const statusText = isCorrect
          ? (isEn ? '✅ Correct!' : '✅ సరైన సమాధానం!')
          : (isEn ? '💡 Good try! Here is the answer:' : '💡 పర్వాలేదు! సరైన సమాధానం:');
        const refText = isEn ? q.refEn : q.refTe;
        const nextLabel = QUIZ_STATE.index < 4
          ? (isEn ? 'Next Question →' : 'తదుపరి ప్రశ్న →')
          : (isEn ? 'See Results →' : 'ఫలితం చూడండి →');
        fb.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="font-bold text-xs sm:text-sm text-navy-900 dark:text-white">${statusText}</span>
            <button type="button" onclick="closeModal('modal-bible-quiz', true); chooseChapterFromPicker(${q.bookId}, ${q.ch})" class="text-xs font-bold text-gold-600 dark:text-gold-400 hover:underline">📖 ${escapeHtml(refText)} →</button>
          </div>
          <button type="button" onclick="nextBibleQuizQuestion()" class="w-full py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-gold-400 font-bold text-xs shadow">
            ${nextLabel}
          </button>
        `;
      }
    }

    function nextBibleQuizQuestion() {
      QUIZ_STATE.index += 1;
      QUIZ_STATE.answered = false;
      if (QUIZ_STATE.index >= QUIZ_STATE.questions.length) {
        renderBibleQuizResult();
      } else {
        renderBibleQuizQuestion();
      }
    }

    function renderBibleQuizResult() {
      const body = document.getElementById('bible-quiz-body');
      const prog = document.getElementById('bible-quiz-progress');
      if (!body) return;
      const isEn = STATE.lang === 'en';
      const score = QUIZ_STATE.score;
      const prevBest = parseInt(localStorage.getItem('tb_quiz_best') || '0', 10);
      const best = Math.max(prevBest, score);
      safeStorageSet('tb_quiz_best', best);
      renderBibleQuizBestBadge();

      if (prog) prog.textContent = isEn ? 'Quiz Completed!' : 'క్విజ్ పూర్తయింది!';
      const msg = score === 5
        ? (isEn ? '🌟 Amazing! Perfect 5/5 score!' : '🌟 అద్భుతం! 5/5 పూర్తి మార్కులు సాధించారు!')
        : score >= 3
          ? (isEn ? '👏 Well done! Keep growing in God’s Word.' : '👏 చాలా బాగుంది! దేవుని వాక్యంలో మరింతగా ఎదగండి.')
          : (isEn ? '📖 Great effort! Try another round to learn more.' : '📖 మంచి ప్రయత్నం! మరో సెట్ ఆడి మరిన్ని విషయాలు నేర్చుకోండి.');

      body.innerHTML = `
        <div class="text-center space-y-3 py-3">
          <div class="text-4xl">${score >= 4 ? '🏆' : score >= 3 ? '🌟' : '📖'}</div>
          <h4 class="font-teluguSerif text-2xl font-bold text-navy-900 dark:text-gold-400">${score} / 5</h4>
          <p class="text-sm font-semibold text-slate-700 dark:text-slate-200 leading-relaxed">${msg}</p>
          <p class="text-xs text-slate-500 dark:text-slate-400">${isEn ? `Best Score: ${best}/5` : `అత్యుత్తమ స్కోర్: ${best}/5`}</p>
          <div class="flex flex-col sm:flex-row gap-2 pt-2">
            <button type="button" onclick="startBibleQuizSet(true)" class="flex-1 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-900 font-bold text-xs shadow">
              🔄 ${isEn ? 'Play Another Set' : 'మరో సెట్ ఆడండి'}
            </button>
            <button type="button" onclick="closeModal('modal-bible-quiz')" class="flex-1 py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-bold text-xs">
              ✓ ${isEn ? 'Done' : 'పూర్తయింది'}
            </button>
          </div>
        </div>
      `;
    }

    // ==================== VERSE COMPARE & SIMPLE TELUGU GLOSSARY ====================
    const USFM_CODES_66 = [
      'GEN','EXO','LEV','NUM','DEU','JOS','JDG','RUT','1SA','2SA','1KI','2KI','1CH','2CH','EZR','NEH','EST','JOB','PSA','PRO',
      'ECC','SNG','ISA','JER','LAM','EZK','DAN','HOS','JOL','AMO','OBA','JON','MIC','NAM','HAB','ZEP','HAG','ZEC','MAL',
      'MAT','MRK','LUK','JHN','ACT','ROM','1CO','2CO','GAL','EPH','PHP','COL','1TH','2TH','1TI','2TI','TIT','PHM','HEB','JAS',
      '1PE','2PE','1JN','2JN','3JN','JUD','REV'
    ];
    const IRV_CHAPTER_CACHE = {};

    async function fetchTeluguIrvChapter(bookId, ch) {
      const cacheKey = `${bookId}:${ch}`;
      if (IRV_CHAPTER_CACHE[cacheKey]) return IRV_CHAPTER_CACHE[cacheKey];
      const usfm = USFM_CODES_66[bookId - 1];
      if (!usfm) return null;
      const url = `https://bible.helloao.org/api/tel_irv/${usfm}/${ch}.json`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`IRV HTTP ${res.status}`);
      const json = await res.json();
      const map = {};
      const items = (json && json.chapter && Array.isArray(json.chapter.content)) ? json.chapter.content : [];
      items.forEach((item) => {
        if (item && item.type === 'verse' && item.number && Array.isArray(item.content)) {
          const text = item.content.map((part) => {
            if (typeof part === 'string') return part;
            if (part && typeof part.text === 'string') return part.text;
            return '';
          }).join(' ').replace(/\s+/g, ' ').trim();
          if (text) map[parseInt(item.number, 10)] = text;
        }
      });
      IRV_CHAPTER_CACHE[cacheKey] = map;
      return map;
    }

    async function openVerseCompareModal() {
      const selected = getSelectedVerseObjects();
      if (!selected.length) return;
      const first = selected[0];
      const range = formatVerseRange(selected);
      const bookMeta = BOOKS_66.find((b) => b.id === first.bookId);
      const isEn = STATE.lang === 'en';
      const refEl = document.getElementById('verse-compare-ref');
      const bodyEl = document.getElementById('verse-compare-body');
      if (refEl) refEl.textContent = `${bookMeta ? bookMeta.te : first.bookTe} (${bookMeta ? bookMeta.en : first.bookEn}) ${first.chapter}:${range}`;
      if (!bodyEl) return;

      bodyEl.innerHTML = `<p class="text-xs text-slate-500">${isEn ? 'Loading BSI, IRV Simple Telugu & English...' : 'BSI, సరళ తెలుగు (IRV) & English లోడ్ అవుతోంది...'}</p>`;
      openModal('modal-verse-compare');

      const verseNums = selected.map((v) => v.verse);
      let teText = '';
      let irvText = '';
      let enText = '';
      const [teRes, irvRes, enRes] = await Promise.allSettled([
        fetchBookData(first.bookId, 'te'),
        fetchTeluguIrvChapter(first.bookId, first.chapter),
        fetchBookData(first.bookId, 'en')
      ]);

      if (teRes.status === 'fulfilled' && teRes.value) {
        const teCh = teRes.value.chapters.find((c) => parseInt(c.chapter, 10) === first.chapter);
        if (teCh) teText = teCh.verses.filter((vo) => verseNums.includes(parseInt(vo.verse, 10))).map((vo) => `${vo.verse}. ${vo.text}`).join(' ');
      }
      if (irvRes.status === 'fulfilled' && irvRes.value) {
        irvText = verseNums.filter((n) => irvRes.value[n]).map((n) => `${n}. ${irvRes.value[n]}`).join(' ');
      }
      if (enRes.status === 'fulfilled' && enRes.value) {
        const enCh = enRes.value.chapters.find((c) => parseInt(c.chapter, 10) === first.chapter);
        if (enCh) enText = enCh.verses.filter((vo) => verseNums.includes(parseInt(vo.verse, 10))).map((vo) => `${vo.verse}. ${vo.text}`).join(' ');
      }

      bodyEl.innerHTML = `
        <div class="rounded-2xl bg-gold-100/60 dark:bg-navy-800/70 p-4 border border-gold-500/40 space-y-1.5">
          <span class="text-[11px] font-bold uppercase tracking-wider text-navy-900 dark:text-gold-400">✨ సరళ తెలుగు (IRV • Modern Simple Telugu)</span>
          <p class="telugu-scripture text-base text-navy-950 dark:text-white leading-relaxed">${escapeHtml(irvText || (navigator.onLine ? (isEn ? 'Not available for this verse.' : 'ఈ వచనానికి అందుబాటులో లేదు.') : (isEn ? 'Internet connection needed to load Simple Telugu (IRV).' : 'సరళ తెలుగు (IRV) లోడ్ చేయడానికి ఇంటర్నెట్ అవసరం.')))}</p>
        </div>
        <div class="rounded-2xl bg-ivory dark:bg-navy-950 p-4 border border-slate-200 dark:border-slate-800 space-y-1.5">
          <span class="text-[11px] font-bold uppercase tracking-wider text-gold-600 dark:text-gold-400">📖 తెలుగు (BSI • Classic)</span>
          <p class="telugu-scripture text-base text-navy-900 dark:text-white leading-relaxed">${escapeHtml(teText || (isEn ? 'Unavailable offline' : 'ఆఫ్‌లైన్‌లో అందుబాటులో లేదు'))}</p>
        </div>
        <div class="rounded-2xl bg-ivory dark:bg-navy-950 p-4 border border-slate-200 dark:border-slate-800 space-y-1.5">
          <span class="text-[11px] font-bold uppercase tracking-wider text-gold-600 dark:text-gold-400">🌍 English (KJV)</span>
          <p class="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">${escapeHtml(enText || (isEn ? 'Unavailable offline' : 'ఆఫ్‌లైన్‌లో అందుబాటులో లేదు'))}</p>
        </div>
      `;
    }

    // ==================== SCRIPTURE MEMORY PRACTICE MODULE ====================
    const MEMORIZE_STATE = { level: 1, words: [], maskedIndices: new Set(), revealedIndices: new Set() };

    function openMemorizeVerseModal() {
      const d = STATE.dailyVerseObj || {};
      const isEn = STATE.lang === 'en';
      const rawText = (isEn ? d.en : d.text) || '';
      const refText = (isEn ? d.refEn : d.ref) || '';
      const refEl = document.getElementById('memorize-verse-ref');
      if (refEl) refEl.textContent = refText;
      MEMORIZE_STATE.words = rawText.replace(/^"|"$/g, '').trim().split(/\s+/).filter(Boolean);
      MEMORIZE_STATE.level = 1;
      setMemorizeLevel(1);
      openModal('modal-memorize-verse');
    }

    function setMemorizeLevel(lvl) {
      MEMORIZE_STATE.level = lvl;
      [1, 2, 3].forEach((n) => {
        const btn = document.getElementById(`mem-lvl-${n}`);
        if (!btn) return;
        btn.className = n === lvl
          ? 'px-3 py-1 rounded-full bg-navy-900 text-gold-400 text-xs font-bold'
          : 'px-3 py-1 rounded-full bg-slate-100 dark:bg-navy-800 text-xs font-bold';
      });
      renderMemorizeVerse();
    }

    function renderMemorizeVerse() {
      const ratio = MEMORIZE_STATE.level === 3 ? 0.8 : MEMORIZE_STATE.level === 2 ? 0.5 : 0.25;
      MEMORIZE_STATE.maskedIndices = new Set();
      MEMORIZE_STATE.revealedIndices = new Set();
      MEMORIZE_STATE.words.forEach((_, idx) => {
        if (Math.random() < ratio) MEMORIZE_STATE.maskedIndices.add(idx);
      });
      if (MEMORIZE_STATE.maskedIndices.size === 0 && MEMORIZE_STATE.words.length > 1) {
        MEMORIZE_STATE.maskedIndices.add(Math.floor(MEMORIZE_STATE.words.length / 2));
      }
      drawMemorizeWords();
    }

    function drawMemorizeWords() {
      const wrap = document.getElementById('memorize-verse-words');
      if (!wrap) return;
      wrap.innerHTML = MEMORIZE_STATE.words.map((w, idx) => {
        const isMasked = MEMORIZE_STATE.maskedIndices.has(idx) && !MEMORIZE_STATE.revealedIndices.has(idx);
        if (isMasked) {
          return `<button type="button" onclick="revealMemorizeWord(${idx})" class="px-2 py-0.5 rounded-lg bg-gold-100 dark:bg-navy-800 border border-gold-500/60 text-gold-700 dark:text-gold-400 font-bold text-sm">_____</button>`;
        }
        const wasRevealed = MEMORIZE_STATE.revealedIndices.has(idx);
        return `<span class="${wasRevealed ? 'text-emerald-700 dark:text-emerald-400 font-bold underline decoration-dotted' : 'text-navy-900 dark:text-white'}">${escapeHtml(w)}</span>`;
      }).join(' ');
    }

    function revealMemorizeWord(idx) {
      MEMORIZE_STATE.revealedIndices.add(idx);
      drawMemorizeWords();
    }

    function revealAllMemorizeWords() {
      MEMORIZE_STATE.maskedIndices.forEach((idx) => MEMORIZE_STATE.revealedIndices.add(idx));
      drawMemorizeWords();
    }

    ['modal-picker', 'modal-bookmark', 'modal-status-card', 'modal-dev-login', 'modal-reading-progress', 'modal-visual-study', 'modal-story-reader', 'modal-telugu-ocr', 'modal-bible-quiz', 'modal-verse-compare', 'modal-memorize-verse'].forEach((id) => {
      const modal = document.getElementById(id);
      if (modal) {
        modal.addEventListener('click', (e) => {
          if (e.target === modal) {
            if (id === 'modal-story-reader') closeStoryModal();
            else closeModal(id);
          }
        });
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if ('speechSynthesis' in window && !document.getElementById('modal-story-reader').classList.contains('hidden')) {
          window.speechSynthesis.cancel();
        }
        ['modal-picker', 'modal-bookmark', 'modal-status-card', 'modal-dev-login', 'modal-reading-progress', 'modal-visual-study', 'modal-story-reader', 'modal-telugu-ocr', 'modal-bible-quiz', 'modal-verse-compare', 'modal-memorize-verse'].forEach(closeModal);
      } else if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.getAttribute('role') === 'button') {
        e.preventDefault();
        e.target.click();
      }
    });

    // ==================== DEVELOPER MODE (ADMIN) ====================
    const DEV_USER_ID = 'admin';
    const DEV_PWD_SHA256 = '6bc6a819c3360f7b4f0d7ffd6df159a280ef39474ed08f3d918acf53b9763a56';

    async function sha256Hex(text) {
      const buf = new TextEncoder().encode(text);
      const hash = await crypto.subtle.digest('SHA-256', buf);
      return Array.from(new Uint8Array(hash)).map((b) => b.toString(16).padStart(2, '0')).join('');
    }

    function openDevLoginModal() {
      if (sessionStorage.getItem('tb_dev_mode') === 'true') {
        const speedSel = document.getElementById('audio-speed-select');
      if (speedSel) speedSel.value = String(STATE.audioSpeed);
      updateAudioAutoNextUI();
      applyDevModeVisibility();
        showToast(STATE.lang === 'en' ? 'Developer Mode is already active' : 'Developer Mode ఇప్పటికే ఆన్‌లో ఉంది');
        return;
      }
      document.getElementById('dev-userid').value = '';
      document.getElementById('dev-password').value = '';
      document.getElementById('dev-login-error').classList.add('hidden');
      openModal('modal-dev-login');
    }

    async function submitDevLogin(event) {
      event.preventDefault();
      const uid = document.getElementById('dev-userid').value.trim();
      const pwd = document.getElementById('dev-password').value;
      const errEl = document.getElementById('dev-login-error');

      const hash = await sha256Hex(pwd);
      if (uid === DEV_USER_ID && hash === DEV_PWD_SHA256) {
        sessionStorage.setItem('tb_dev_mode', 'true');
        closeModal('modal-dev-login');
        const speedSel = document.getElementById('audio-speed-select');
      if (speedSel) speedSel.value = String(STATE.audioSpeed);
      updateAudioAutoNextUI();
      applyDevModeVisibility();
        showToast('Developer Mode activated 🛠️');
      } else {
        errEl.textContent = 'Invalid User ID or Password';
        errEl.classList.remove('hidden');
      }
    }

    function devLogout() {
      sessionStorage.removeItem('tb_dev_mode');
      const speedSel = document.getElementById('audio-speed-select');
      if (speedSel) speedSel.value = String(STATE.audioSpeed);
      updateAudioAutoNextUI();
      applyDevModeVisibility();
      showToast('Exited Developer Mode');
    }

    async function refreshDevDiagnostics() {
      const diag = document.getElementById('dev-diagnostics');
      if (!diag || sessionStorage.getItem('tb_dev_mode') !== 'true') return;
      const bookCount = await BookDB.count();
      const swReady = ('serviceWorker' in navigator && navigator.serviceWorker.controller) ? 'Active' : 'Not controlling';
      const authInfo = window.CloudSync && window.CloudSync.user
        ? `${window.CloudSync.user.isAnonymous ? 'Anonymous' : 'Google'} (${window.CloudSync.user.uid})`
        : 'Offline / Not signed in';
      diag.innerHTML = `
        <div>IndexedDB Books: <span class="text-gold-400">${bookCount} / 66</span></div>
        <div>Service Worker: <span class="text-gold-400">${escapeHtml(swReady)}</span></div>
        <div>Firebase Auth: <span class="text-gold-400">${escapeHtml(authInfo)}</span></div>
      `;
    }
    window.refreshDevDiagnostics = refreshDevDiagnostics;

    async function refreshAdminInstallStats() {
      const box = document.getElementById('dev-install-stats');
      if (!box) return;
      if (!window.CloudSync || typeof window.CloudSync.fetchAdminStats !== 'function') {
        box.textContent = 'Firebase not ready.';
        return;
      }
      box.textContent = 'Loading...';
      try {
        const s = await window.CloudSync.fetchAdminStats();
        const platStr = Object.entries(s.platforms || {}).map(([k, v]) => `${k}: ${v}`).join(' • ') || 'None yet';
        const recentHtml = (s.recent || []).map((r) => {
          const who = r.displayName || r.email || `Anon (${String(r.uid || '').slice(0, 6)})`;
          const dt = String(r.lastSeenAt || r.installedAt || '').slice(0, 10);
          return `<div class="flex justify-between gap-2 border-t border-white/10 pt-1">
            <span class="truncate">${escapeHtml(who)} • ${escapeHtml(r.platform || '?')}</span>
            <span class="text-slate-400 shrink-0">${escapeHtml(dt)}</span>
          </div>`;
        }).join('');
        box.innerHTML = `
          <div>Installed Devices: <span class="text-gold-400 font-bold">${s.totalInstalls}</span></div>
          <div>Push Enabled: <span class="text-gold-400 font-bold">${s.pushEnabled}</span> / ${s.pushTotal}</div>
          <div>Platforms: <span class="text-slate-200">${escapeHtml(platStr)}</span></div>
          ${recentHtml ? `<div class="pt-1.5 space-y-1">${recentHtml}</div>` : '<div class="text-slate-400 pt-1">No installs logged yet.</div>'}
        `;
      } catch (e) {
        box.innerHTML = `<span class="text-amber-300">Access denied or offline. Sign in with your admin Google account &amp; check Firestore rules.</span>`;
      }
    }
    window.refreshAdminInstallStats = refreshAdminInstallStats;

    function applyDevModeVisibility() {
      const isDev = sessionStorage.getItem('tb_dev_mode') === 'true';
      const panel = document.getElementById('dev-panel');
      if (panel) panel.classList.toggle('hidden', !isDev);
      if (isDev) refreshDevDiagnostics();
      if (STATE.currentVerses && STATE.currentVerses.length > 0) renderVersesList();
    }

    // ==================== ADMIN INLINE VERSE EDITOR (FIRESTORE OVERRIDES) ====================
    let _activeEditVerse = null;

    function _readAllVerseOverridesCache() {
      const parsed = safeJsonParse(localStorage.getItem('tb_verse_overrides_cache'), {});
      return (parsed && typeof parsed === 'object') ? parsed : {};
    }

    function getCachedVerseOverrides(lang, bookId, chapter) {
      const key = `${lang}_${bookId}_${chapter}`;
      const all = _readAllVerseOverridesCache();
      return (all[key] && typeof all[key] === 'object') ? all[key] : {};
    }

    function saveCachedVerseOverrides(lang, bookId, chapter, mapObj) {
      const key = `${lang}_${bookId}_${chapter}`;
      const all = _readAllVerseOverridesCache();
      if (mapObj && Object.keys(mapObj).length > 0) {
        all[key] = mapObj;
      } else {
        delete all[key];
      }
      safeStorageSet('tb_verse_overrides_cache', JSON.stringify(all));
    }

    async function syncChapterVerseOverridesFromCloud(lang, bookId, chapter) {
      if (!navigator.onLine || !window.CloudSync || typeof window.CloudSync.fetchVerseOverrides !== 'function') return;
      const cloudMap = await window.CloudSync.fetchVerseOverrides(lang, bookId, chapter);
      if (!cloudMap) return;
      saveCachedVerseOverrides(lang, bookId, chapter, cloudMap);
      if (STATE.lang !== lang || STATE.bookId !== bookId || STATE.chapter !== chapter) return;
      let changed = false;
      STATE.currentVerses.forEach((v) => {
        const nextText = cloudMap[String(v.verse)] || v.origText || v.text;
        const nextEdited = Boolean(cloudMap[String(v.verse)]);
        if (v.text !== nextText || v.adminEdited !== nextEdited) {
          v.text = nextText;
          v.adminEdited = nextEdited;
          changed = true;
        }
      });
      if (changed) renderVersesList();
    }

    function openEditVerseModal(bookId, chapter, verseNum) {
      if (sessionStorage.getItem('tb_dev_mode') !== 'true') return;
      const v = STATE.currentVerses.find((x) => x.bookId === bookId && x.chapter === chapter && x.verse === verseNum);
      if (!v) return;
      _activeEditVerse = { lang: STATE.lang, bookId, chapter, verseNum };
      const titleEl = document.getElementById('edit-verse-title');
      const areaEl = document.getElementById('edit-verse-textarea');
      const statusEl = document.getElementById('edit-verse-status');
      const revertBtn = document.getElementById('btn-revert-verse');
      if (titleEl) {
        const bName = STATE.lang === 'en' ? v.bookEn : v.bookTe;
        titleEl.textContent = `✏️ ${bName} ${chapter}:${verseNum} (${STATE.lang.toUpperCase()})`;
      }
      if (areaEl) areaEl.value = v.text || '';
      if (statusEl) statusEl.classList.add('hidden');
      if (revertBtn) revertBtn.classList.toggle('hidden', !v.adminEdited);
      openModal('modal-edit-verse');
    }

    function autoFixEditVerseSpacing() {
      const areaEl = document.getElementById('edit-verse-textarea');
      if (!areaEl) return;
      let txt = String(areaEl.value || '');
      txt = txt.replace(/[ \t]{2,}/g, ' ');
      txt = txt.replace(/\s+([,.;:!?])/g, '$1');
      txt = txt.replace(/([,.;:!?])([^\s\d"'’”)\]])/g, '$1 $2');
      // Common Telugu sentence-ending verb suffixes glued directly to the next word in BSI upstream
      txt = txt.replace(/(చున్నాడు|చున్నది|చున్నారు|యున్నావు|యున్నాడు|యున్నది|భయపడను|పరచుదువు|వచ్చును|యుండును|కలుగును|అనెను|చెప్పెను|చేసెను|పోయెను)(?=[\u0C05-\u0C39])/g, '$1. ');
      txt = txt.replace(/[ \t]{2,}/g, ' ').trim();
      areaEl.value = txt;
      showToast('Spacing cleaned ✨ — review & click Save to Cloud');
    }

    async function saveAdminVerseEdit() {
      if (!_activeEditVerse) return;
      const { lang, bookId, chapter, verseNum } = _activeEditVerse;
      const areaEl = document.getElementById('edit-verse-textarea');
      const statusEl = document.getElementById('edit-verse-status');
      const saveBtn = document.getElementById('btn-save-verse-edit');
      const newText = String(areaEl ? areaEl.value : '').trim();
      if (!newText) {
        showToast('Verse text cannot be empty');
        return;
      }
      if (!window.CloudSync || typeof window.CloudSync.saveVerseOverride !== 'function') {
        showToast('Firebase not ready');
        return;
      }
      if (saveBtn) saveBtn.disabled = true;
      if (statusEl) {
        statusEl.textContent = 'Saving to Firestore...';
        statusEl.className = 'text-[11px] text-slate-500 dark:text-slate-400';
      }
      try {
        await window.CloudSync.saveVerseOverride(lang, bookId, chapter, verseNum, newText);
        const curMap = Object.assign({}, getCachedVerseOverrides(lang, bookId, chapter));
        curMap[String(verseNum)] = newText;
        saveCachedVerseOverrides(lang, bookId, chapter, curMap);
        const vObj = STATE.currentVerses.find((x) => x.bookId === bookId && x.chapter === chapter && x.verse === verseNum);
        if (vObj) {
          vObj.text = newText;
          vObj.adminEdited = true;
        }
        renderVersesList();
        closeModal('modal-edit-verse');
        showToast('Verse updated across all devices ☁️✅');
      } catch (e) {
        const who = (window.CloudSync && window.CloudSync.user && !window.CloudSync.user.isAnonymous)
          ? (window.CloudSync.user.email || 'Google user')
          : 'Anonymous / Not signed in';
        const reason = (e && e.message) ? e.message : String(e || 'Permission denied');
        if (statusEl) {
          statusEl.textContent = `Save failed (${who}): ${reason}. Check Settings → Google Sign-In & Firestore verse_overrides rules.`;
          statusEl.className = 'text-[11px] text-red-600 dark:text-red-400 font-semibold';
        }
      } finally {
        if (saveBtn) saveBtn.disabled = false;
      }
    }

    async function revertAdminVerseEdit() {
      if (!_activeEditVerse) return;
      const { lang, bookId, chapter, verseNum } = _activeEditVerse;
      try {
        await window.CloudSync.deleteVerseOverride(lang, bookId, chapter, verseNum);
        const curMap = Object.assign({}, getCachedVerseOverrides(lang, bookId, chapter));
        delete curMap[String(verseNum)];
        saveCachedVerseOverrides(lang, bookId, chapter, curMap);
        const vObj = STATE.currentVerses.find((x) => x.bookId === bookId && x.chapter === chapter && x.verse === verseNum);
        if (vObj) {
          vObj.text = vObj.origText || vObj.text;
          vObj.adminEdited = false;
        }
        renderVersesList();
        closeModal('modal-edit-verse');
        showToast('Reverted to original verse text ↩');
      } catch (e) {
        showToast('Revert failed — check admin sign-in & Firestore rules');
      }
    }

    function exportUserData() {
      const payload = {
        exportedAt: new Date().toISOString(),
        highlights: STATE.highlights,
        bookmarks: STATE.bookmarks,
        history: STATE.history,
        settings: {
          fontSize: STATE.fontSize,
          darkMode: STATE.darkMode,
          englishLabels: STATE.englishLabels,
          redLetterMode: STATE.redLetterMode
        }
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `telugu-bible-backup-${new Date().toISOString().slice(0, 10)}.json`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
      showToast(STATE.lang === 'en' ? 'Backup file downloaded 💾' : 'బ్యాకప్ ఫైల్ డౌన్‌లోడ్ పూర్తయింది 💾');
    }

    function importUserData(event) {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const data = safeJsonParse(reader.result, null);
        if (!data || typeof data !== 'object') {
          showToast(STATE.lang === 'en' ? 'Invalid backup file' : 'చెల్లని బ్యాకప్ ఫైల్');
          return;
        }
        if (data.highlights && typeof data.highlights === 'object') {
          STATE.highlights = data.highlights;
          safeStorageSet('tb_highlights', JSON.stringify(STATE.highlights));
        }
        if (Array.isArray(data.bookmarks)) {
          STATE.bookmarks = data.bookmarks;
          safeStorageSet('tb_bookmarks', JSON.stringify(STATE.bookmarks));
        }
        if (Array.isArray(data.history)) {
          STATE.history = data.history;
          safeStorageSet('tb_history', JSON.stringify(STATE.history));
        }
        renderBookmarksList(STATE.activeBookmarkFilter);
        renderRecentHistory();
        if (STATE.currentVerses.length > 0) renderVersesList();
        showToast(STATE.lang === 'en' ? 'Backup restored successfully ✅' : 'బ్యాకప్ విజయవంతంగా రీస్టోర్ చేయబడింది ✅');
      };
      reader.readAsText(file);
      event.target.value = '';
    }

    let toastTimer;
    function showToast(msg) {
      const box = document.getElementById('toast-box');
      document.getElementById('toast-text').textContent = msg;
      box.classList.remove('hidden');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => box.classList.add('hidden'), 2600);
    }

    async function checkForAppUpdate() {
      const isEn = STATE.lang === 'en';
      if (!('serviceWorker' in navigator)) {
        showToast(isEn ? 'App updates are automatic in this browser.' : 'ఈ బ్రౌజర్‌లో అప్‌డేట్‌లు ఆటోమేటిక్‌గా వస్తాయి.');
        return;
      }
      showToast(isEn ? 'Checking for updates...' : 'అప్‌డేట్‌ల కోసం తనిఖీ చేస్తోంది...');
      try {
        const reg = await navigator.serviceWorker.getRegistration();
        if (!reg) {
          showToast(isEn ? 'You are on the latest version!' : 'మీరు తాజా వెర్షన్‌లో ఉన్నారు!');
          return;
        }
        await reg.update();
        if (reg.waiting) {
          reg.waiting.postMessage({ type: 'SKIP_WAITING' });
          showToast(isEn ? 'Update found! Reloading...' : 'కొత్త అప్‌డేట్ దొరికింది! రీలోడ్ అవుతోంది...');
          setTimeout(() => window.location.reload(), 600);
        } else {
          showToast(isEn ? '✅ You are on the latest version!' : '✅ మీరు తాజా వెర్షన్‌లో ఉన్నారు!');
        }
      } catch (e) {
        showToast(isEn ? 'Could not check updates (offline).' : 'అప్‌డేట్ తనిఖీ చేయలేకపోయాము (ఆఫ్‌లైన్).');
      }
    }

    // Keyboard shortcuts for desktop/tablet: ArrowLeft/ArrowRight (chapters), Space (audio), Escape (modals/selection)
    document.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable)) return;

      if (e.key === 'Escape') {
        const openModalEl = Array.from(document.querySelectorAll('[id^="modal-"]')).find((m) => !m.classList.contains('hidden'));
        if (openModalEl) {
          closeModal(openModalEl.id);
        } else if (STATE.selectedVerses && STATE.selectedVerses.size > 0) {
          clearVerseSelection();
        }
        return;
      }
      const anyModalOpen = Array.from(document.querySelectorAll('[id^="modal-"]')).some((m) => !m.classList.contains('hidden'));
      if (anyModalOpen) return;

      if (e.key === ' ' && typeof isAudioPlaying !== 'undefined' && isAudioPlaying) {
        e.preventDefault();
        togglePauseAudio();
        return;
      }
      if (currentActiveTab === 'bible') {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          prevChapter();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          nextChapter();
        }
      }
    });
