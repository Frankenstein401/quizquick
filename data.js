// data.js
const QUIZ_DATA = [
  {
    id: 1,
    title: "Bab 1: Sabar dalam Menghadapi Musibah dan Ujian",
    questions: [
      {
        no: 1,
        type: "pg",
        question: "Perhatikan Q.S. al-Baqarah/2: 155 berikut!",
        arabic: "وَلَنَبْلُوَنَّكُمْ بِشَيْءٍ مِّنَ الْخَوْفِ وَالْجُوْعِ وَنَقْصٍ مِّنَ الْاَمْوَالِ وَالْاَنْفُسِ وَالثَّمَرٰتِۗ <u>وَبَشِّرِ الصّٰبِرِيْنَ</u>",
        prompt: "Arti ayat yang bergaris bawah adalah ...",
        options: [
          "dan sungguh akan kami uji manusia",
          "kami uji dengan kelaparan",
          "dengan sedikit harta",
          "dengan sedikit buah-buahan",
          "dan berikan kabar gembira kepada orang-orang yang sabar"
        ],
        answer: [4] // E
      },
      {
        no: 2,
        type: "pg",
        question: "Pak Duki menanam cabe pada musim kemarau dengan harapan dapat untung besar, saat waktu panen tiba ada hama yang menyerang pohon cabe yang ditanam tersebut sehingga harapan pak Duki mendapatkan untung besar menjadi sirna. Dari cerita tersebut pak Duki diuji oleh Allah Swt. sebagaimana yang tercantum pada potongan ayat berikut:",
        optionsArabic: true,
        options: [
          "وَلَنَبْلُوَنَّكُمْ",
          "مِنَ الْخَوْفِ",
          "وَنَقْصٍ مِّنَ الْاَمْوَالِ",
          "وَالْاَنْفُسِ",
          "وَالثَّمَرٰتِ"
        ],
        answer: [2] // C
      },
      {
        no: 3,
        type: "pg",
        question: "Pak Sarno adalah seorang pengusaha Restoran yang sukses mengembangkan usahanya hingga dia dapat mendirikan restoran di berbagai kota. Saat jalan tol dibangun, usahanya mengalami penurunan omset hingga terlilit hutang jutaan rupiah, akan tetapi Pak Sarno tetap rajin menunaikan salat lima waktu, membaca Al-Qur'an sembari berdoa kepada Allah Swt. agar dimudahkan dalam melunasi hutang-hutangnya. Dari cerita tersebut Pak Sarno termasuk orang yang ...",
        options: [
          "Sabar dalam menerima cobaan",
          "Sabar dalam menerima ujian",
          "Sabar dalam menerima takdir",
          "Sabar menerima musibah",
          "Sabar dalam taat kepada Allah Swt."
        ],
        answer: [4] // E
      },
      {
        no: 4,
        type: "pg",
        question: "Pak Fulan dikabari bahwa tetangganya yang dirawat di rumah sakit meninggal dunia, dengan spontan Pak Fulan mengucapkan \"inna lillahi wainna ilaihi roji'un\". Ungkapan tersebut dalam agama Islam disebut dengan bacaan ...",
        options: [
          "Hauqolah",
          "Tarji'",
          "Tasbih",
          "Tahmid",
          "Tahlil"
        ],
        answer: [1] // B
      },
      {
        no: 5,
        type: "pg",
        question: "Perhatikan potongan Q.S. al-Baqarah/2: 155 berikut!",
        arabic: "<u>وَلَنَبْلُوَنَّكُمْ بِشَيْءٍ مِّنَ</u> الْخَوْفِ وَالْجُوْعِ وَنَقْصٍ مِّنَ الْاَمْوَالِ وَالْاَنْفُسِ وَالثَّمَرٰتِۗ",
        prompt: "Pada potongan ayat yang bergaris bawah terdapat bacaan ...",
        options: [
          "Qalqalah sugra, ghunnah, ikhfa' safawi dan idgham bighunnah",
          "Qalqalah sugra, ghunnah, idhar safawi dan idgham bighunnah",
          "Ghunnah, idgham bighunnah, ihfa' dan alif lam qomariyah",
          "Idgham bighunnah, ihfa' alif lam qomariyah, ghunnah dan ihfa' safawi",
          "Qalqalah sugra, ghunnah, idhar safawi dan idgham bilaghunnah"
        ],
        answer: [0] // A
      },
      {
        no: 6,
        type: "pg",
        question: "Pak Rahman selalu membimbing dan mengajak istri dan anak-anaknya mengerjakan salat jamaah di masjid kampung, walaupun dalam keadaan gerimis mereka tetap rajin salat berjamaah. Dari narasi tersebut Pak Rahman termasuk ...",
        options: [
          "Sabar dalam melaksanakan ketaatan kepada Allah Swt.",
          "Rela terhadap qodha'nya Allah Swt.",
          "Sabar dalam menjauhi maksiat",
          "Sabar dalam menerima takdir",
          "Iman kepada takdir Allah Swt."
        ],
        answer: [0] // A
      },
      {
        no: 7,
        type: "pg",
        question: "Perhatikan pasangan lafal dan arti pada tabel berikut!",
        table: {
          headers: ["No", "Lafal", "Arti"],
          arabicCols: [1],
          rows: [
            ["1.", "يَأْتِكُمْ", "Datang kepadamu"],
            ["2.", "قَوْمِ نُوْحٍ وَّعَادٍ وَّثَمُوْدَ", "Kaum Nuh, Ad dan Yahudi"],
            ["3.", "وَالَّذِيْنَ مِنْۢ بَعْدِهِمْ", "Dan orang-orang dari sesudah mereka"],
            ["4.", "لَا يَعْلَمُهُمْ", "mengetahui mereka"],
            ["5.", "جَاۤءَتْهُمْ", "Telah datang kepada mereka"]
          ]
        },
        prompt: "Pasangan yang tidak sesuai dari lafal dan arti potongan ayat di atas adalah ...",
        options: ["1", "2", "3", "4", "5"],
        answer: [3] // D
      },
      {
        no: 8,
        type: "pg",
        question: "Perhatikan potongan Q.S. Ibrahim/14: 9 berikut!",
        arabic: "جَاۤءَتْهُمْ رُسُلُهُمْ بِالْبَيِّنٰتِ <u>فَرَدُّوْٓا اَيْدِيَهُمْ فِيْٓ اَفْوَاهِهِمْ</u>",
        prompt: "Arti yang paling tepat pada potongan ayat yang bergaris bawah adalah ...",
        options: [
          "Rasul-rasul telah datang kepadamu",
          "Bukti-bukti nyata yang dibawa oleh para rasul",
          "Mereka menutupkan tangannya ke mulutnya",
          "Tidak ada yang mengetahui mereka selain Allah",
          "Apalah belum datang kepadamu berita orang-orang terdahulu"
        ],
        answer: [2] // C
      },
      {
        no: 9,
        type: "pg",
        question: "Perhatikan pasangan lafal dan hukum bacaan pada tabel berikut:",
        table: {
          headers: ["No", "Lafal", "Hukum Bacaan"],
          arabicCols: [1],
          rows: [
            ["1.", "يَأْتِكُمْ نَبَاُ", "Idhar safawi"],
            ["2.", "مِنْ قَبْلِكُمْ", "Qalqalah kubra"],
            ["3.", "وَعَادٍ وَّثَمُوْدَ", "Idgham bila ghunnah"],
            ["4.", "مِنْۢ بَعْدِهِمْ", "Ikhfa"],
            ["5.", "اِنَّا", "Idgham bighunnah"]
          ]
        },
        prompt: "Pasangan hukum bacaan tajwid yang benar pada tabel di atas adalah ...",
        options: ["1", "2", "3", "4", "5"],
        answer: [0] // A
      },
      {
        no: 10,
        type: "pg",
        question: "Hubbah adalah seorang anak dari keluarga miskin, bapaknya pedagang buah di pasar yang penghasilannya hanya dapat mencukupi kebutuhan pokok saja. Keluarga Hubbah termasuk kelompok masyarakat yang kekurangan, tetapi ia termasuk orang yang selalu berusaha berdoa dan mengharapkan anugrah Allah Swt. karena dia yakin Allah akan mengabulkan doanya. Perilaku Hubbah adalah contoh orang Sabar dalam menghadapi ujian dan cobaan. Berikut ini adalah keutamaan orang dan balasan orang sabar dalam menghadapi ujian dan cobaan ...",
        options: [
          "selalu berburuk sangka",
          "memperoleh teman yang banyak",
          "selalu mendapatkan yang ia inginkan",
          "memperoleh kasih sayang manusia",
          "memperoleh martabat yang tinggi di surga"
        ],
        answer: [4] // E
      }
    ]
  },
  {
    id: 2,
    title: "Bab 2: Indahnya Kehidupan Bermakna",
    questions: [
      {
        no: 1,
        type: "pg",
        question: "Perhatikan teks narasi berikut.\n\"Di sudut pasar Madinah Al-Munawarah ada seorang pengemis Yahudi buta, yang setiap hari selalu menghina Rasulullah Saw., dan apabila ada orang yang mendekatinya ia selalu berkata, wahai saudaraku jangan dekati Muhammad nanti kalian akan dipengaruhinya. Tidak ada orang yang peduli kepadanya akan tetapi setiap pagi Rasulullah Saw. mendatanginya dengan membawa makanan, dan tanpa berkata sepatah kata pun Rasulullah Saw. menyuapi makanan yang dibawanya kepada pengemis itu\".\nDari teks narasi tersebut yang harus kita teladani dari sikap pribadi Rasulullah Saw. adalah ...",
        options: [
          "Cara menyapa orang buta",
          "Cara menyampaikan dakwah",
          "Akhlak dan pribadi Rasulullah Saw.",
          "Pengemis yang tidak tahu berterimakasih",
          "Kebaikan tidak selalu dibalas dengan kebaikan"
        ],
        answer: [2] // C
      },
      {
        no: 2,
        type: "pg",
        question: "Ardi seorang pelajar SMA yang baru lulus, dia bercita-cita ingin melanjutkan ke perguruan tinggi fakultas teknik Universitas Gajah Mada Yogyakarta. Dengan semangat belajar yang gigih, disertai rajin salat dan beribadah Ardi diterima di fakultas tersebut. Selama di fakultas teknik Ardi tetap selalu salat, baca Al-Qur'an dan bangun malam untuk melakukan salat tahajud. Dari teks narasi tersebut dapat diambil pelajaran bahwa ...",
        options: [
          "Mahasiswa harus taat beribadah",
          "Ardi seorang yang khusuk dalam salatnya",
          "Orang yang bersyukur akan ditambah nikmatnya",
          "Ardi adalah mahasiswa yang rajin membaca Al-Qur'an",
          "Ardi seorang muslim yang bersyukur dengan tetap istiqomah dalam ibadah"
        ],
        answer: [4] // E
      },
      {
        no: 3,
        type: "pg_kompleks",
        question: "Dari pernyataan-pernyataan berikut, yang merupakan definisi iman adalah ...",
        options: [
          "Diyakini dalam hati",
          "Diucapkan dengan lisan",
          "Dilaksanakan tanpa paksaan",
          "Diamalkan dengan anggota tubuh",
          "Dilakukan saat pagi dan petang"
        ],
        answer: [0, 1, 2, 3] // A (1, 2, 3, dan 4)
      },
      {
        no: 4,
        type: "pg",
        question: "Perhatikan firman Allah Swt. berikut:",
        arabic: "<u>وَمَنْ يَبْتَغِ غَيْرَ الْإِسْلَامِ دِينًا فَلَنْ يُقْبَلَ مِنْهُ</u> وَهُوَ فِي الْآخِرَةِ مِنَ الْخَاسِرِينَ",
        prompt: "Arti yang tepat dari ayat yang bergaris bawah adalah ...",
        options: [
          "Orang muslim satu dengan lainnya adalah saudara",
          "Agama yang paling sempurna adalah agama Islam",
          "Sesungguhnya agama yang diridhai hanyalah Islam",
          "Orang yang rugi di akherat adalah meninggalkan salat",
          "Barang siapa yang mengambil agama selain Islam akan ditolak"
        ],
        answer: [4] // E
      },
      {
        no: 5,
        type: "pg",
        question: "Manusia tidak bersifat ma'sum, di suatu waktu memungkinkan berbuat khilaf atau dosa. Berdasarkan ajaran Islam, bila kita berbuat khilaf atau dosa, maka segera ...",
        options: [
          "bertaubat memohon ampun atas dosa yang dilakukan",
          "menangisi dan mengakui atas kelemahan diri sendiri",
          "melakukan konsultasi dengan ustadz atau guru ngaji",
          "membaca Al-Qur'an dan memohon ampun Allah",
          "berupaya menenangkan diri untuk tidak depresi"
        ],
        answer: [0] // A
      },
      {
        no: 6,
        type: "pg",
        question: "Keimanan seseorang memiliki ciri yang sangat khas dan bersifat dinamis. Mayoritas ulama memandang keimanan selalu beriringan dengan amal saleh, sehingga mereka menganggap keimanan akan bertambah dengan bertambahnya amal saleh, demikian juga kondisi hati manusia yang selalu dinamis sehingga kadang iman bertambah dan adakalanya berkurang. Contoh berikut merupakan kondisi bertambahnya keimanan seseorang ...",
        options: [
          "Pak Fulan setelah menuaikan ibadah haji bertambah pelit dan jarang bersedekah",
          "Setelah panen raya, Pak Semongko bersedekah dengan membagikan sebagian hasil panen yang afkiran",
          "Pak Apollo saat bercocok tanam berniat akan bersedekah jika hasil tanamannya untung banyak",
          "Ibu Fulanah setiap kegiatan Dasa Wisma selalu membawa makanan-makanan ringan",
          "Pak Johan setelah panen hasil sawahnya selalu mengeluarkan zakat 2,5 % dan bersedekah kepada para tetangganya"
        ],
        answer: [4] // E
      },
      {
        no: 7,
        type: "pg",
        question: "Perhatikan potongan Q.S. al-Anfal ayat 2 berikut!",
        arabic: "إِنَّمَا الْمُؤْمِنُونَ الَّذِينَ إِذَا ذُكِرَ اللَّهُ وَجِلَتْ قُلُوبُهُمْ <u>وَإِذَا تُلِيَتْ عَلَيْهِمْ آيَاتُهُ زَادَتْهُمْ إِيمَانًا</u> وَعَلَىٰ رَبِّهِمْ يَتَوَكَّلُونَ",
        prompt: "Contoh perilaku yang sesuai dengan kandungan dalam ayat yang bergaris bawah adalah ...",
        options: [
          "Imran selalu khusuk berzikir di masjid sebelum melakukan salat fardu",
          "Setelah melakukan salat dhuhur, Ali bersegera kembali ke tempat pekerjaannya",
          "Ketika mendengar adzan, Amir bersegera mengambil air wudhu dan pergi ke masjid",
          "Husna selalu membawa makanan ke sekolah untuk diberikan kepada teman-temannya",
          "Ketika ayat Al-Qur'an dikumandangkan dari masjid, Fulan tetap asyik bermain game online"
        ],
        answer: [2] // C
      },
      {
        no: 8,
        type: "pg",
        question: "Rudi dan Nanang berboncengan ketika pulang sekolah, di pertigaan tiba-tiba melihat teman dari sekolah lain terjatuh dari sepeda dan sontak Rudi dan Nanang berhenti untuk menolong. Sikap Rudi dan Nanang semacam ini termasuk ...",
        options: [
          "Ihsan kepada makhluk Allah",
          "Ihsan kepada sesama manusia",
          "Supaya dikatakan suka menolong",
          "Panggilan nurani sebagai manusia",
          "Merasa terpanggil untuk menolong"
        ],
        answer: [1] // B
      },
      {
        no: 9,
        type: "pg",
        question: "Rasulullah Saw. telah mengajarkan dua kalimat yang mencerminkan keimanan seorang muslim, yaitu:",
        arabic: "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللهِ",
        prompt: "Kalimat tersebut dalam Islam disebut juga dengan ...",
        options: [
          "Kalimatul Islam",
          "Kalimat thayyibah",
          "Dua kalimat yang mulia",
          "Kalimat utama dalam Islam",
          "Syahadat tauhid dan syahadat rasul"
        ],
        answer: [4] // E
      },
      {
        no: 10,
        type: "pg",
        question: "Perhatikan potongan hadis berikut ...",
        arabic: "أَنْ تَعْبُدَ اللهَ كَأَنَّكَ تَرَاهُ فَإِنْ لَمْ تَكُنْ تَرَاهُ فَإِنَّهُ يَرَاكَ ...",
        prompt: "Potongan hadis tersebut merupakan pengertian dari ...",
        options: [
          "Iman",
          "Islam",
          "Ihsan",
          "Mukmin",
          "Muslim"
        ],
        answer: [2] // C
      }
    ]
  },
  {
    id: 3,
    title: "Bab 3: Munafik dan Keras Hati Tak Akan Pernah Maju",
    questions: [
      {
        no: 1,
        type: "pg",
        question: "Pada jaman penjajahan Belanda, Snouck Hurgronje (1857-1936) adalah nama yang tak asing bagi banyak orang Indonesia yang mengenal sejarah peperangan melawan Belanda. Ia berpura-pura masuk Islam dengan niat jahat menghancurkan Islam di Aceh. Dalam narasi sejarah Indonesia, ia banyak dikonstruksikan sebagai aktor jahat di balik takluknya Aceh oleh pemerintah kolonial dalam perang yang berlangsung dari 1878 hingga 1908. Ia juga dianggap sebagai pembelah sekaligus pelemah Islam Indonesia. Dari cerita tersebut menggambarkan bahwa Snouck Hurgronje adalah seorang yang ...",
        options: [
          "Berfikiran jahat",
          "Berprofesi mata-mata",
          "Berbuat kemungkaran",
          "Muslim yang lemah",
          "Munafik sejati"
        ],
        answer: [4] // E
      },
      {
        no: 2,
        type: "pg",
        question: "Pada saat bertemu Rasulullah Saw. dan kaum muslimin ia berbohong dengan cara menceriterakan kejelekan orang-orang kafir. Pada saat bertemu orang kafir ia mengaku bagian dari orang kafir dan menjelek-jelekan kaum muslimin dan Rasulullah Saw. Pada saat bertemu kaum muslimin dan Rasulullah Saw., ia mengaku bagian dari kaum muslimin dan siap melawan kaum kafir quraisy. Tokoh munafik ini bernama ...",
        options: [
          "Abdullah bin Umar",
          "Abdullah bin Jahsyi",
          "Abdullah bin Ubay",
          "Abu Jahal",
          "Abu Lahab"
        ],
        answer: [2] // C
      },
      {
        no: 3,
        type: "pg",
        question: "Perhatikan Hadis berikut!",
        arabic: "آيَةُ الْمُنَافِقِ ثَلَاثٌ إِذَا حَدَّثَ كَذَبَ <u>وَإِذَا وَعَدَ أَخْلَفَ</u> وَإِذَا اؤْتُمِنَ خَانَ (متفق عليه)",
        prompt: "Teks hadis tersebut menceritakan tentang ciri-ciri orang munafik, adapun arti teks yang bergaris bawah mengandung maksud ...",
        options: [
          "Orang munafik apabila berkata selalu bohong",
          "Orang kafir selalu memusuhi orang mukmin",
          "Orang zindik suka dengan perbuatan dosa",
          "Orang jahat selalu berpura-pura baik",
          "Orang munafik apabila berjanji suka mengingkari"
        ],
        answer: [4] // E
      },
      {
        no: 4,
        type: "pg",
        question: "Karakter sifat orang munafik selalu merasa tidak tenang jika ia ketahuan sifat dusta dan khianatnya akan menjadi sakit batin yang pada akhirnya membawa kesengsaraan di dunia dan akhirat. Penggalan ayat Al-Qur'an yang sesuai dengan narasi tersebut adalah ...",
        optionsArabic: true,
        options: [
          "فِي قُلُوبِهِمْ مَرَضٌ",
          "وَلَهُمْ عَذَابٌ أَلِيمٌ",
          "بِمَا كَانُوا يَكْذِبُونَ",
          "بِمَا كَانُوا يُكَذِّبُونَ",
          "فَيَكْذِبُ"
        ],
        answer: [0] // A
      },
      {
        no: 5,
        type: "pg_kompleks",
        question: "Dari pernyataan-pernyataan berikut, yang merupakan karakteristik munafiqin adalah ...",
        options: [
          "Bersumpah palsu",
          "Menghalangi jalan Allah",
          "Menghardik anak yatim",
          "Tampilan lahir dan batin berbeda",
          "Manis perkataan tapi buruk hati"
        ],
        answer: [0, 1, 3, 4] // B (1, 2, 4, dan 5)
      },
      {
        no: 6,
        type: "pg",
        question: "Pada era digital seperti sekarang ini dan segala sesuatu yang serba canggih terkadang memberikan suatu perubahan yang tidak pasti, baik dari segi moral, nilai kehidupan dan spiritual. Semakin cepat perubahan itu, semakin maju pula masyarakat serta tuntunan hidup yang harus dipenuhi oleh manusia. Oleh karena itu, orang sering tidak mampu untuk mengatasi permasalahan yang dihadapi sehingga menimbulkan rasa stres yang memicu munculnya rasa gelisah dan krisis rohani dan permasalahan spiritual sehingga menimbulkan kerasnya hati manusia. Keras hati dalam bahasa agama sering disebut dengan ...",
        options: [
          "Qalbun salim",
          "Qaswah al-Qalb",
          "Qalbun mayyitun",
          "Nifaq",
          "Kufur"
        ],
        answer: [1] // B
      },
      {
        no: 7,
        type: "pg",
        question: "Pak Fulan sudah dua tahun menderita sakit gula sehingga sangat hati-hati ketika makan dan minum. Pak Fulan menerima musibah ini dengan hati yang ikhlas, sabar dan selalu berdo'a kepada Allah Swt. agar penyakitnya segera diangkat dan bisa sehat kembali. Dari cerita tersebut Pak Fulan termasuk orang yang memiliki ...",
        options: [
          "Qalbun Salim",
          "Mayyit al-qalb",
          "Maridh al-qalb",
          "Qaswat al-qalb",
          "Qalbun mayyitun"
        ],
        answer: [0] // A
      },
      {
        no: 8,
        type: "pg",
        question: "Tanda-tanda berikut merupakan orang-orang yang mulai mengeras hatinya ...",
        options: [
          "Rajin dalam mengerjakan kebaikan dan ketaatan",
          "Tersentuh hatinya dengan ayat-ayat Al-Qur'an yang dibacakan",
          "Selalu merasa takut akan janji dan ancaman Allah Swt.",
          "Bertambahnya kecintaan terhadap dunia dan melupakan akhirat",
          "Merasa tenang hatinya dan tidak merasa gundah"
        ],
        answer: [3] // D
      },
      {
        no: 9,
        type: "pg",
        question: "Pernyataan berikut merupakan obat yang dapat melunakkan hati yang sedang susah ...",
        options: [
          "Menghadiri majlis ta'lim dan majlis nasihat",
          "Mendatangi kafe dan hiburan malam",
          "Berjemur hingga larut malam",
          "Banyak membaca novel",
          "Belanja di supermarket"
        ],
        answer: [0] // A
      },
      {
        no: 10,
        type: "pg_kompleks",
        question: "Dari pernyataan-pernyataan berikut, yang merupakan ciri-ciri keras kepala adalah ...",
        options: [
          "Orang memiliki ide atau rencana yang harus diwujudkan, sekalipun ide atau rencana tersebut salah.",
          "Bersikeras melakukan suatu hal, meskipun orang lain tidak ingin melakukannya.",
          "Ketika orang lain mengutarakan ide atau rencana yang berbeda akan menuduh bahwa ide tersebut buruk dan tidak akan berhasil.",
          "Merasa kesal, marah, dan frustrasi ketika orang lain membujuk untuk melakukan hal yang bertentangan dengan keinginan kita.",
          "Melaksanakan ide dan gagasan yang sudah disepakati untuk dilaksanakan bersama."
        ],
        answer: [0, 1, 2, 3] // A (1, 2, 3, dan 4)
      }
    ]
  },
  {
    id: 4,
    title: "Bab 4: Kewarisan dan Kearifan dalam Islam",
    questions: [
      {
        no: 1,
        type: "pg",
        question: "Ahli waris yang mendapatkan bagian seperdua (1/2) dari harta pusaka adalah ...",
        options: [
          "Anak laki-laki tunggal",
          "Anak perempuan tunggal",
          "Cucu perempuan tunggal dari anak laki-laki",
          "Saudara perempuan tunggal yang sekandung",
          "Suami jika istrinya tidak mempunyai anak atau cucu dari anak laki-laki"
        ],
        answer: [0] // A
      },
      {
        no: 2,
        type: "pg",
        question: "Apabila kelompok ahli waris laki-laki semuanya ada, maka yang berhak mendapat bagian harta pusaka adalah ...",
        options: [
          "anak laki-laki, suami dan ayah",
          "suami, kakek, dan anak laki-laki",
          "suami, anak laki-laki dan anak perempuan",
          "anak laki-laki, anak perempuan, istri dan ayah",
          "suami, anak laki-laki, anak perempuan dan cucu"
        ],
        answer: [0] // A
      },
      {
        no: 3,
        type: "pg",
        question: "Jika berwasiat melebihi dari sepertiga harta pusaka, maka yang wajib dilaksanakan hanya ...",
        options: [
          "Sepertiga dari harta pusaka",
          "Setengahnya dari harta pusaka",
          "Seperempatnya dari harta pusaka",
          "Seperlimanya dari harta pusaka",
          "Seperenamnya dari harta pusaka"
        ],
        answer: [0] // A
      },
      {
        no: 4,
        type: "pg",
        question: "Jika kelompok ahli waris laki-laki dan perempuan semuanya masih ada, maka ahli waris yang berhak mendapat bagian dari harta pusaka adalah ...",
        options: [
          "Suami atau istri, ibu, nenek, anak laki-laki, dan anak perempuan",
          "Suami atau istri, ibu, ayah, anak laki-laki, anak perempuan dan cucu laki-laki",
          "Suami atau istri, ibu, ayah, anak laki-laki, anak perempuan dan cucu perempuan",
          "Suami, ibu, ayah, anak laki-laki, dan anak perempuan",
          "Suami atau istri, ibu, ayah, anak laki-laki, dan anak perempuan"
        ],
        answer: [4] // E
      },
      {
        no: 5,
        type: "pg",
        question: "Apabila istri meninggal dunia dan mempunyai anak atau cucu dari anak laki-laki, suami mendapat bagian dari harta pusaka istrinya sebanyak ...",
        options: [
          "Seperdua",
          "Sepertiga",
          "Seperempat",
          "Seperlima",
          "Seperdelapan"
        ],
        answer: [2] // C
      },
      {
        no: 6,
        type: "pg",
        question: "Ahli waris yang dapat mewarisi seluruh harta pusaka setelah harta pusaka dibagikan kepada semua ahli waris sesuai dengan ketentuan syara' disebut ...",
        options: [
          "Asbabul nuzul",
          "Ashabus sunan",
          "Ashabul kahfi",
          "asabah",
          "ashabul buruj"
        ],
        answer: [3] // D
      },
      {
        no: 7,
        type: "pg",
        question: "Ilmu yang membahas tentang tata cara membagi harta pusaka adalah ...",
        options: [
          "Ilmu faraid",
          "Ilmu kalam",
          "Ilmu mustalah",
          "Ilmu tasawuf",
          "Ilmu ushul fiqih"
        ],
        answer: [0] // A
      },
      {
        no: 8,
        type: "pg",
        question: "Apabila tidak ada anak laki-laki, maka ahli waris yang lebih berhak menjadi asabah adalah ...",
        options: [
          "Ayah",
          "Kakek dari ayah",
          "Cucu laki-laki dari anak laki-laki",
          "Saudara laki-laki sekandung",
          "Paman dari ayah"
        ],
        answer: [2] // C
      },
      {
        no: 9,
        type: "pg",
        question: "Ahli waris berikut ini yang mendapat bagian seperdelapan dari harta pusaka adalah ...",
        options: [
          "Istri jika suaminya mempunyai anak atau cucu dari anak laki-laki",
          "Suami jika istrinya mempunyai anak atau cucu dari anak laki-laki",
          "Istri jika suaminya tidak mempunyai anak atau cucu dari anak laki-laki",
          "Suami jika istrinya tidak mempunyai anak atau cucu dari anak laki-laki",
          "Cucu perempuan dari anak laki-laki atau dari anak perempuan"
        ],
        answer: [1] // B
      },
      {
        no: 10,
        type: "pg",
        question: "Hal-hal yang menyebabkan seseorang tidak mendapat bagian dari harta pusaka adalah ...",
        options: [
          "Pernikahan",
          "Hubungan darah",
          "Hubungan agama",
          "Murtad",
          "Memerdekakan"
        ],
        answer: [3] // D
      }
    ]
  },
  {
    id: 5,
    title: "Bab 5: Perkembangan Peradaban Islam di Dunia",
    questions: [
      {
        no: 1,
        type: "pg",
        question: "Dalam sejarah perkembangan Islam periode klasik fase pertama (650-1250 M), daerah Islam di Timur meluas melalui Persia sampai ke ...",
        options: [
          "Damsyik",
          "Spanyol",
          "Bagdad",
          "India",
          "Afganistan"
        ],
        answer: [3] // D
      },
      {
        no: 2,
        type: "pg",
        question: "Budaya keilmuan di Republik Islam Pakistan telah melahirkan sejumlah ilmuwan Muslim, berikut ini yang bukan ilmuwan muslim dari Pakistan adalah ...",
        options: [
          "Imam Malik",
          "Muhammad Iqbal",
          "Abu A'la al Maududi",
          "M. M. Syarif",
          "Dr. Abdus Salam"
        ],
        answer: [0] // A
      },
      {
        no: 3,
        type: "pg",
        question: "Pakistan merupakan salah satu negara yang mempunyai peran sangat penting. Penyebabnya antara lain karena berjasa dalam mengembangkan ilmu pengetahuan dan filsafat, serta berhasil melahirkan sejumlah lembaga pengkajian Islam dan intelektual Muslim bertaraf internasional. Berikut ini tokoh intelektual dari Pakistan di bidang fisika adalah ...",
        options: [
          "Muhammad Iqbal",
          "Fazlur Rahman",
          "Abu A'la al Maududi",
          "Dr. Abdus Salam",
          "M. M. Syarif"
        ],
        answer: [3] // D
      },
      {
        no: 4,
        type: "pg",
        question: "Pendiri Pakistan Philosophical Congress, juga editor History of Muslim Philosophy, salah satu buku terbaik untuk sejarah filsafat saat ini adalah ...",
        options: [
          "Muhammad Iqbal",
          "Fazlur Rahman",
          "Abu A'la al Maududi",
          "Dr. Abdus Salam",
          "M. M. Syarif"
        ],
        answer: [4] // E
      },
      {
        no: 5,
        type: "pg",
        question: "Masa ekspansi kekhalifahan Turki Usmani sekitar abad ke-14 dan ke-15 ke wilayah Balkan dan Eropa Tengah. Akibat ekspansi itu sampai sekarang terdapat kaum Muslim keturunan Turki di Yugoslavia, Rumania, Yunani, Bosnia Herzegovina, dan di Albania. Di antara negara tersebut yang mayoritas muslim adalah ...",
        options: [
          "Yugoslavia",
          "Rumania",
          "Albania",
          "Yunani",
          "Bosnia"
        ],
        answer: [2] // C
      },
      {
        no: 6,
        type: "pg",
        question: "Penduduk muslim yang bermukim di Spanyol dewasa ini terdiri dari keturunan umat Islam yang terusir pada peristiwa Reconquista (1492 M), kaum imigran pencari kerja yang bertempat tinggal di Spanyol hanya sementara, dan kaum imigran yang menetap di Spanyol. Berikut ini yang bukan negara imigran di Spanyol adalah ...",
        options: [
          "Maroko",
          "Timur Tengah",
          "Arab Saudi",
          "Asia Selatan",
          "Asia Tenggara"
        ],
        answer: [4] // E
      },
      {
        no: 7,
        type: "pg",
        question: "Kaum imigran Muslim memasuki benua Eropa setelah perang dunia ke-2, terutama ke negara-negara industri. Berikut ini negara yang bukan termasuk negara yang dituju yaitu ...",
        options: [
          "Jerman",
          "Belanda",
          "Inggris",
          "Perancis",
          "Turki"
        ],
        answer: [4] // E
      },
      {
        no: 8,
        type: "pg",
        question: "Islam masuk ke India pada abad ke-7, kemudian agama Islam dapat berkembang dengan pesatnya di sana. Bukti berkembangnya Islam di India adalah dengan berdirinya kerajaan-kerajaan Islam serta peninggalannya. Berikut yang tidak termasuk kerajaan Islam di India adalah ...",
        options: [
          "Kerajaan Sabaktakin",
          "Kerajaan Ghazi",
          "Kerajaan Mamalik",
          "Kerajaan Taglak",
          "Kerajaan Goa Talo"
        ],
        answer: [4] // E
      },
      {
        no: 9,
        type: "pg",
        question: "Hal terpenting bagi kita setelah mempelajari semua fakta sejarah peradaban umat Islam di masa lalu, menganalisis faktor pendukung kemajuan dan kemunduran, adalah mengambil ibrah (pelajaran) agar kita dapat mengulang kembali masa kejayaan tersebut dan mengantisipasi faktor yang menyebabkan kemunduran. Berikut ini yang bukan merupakan faktor kemunduran Islam adalah ...",
        options: [
          "Akibat jauhnya umat Islam dengan Kitabullah dan As-Sunah",
          "Taklid (ikut-ikutan) tanpa dasar",
          "Terjadi perpecahan di kalangan umat Islam",
          "Adanya pertempuran antara yang hak dan yang batil",
          "Menghidupkan kembali ajaran yang sesuai dengan Al-Quran dan Sunnah"
        ],
        answer: [4] // E
      },
      {
        no: 10,
        type: "pg",
        question: "Panglima Islam yang diutus Khalifah Umar bin Khattab untuk membebaskan Mesir dari cengkeraman Bizantium (Romawi Timur) adalah ...",
        options: [
          "Khalid bin Walid",
          "Amru bin Ash",
          "Hamzah",
          "Abbas",
          "Ibnu Umar"
        ],
        answer: [1] // B
      }
    ]
  }
];