/* ===== CONTENT: everything you may want to edit lives in this file ===== */
const CFG = {
  cover: "a little diary of us",
  name: "Mahrukh",
  nick: "Moonshine",
  from: "Nadab",
  // Date of the very first message. NOT verified yet: until you set metExact to true,
  // the site only says "2022" and counts years. Open WhatsApp > search (calendar icon) to find the real date.
  met: [2022, 5, 23], // [year, month 0-based, day]
  metExact: false,
  firstText: "hello, this is Nadab here",
  bday: [0, 9], // 9 January
  bdayLabel: "9 January 2027",
  // Your WhatsApp number with country code and no + (e.g. "923001234567"). If set, after her wish a
  // "send it to Nadab" button appears. Leave "" to hide it.
  wa: "",
  // Set to true after you record your own voice (studio.html) and put the files in assets/voice/. false = no file lookups, computer voice only.
  // Mahrukh's finale look: "lavender", "blush", or "blue" (her original outfit)
  birthdayOutfit: "lavender",
  recordedVoice: true,
  // Set to true after you add assets/voice/birthday-wish.mp3 (a free voice note). A "Voice note" tab then appears in the letter scene.
  voiceNote: false,
  // Optional photo inside the surprise box, e.g. "assets/images/more/surprise.jpg". Leave "" for none.
  surprisePhoto: "",
  // PROVISIONAL: photo-01.jpg is used as the provisional hero portrait until Nadab confirms.
  // PRIVACY LOCK: Before any public sharing, set q (a personal question only Mahrukh can answer)
  // and a (array of accepted lowercase answers), e.g. { q: "Where did we make the memory jar?", a: ["model town park", "model town"] }.
  // Leave q: "" only for local private preview.
  lock: { q: "", a: [] },
};

/* The 10 scenes of the diary (V8). Order = order of the chapters. Rename titles here if you like. */
const SCENES = [
  { id: "welcome", n: "Happy Birthday", emoji: "", color: "#c6a15b" },
  { id: "wish", n: "Meet the hosts", emoji: "", color: "#c6a15b" },
  { id: "timeline", n: "The Beginning", emoji: "", color: "#c6a15b" },
  { id: "moments", n: "Little Moments", emoji: "", color: "#c6a15b" },
  { id: "convo", n: "The Conversations", emoji: "", color: "#c6a15b" },
  { id: "museum", n: "Days Worth Keeping", emoji: "", color: "#c6a15b" },
  { id: "gems", n: "Seven Little Things", emoji: "", color: "#c6a15b" },
  { id: "box", n: "The secret room", emoji: "", color: "#c6a15b" },
  { id: "cinema", n: "Memories on Screen", emoji: "", color: "#c6a15b" },
  { id: "cake", n: "Make a wish", emoji: "", color: "#c6a15b" },
  { id: "letter", n: "The final wish", emoji: "", color: "#c6a15b" },
];

/* Timeline: oldest first. Each id points to data below (TIMELINE y0..y3, CHATS, MOMENTS) or to a special card.
   Only dates that are verified are shown; undated chats live in "Little moments", not here. */
const TL = [
  { id: "hello",   when: "The beginning" },
  { id: "t0",      when: "The beginning" },
  { id: "t1",      when: "2023" },
  { id: "chat-01", when: "14 May 2023" },
  { id: "chat-08", when: "14 July 2023" },
  { id: "t2",      when: "2024" },
  { id: "t3",      when: "2025" },
  { id: "chat-05", when: "5 May 2025" },
  { id: "jar",     when: "8 May 2025" },
  { id: "newyear", when: "1 January 2026" },
  { id: "umt",     when: "30 July 2026" },
  { id: "fun",     when: "October" },
  { id: "chat-07", when: "9 October 2026" },
];

// Chat screenshots. date = what the screenshot itself shows (blank = no date visible in the image).
const CHATS = [
  { id: "01", date: "14 May 2023", cap: "“One and only piece.”<br>“No doubt, master piece.”" },
  { id: "08", date: "14 July 2023", cap: "“Khuda kare aapki khwahish zaroor poori ho.”<br>“Ameen.” ❤️" },
  { id: "02", date: "", cap: "“Wow, your simplicity.” And every picture of you reminded me of Chutki." },
  { id: "03", date: "", cap: "“Sari duniya ka bojh hum uthate hain.” 😂" },
  { id: "04", date: "", cap: "Best larka in female version award goes to Muhammad Mahrukh 🏆" },
  { id: "05", date: "5 May 2025", cap: "“Dil pe na lena, mazaak tha.” 😂" },
  { id: "07", date: "9 October 2026", cap: "“4 baje ice cream le aana.” 🍦" },
].map((c) => ({ ...c, src: "assets/images/chats/chat-" + c.id + ".jpg" }));

// Photo album (assets/images/photos). photo-01 is the portrait on the birthday page.
const PHOTOS = [
  ["photo-01.jpg", "Moonshine 🌙"],
  ["photo-02.jpg", "Mid-summer you"],
  ["photo-03.jpg", "Cake, candles and your smile"],
  ["photo-04.jpg", "A meal together"],
  ["photo-05.jpg", "OPA Fiesta day"],
  ["photo-06.jpg", "Roses and desserts"],
  ["photo-07.jpg", "Lunch plans that never end"],
  ["photo-08.jpg", "Our table, our nonsense"],
  ["photo-09.jpg", "KFC and good company"],
  ["photo-10.jpg", "A little collage of us"],
].map(([f, c]) => ({ src: "assets/images/photos/" + f, cap: c }));

// Birthday timeline pages: [year, title, text, photo]
const TIMELINE = [
  ["The beginning", "UMT", "We met as strangers. Small talks, big start.", "2022-umt.jpg"],
  ["2023", "First birthday together", "The first time I celebrated your day. One of my happiest memories.", "2023-first-birthday.jpg"],
  ["2024", "Second celebration", "Laughter, food, and a friendship that felt solid.", "2024-second-birthday.jpg"],
  ["2025", "Cake & candles", "Another year, another cake. And hope that the door of friendship stays open.", "2025-cake.jpg"],
  ["2026", "Emporium celebration", "Flowers, coffee, gajras, and laughter at Emporium. Thora mushkil tha manage karna, par best hua sab kuch.", "2026-emporium.jpg"],
].map(([y, t, x, f]) => ({ y, t, x, src: "assets/images/timeline/" + f }));

// Fun Land page
const FUNLAND = [
  ["funland-01.jpg", "VR and way too much fun"],
  ["funland-02.jpg", "Moonshine, October 🌙"],
  ["funland-03.jpg", "A quiet moment between rides"],
].map(([f, c]) => ({ src: "assets/images/funland/" + f, cap: c }));

/* MOMENTS: extra diary pages. To add one: copy a block, give it a new id; the timeline and the memory jar can then point to it.
   media = photos you drop into assets/images/moments/ and list here (one line each). Listed files that are missing are
   skipped automatically, so a page never shows a broken picture. */
const MOMENTS = [
  {
    id: "jar", stamp: "Memory jar", date: "8 May 2025", where: "Model Town Park", title: "The memory jar",
    text: ["Model Town ke park mein humne ek memory jar banaya.", "Kuch lamhe aise hote hain jinhe sambhaal kar rakhna padta hai."],
    doodle: "🫙",
    media: [], // e.g. { src: "assets/images/moments/memory-jar.jpg", cap: "Our memory jar" }
  },
  {
    id: "day", stamp: "Same day", date: "8 May 2025", where: "Model Town Park", title: "Baaqi din ka hisaab",
    list: [
      ["✔", "Memory jar banaya 🫙"],
      ["✔", "Park mein washroom dhoondna: bohot mushkil mission 😅"],
      ["✔", "Mil gaya… pata chala ye to men’s washroom tha! 😂"],
      ["✔", "Phir saath museum bhi ghoome 🏛️"],
    ],
    doodle: "🏛️",
    media: [], // e.g. { src: "assets/images/moments/museum.jpg", cap: "Museum, side by side" }
  },
  {
    id: "umt", stamp: "Last day at UMT", date: "30 July 2026", where: "", title: "Aakhri din, aakhri lunch",
    text: ["UMT mein mera aakhri din tha.", "Hum bahar lunch ke liye gaye.", "Office ka saath chhoota, dosti ka nahi."],
    doodle: "🍽️",
    media: [], // e.g. { src: "assets/images/moments/last-day.jpg", cap: "One last lunch" }
  },
];

// More photos/videos you have: add them here and they appear in the film montage (missing files are skipped).
const MORE = [
  { src: "assets/images/more/outing-02.jpg", cap: "Museum day", sub: "6 May 2026" },
  { src: "assets/images/more/outing-03.jpg", cap: "The mall", sub: "6 May 2026" },
  { src: "assets/images/more/outing-04.jpg", cap: "Boats, cold drinks and little notes on the grass", sub: "6 May 2026" },
  { src: "assets/images/more/outing-06.jpg", cap: "Selfie in the mall", sub: "6 May 2026", tall: true },
  { src: "assets/images/more/outing-07.jpg", cap: "Us, in the museum glass", sub: "6 May 2026", tall: true },
  { src: "assets/images/more/outing-05.jpg", cap: "More of the day", sub: "6 May 2026" },
  { src: "assets/images/more/outing-01.jpg", cap: "The whole outing", sub: "6 May 2026" },
];

const MUSIC = "assets/music/background.mp3";

// Gems: [name, colour1, colour2, title, message]
const GEMS = [
  ["Ruby", "#ff5d73", "#8c1030", "Kindness", "Tumhari kindness shor nahi machati. Bas chupke se sahi waqt par aa jaati hai."],
  ["Emerald", "#4fe0a0", "#0a6a48", "Honesty", "You say things as they are. That is rare, and precious."],
  ["Sapphire", "#6fa8ff", "#1c3a9a", "Strength", "Quiet, stubborn, fierce. You keep going, and I am proud of you."],
  ["Pearl", "#ffffff", "#cfc3d6", "Simplicity", "Wo simplicity jo kisi ko bhi sukoon de. No pretending, just you."],
  ["Amethyst", "#c79bff", "#5a2a9a", "Laughter", "The way you react to my silly jokes is the best audience a joker could ask for."],
  ["Topaz", "#ffd27a", "#c2791c", "Company", "Lunches, cakes, cafes, jokes. Ordinary days feel better with you in them."],
  ["Diamond", "#ffffff", "#9fd8ff", "You", "Not everyone gets a friend like you. I know I did. 💛"],
];

// The letter, one paragraph per item
const LETTER = [
  "Dear Mahrukh,",
  "UMT mein hum ajnabi the. Ek simple sa “hello” bheja tha. Mujhe nahi pata tha ke wo hello itni yaadon mein badal jayega.",
  "Office ke din, lunch ke plans, “makhhan” wali baatein, aur wo cake jo hamesha pending raha. In sab chhoti cheezon mein tum mere liye special rahi ho.",
  "30 July 2026 ko UMT mein mera aakhri din tha. Office ka saath chhoota, dosti ka nahi. Aaj bhi “4 baje ice cream le aana” jaisi ek line se din achha ho jata hai.",
  "Tum bohot kam logon jaisi ho. Simple, honest, aur apni hi tarah ki.",
  "1 January 2026 ko maine likha tha ke kuch rishte alfaaz ke mohtaj nahi hote. Wo baat aaj bhi utni hi sachchi hai.",
  "Shukriya, Mahrukh, ek dost banne ke liye.",
  "Meri dua hai ke ye saal tumhein sukoon, success aur wo sab de jo tum dil se chahti ho.",
  "Happy Birthday, Mahrukh. 💛",
  "— Nadab",
];

const EGG = "P.S. Cake abhi bhi pending hai. Hisaab zaroor barabar hoga. 🎂";

// The message sent on 1 Jan 2026 (from the chat screenshot), shown as its own page
const NEWYEAR = {
  date: "January 1, 2026",
  title: "Dear Mahrukh 💛",
  sub: "Happy New Year ✨",
  lines: [
    "Life may pull us in different directions,",
    "yet never far enough to forget what we’ve shared.",
    "I pray this year fills your days with quiet peace,",
    "your heart with warmth, and your soul with gentle joy.",
    "May it honor the parts of you the world barely notices,",
    "and remind you of the strength, light, and beauty you carry within.",
    "Some connections don’t need words,",
    "because they live in the heart —",
    "quietly, fiercely, and always. 🔥",
  ],
};

/* ===== Narrator: the avatar speaks these lines (one array per key) =====
   Optional recorded voice: assets/voice/<pageId>-<n>.mp3 replaces the computer voice for that line. */
const NARR = {
  "p-hello": ["Har kahani ka ek pehla lafz hota hai.", "Hamari kahani ka pehla lafz tha: hello."],
  "p-hello-after": ["Us ek hello se, saal guzarte gaye… aur kahani chalti rahi."],
  "p-t0": ["UMT se is kahani ki shuruat hui thi. Pehle hum bilkul ajnabi the,", "phir ek chhoti si baat hui, aur dheere dheere sab kitna khaas hota chala gaya."],
  "p-t1": ["2023 mein hamne tumhara pehla birthday saath manaya tha.", "Wo din aaj bhi yaad kar ke chehre par muskaan aa jaati hai."],
  "p-chat-01": ["14 May 2023. Raat ke 12 baje. Maine kaha: tum legend ho. Tumne kaha: aur tum ultra pro legend.", "Maine kaha: one and only piece. Tum boli: any doubt? Maine likh diya: no doubt, master piece."],
  "p-chat-08": ["14 July 2023. Tumhare status par dua thi: Khuda kare aapki khwahish zaroor poori ho.", "Tumne likha: Ameen — aur phir usi chat mein hum dono phir se hans pade."],
  "p-t2": ["2024 ka doosra celebration. Wahi hansi, wahi khana, aur ek aisi dosti jo waqt ke saath aur mazboot hoti gayi."],
  "p-chat-02": ["Ek raat maine tumhare status par simplicity aur glasses ki taareef ki thi.", "Aur tumhare baalon ka style dekh kar mujhe Chhota Bheem ki Chutki yaad aa gayi thi."],
  "p-chat-03": ["Kabhi kabhi hum aise baat karte the jaise sari duniya ka bojh humne utha rakha ho.", "Aur phir hum dono hans padte."],
  "p-chat-04": ["Aur ye award. Best larka in female version.", "Winner: Muhammad Mahrukh. Taaliyan, please."],
  "p-t3": ["2025 mein ek aur birthday, ek aur cake, aur mombattiyon ki wo halki si roshni.", "Us din bhi dil se bas ek hi dua nikli thi, ye dosti hamesha yoon hi salamat rahe."],
  "p-t4": ["2026 wala birthday, Emporium mein. Phool, coffee, wo laal gajray, aur wo poora din.", "Sach kahoon to us din sab kuch manage karna thora mushkil tha, par aakhir mein sab itna pyaara hua ke dil khush ho gaya."],
  "p-chat-05": ["5 May 2025. Tumne wo cute sa yo-yo sticker bheja aur likh diya, dil pe na lena, mazaak tha.", "Maine kaha, arey lag gaya dil pe ye to, aur tumhara jawab tha, ho, lao main dil dho doon. Aisi hi halki phulki hansi se hamari dosti itni khaas bani."],
  "p-m-jar": ["8 May 2025. Model Town ka park.", "Wahan humne ek memory jar banaya, taake kuch lamhe hamesha mehfooz rahein."],
  "p-m-day": ["Usi din ek mission aur tha: park mein washroom dhoondna.", "Bohot mushkil se mila… aur baad mein pata chala ke wo to men’s washroom tha.", "Phir hum saath museum bhi ghoome. Wo poora din ek film jaisa tha."],
  "p-newyear": ["1 January 2026. Naye saal ki pehli raat, maine tumhe ye likha tha.", "Aaj dobara sunata hoon, kyunki ye dil se likha tha."],
  "p-m-umt": ["30 July 2026. UMT mein mera aakhri din.", "Hum bahar lunch ke liye gaye. Office ka saath chhoota, dosti ka nahi."],
  "p-fun": ["October mein Emporium Fun Land. Virtual reality, bumper cars, aur beinteha hansi.", "Kuch din sach mein sirf hansne ke liye hote hain."],
  "p-chat-07": ["9 October 2026. Maine kaha, molten lava la raha hoon, abhi. Aur tumhara fauran order aa gaya, tum 4 baje ice cream le aana, main bahar aa jaungi.", "Aur uske baad wo pyaara sa lalach wala sticker. Bas aisi hi chhoti baatein din khaas bana deti thin."],
  "p-film": ["Main Nadab hoon, is kingdom ka host.", "Ab main aap sab ke saamne Mahrukh ki documentary pesh karta hoon, aaiye jaante hain Mahrukh kitni khaas hain."],
  "p-a0": ["Is photo mein birthday paighaam ke saath tumhari tasveer hai.", "Yeh is diary ke liye ek yaadgaar tasveer hai."],
  "p-a1": ["Yeh khanay aur hamari table ki ek tasveer hai.", "Saath guzre hue lamhon mein se ek aur yaad."],
  "p-a2": ["Hamari table, hamari baatein. KFC aur achi company.", "Aur ye ek chhota sa collage, saath guzre hue lamhon ka."],
  "p-montage": ["Ab bas dekhte hain. Kuch kehna nahi.", "Sab lamhe, ek film ki tarah."],
  "p-gems": ["Ab saat chhote jewels. Har gem mein ek baat chhupi hai.", "Ek ek karke tap karo."],
  "p-letter": ["Ab ek letter. Jo dil mein tha, wahi likha hai.", "Aaram se sunna."],
  "p-voice": ["Ek aakhri cheez. Ek awaaz, sirf tumhare liye.", "Play dabao."],
  "p-quiz": ["Ab ek chhota sa quiz. Dekhte hain, tumhein hamari kahani kitni yaad hai.", "Galat jawab par bhi koi sazaa nahi. Bas hansi milegi."],
  "quiz-high": ["Perfect! Tumhein hamari kahani zubaani yaad hai."],
  "quiz-mid": ["Kaafi achha! Baaqi main yaad dila dunga."],
  "quiz-low": ["Koi baat nahi. Isi liye to ye diary banayi hai."],
  "p-cert": ["Aur ye raha tumhara official certificate.", "Best larka in female version. Naam hi kaafi hai."],
  "p-wish": ["Ab ek chhota sa kaam, aankhein band karo Mahrukh.", "Dil se ek pyaari si wish maango, aur mombattiyan bujha do."],
  "blown": ["Ho gayi wish, Khuda kare tumhari har dua poori ho. Aur dekho, paas hi wo Memory Jar bhi chamak raha hai.", "Chaho to apni ye wish usmein mehfooz kar do, bilkul waise jaise 8 May ko Model Town Park mein kiya tha. Sirf tumhein dikhegi. Aur haan, cake abhi bhi baaqi hai."],
  "p-end": ["Kahani yahan khatam nahi hoti, bas ek page palatta hai.", "Shukriya, Mahrukh, ek dost banne ke liye.", "Janamdin mubarak. Hamesha muskurati raho."],
};
// Avatar pose per line (idle, wave, point, cheer, heart, hold, clap, shrug, think). Missing = point, idle
const POSES = {
  "p-t0": ["idle", "point"], "p-t1": ["cheer", "hold"], "p-chat-01": ["point", "clap"], "p-chat-08": ["hold", "heart"],
  "p-t2": ["point"], "p-chat-02": ["think", "shrug"], "p-chat-03": ["shrug", "clap"], "p-chat-04": ["point", "clap"],
  "p-t3": ["cheer", "hold"], "p-chat-05": ["shrug", "point"], "p-m-jar": ["point", "hold"], "p-m-day": ["shrug", "think", "point"],
  "p-newyear": ["hold", "hold"], "p-m-umt": ["hold", "hold"], "p-fun": ["cheer", "clap"], "p-chat-07": ["point", "cheer"],
  "p-film": ["point", "idle"], "p-a0": ["point", "heart"], "p-a1": ["point", "point"], "p-a2": ["point", "cheer"],
  "p-montage": ["idle", "idle"], "p-gems": ["point", "point"], "p-letter": ["hold", "hold"], "p-voice": ["hold", "point"],
  "p-quiz": ["think", "point"], "quiz-high": ["cheer"], "quiz-mid": ["clap"], "quiz-low": ["shrug"],
  "p-cert": ["clap", "point"], "p-scratch": ["point", "hold"], "scratched": ["cheer"],
  "p-wish": ["hold", "cheer"], "blown": ["cheer", "hold", "shrug"], "p-end": ["wave", "heart", "wave"],
};
// Little emoji the avatar throws up while speaking (per line, null = none)
const REACT = {
  "p-chat-02": ["😊", "😄"], "p-chat-03": ["😂", "😂"], "p-chat-04": ["🏆", "👏"], "p-chat-05": ["😂", null],
  "p-m-day": ["😅", "🚻", "🏛️"], "p-m-umt": ["🥹", "💛"], "p-fun": ["🎡", "😆"], "p-chat-07": ["🍦", "✨"],
  "p-quiz": ["🤔", "😄"], "quiz-high": ["👑"], "quiz-mid": ["👏"], "quiz-low": ["😂"], "p-cert": ["🏆", "😎"], "p-scratch": ["🎁", "✨"], "scratched": ["🎂"],
  "p-wish": ["✨", "🌟"], "blown": ["🎉", "🫙", "🎂"], "p-end": ["💛", "💛", "✨"],
};


/* ===== Pop quiz: q = question, o = options, a = index of the right option, ok / no = reaction ===== */
const QUIZ = [
  { q: "Chat mein “Best larka in female version” award kisko mila?", o: ["Muhammad Mahrukh", "Nadab", "Chutki", "Kisi ko nahi"], a: 0, ok: "Bilkul! Taaliyan 🏆", no: "Arre! Award to Muhammad Mahrukh ko mila tha 🏆" },
  { q: "“4 baje ___ le aana.” Kya mangwaya tha?", o: ["Ice cream 🍦", "Chai ☕", "Samosa", "Pizza"], a: 0, ok: "Ice cream, 4 baje! 🍦", no: "Ice cream! Ye to yaad hona chahiye tha 🍦" },
  { q: "8 May 2025 ko Model Town park mein humne kya banaya?", o: ["Memory jar 🫙", "Sandcastle", "Playlist", "Treasure map"], a: 0, ok: "Memory jar. Abhi bhi mehfooz hai 🫙", no: "Memory jar! Kuch lamhe sambhaal ke rakhne ke liye 🫙" },
  { q: "Usi park mein washroom dhoondne ke baad kya pata chala?", o: ["Wo men’s washroom tha 😂", "Band tha", "Bohot door tha", "Kharab tha"], a: 0, ok: "Haha! Wo mission yaadgaar rahega 😂", no: "Men’s washroom tha! Zindagi bhar yaad rahega 😂" },
  { q: "Photo wale cake par tumhara naam kaise likha tha?", o: ["MARUKH", "MAHRUKH", "MAHRUK", "MEHRUKH"], a: 0, ok: "Sahi! Isi liye is baar asli cake par sahi spelling 🎂", no: "MARUKH likha tha! Is baar sahi spelling wada hai 🎂" },
  { q: "Hamari kahani ka pehla lafz kya tha?", o: ["hello", "salam", "oye", "hi"], a: 0, ok: "Ek simple sa hello 💛", no: "Hello! Ek lafz, aur kahani shuru ✨" },
];
const QUIZ_RANKS = [
  [6, "Bestie Level: LEGEND 👑", "quiz-high"],
  [4, "Pakki Dost 🌙", "quiz-mid"],
  [2, "Dost in Training 🌱", "quiz-mid"],
  [0, "Naye Dost? Phir se milte hain 😂", "quiz-low"],
];

const GIFT = {
  title: "Tumhare liye ek tohfa",
  big: "One real cake 🎂",
  sub: "“MAHRUKH” spelled correctly this time.",
};

/* ===== What the computer voice reads (Devanagari, so Hindi voices pronounce it properly) =====
   The screen shows NARR (Roman). When the device has a Hindi voice, the speaker reads SPEAK instead.
   Same keys, same order. If you edit a NARR line, edit its SPEAK twin too. */
const SPEAK = {
  "p-hello": ["हर कहानी का एक पहला लफ़्ज़ होता है।", "हमारी कहानी का पहला लफ़्ज़ था: हेलो।"],
  "p-hello-after": ["उस एक हेलो से, साल गुज़रते गए… और कहानी चलती रही।"],
  "p-t0": ["यू एम टी। हम एक दूसरे के लिए अजनबी थे।", "फिर एक सिंपल सी बात, और धीरे धीरे सब कुछ बदलता गया।"],
  "p-t1": ["दो हज़ार तेईस। तुम्हारा पहला बर्थडे, जो हमने साथ मनाया।", "वो दिन आज भी मुस्कुरा देने के लिए काफ़ी है।"],
  "p-chat-01": ["चौदह मई दो हज़ार तेईस। आधी रात को हम एक दूसरे को लेजेंड बना रहे थे।", "वन एंड ओनली पीस। और जवाब: नो डाउट, मास्टर पीस।"],
  "p-chat-08": ["चौदह जुलाई दो हज़ार तेईस। तुम्हारी एक ख़्वाहिश थी, और मैं बस दुआ ही कर सकता था।", "मैंने कहा: ख़ुदा करे ज़रूर पूरी हो। तुमने कहा: आमीन।"],
  "p-t2": ["दो हज़ार चौबीस। दूसरा सेलिब्रेशन। हँसी, खाना, और एक दोस्ती जो मज़बूत होती जा रही थी।"],
  "p-chat-02": ["एक रात मैंने तुम्हारी सिंपलिसिटी की तारीफ़ की थी।", "और तुम्हारी हर तस्वीर देखकर मुझे चुटकी याद आ जाती थी। ये हमारी एक छोटी सी याद है।"],
  "p-chat-03": ["कभी कभी हम ऐसे बात करते थे जैसे सारी दुनिया का बोझ हमने उठा रखा हो।", "और फिर हम दोनों हँस पड़ते।"],
  "p-chat-04": ["और ये अवॉर्ड। बेस्ट लड़का इन फ़ीमेल वर्ज़न।", "विनर: मुहम्मद महरुख़। तालियाँ, प्लीज़।"],
  "p-t3": ["दो हज़ार पच्चीस। एक और बर्थडे, एक और केक, और कैंडल्स की रोशनी।", "दिल से बस एक ही दुआ थी: ये दोस्ती यूँ ही क़ायम रहे।"],
  "p-chat-05": ["पाँच मई दो हज़ार पच्चीस। दिल पे ना लेना, मज़ाक़ था।", "हमारी बातें अक्सर यहीं से शुरू होती थीं। मज़ाक़ से।"],
  "p-m-jar": ["आठ मई दो हज़ार पच्चीस। मॉडल टाउन का पार्क।", "वहाँ हमने एक मेमोरी जार बनाया, ताकि कुछ लम्हे हमेशा महफ़ूज़ रहें।"],
  "p-m-day": ["उसी दिन एक मिशन और था: पार्क में वॉशरूम ढूँढना।", "बहुत मुश्किल से मिला… और बाद में पता चला कि वो तो मेन्स वॉशरूम था।", "फिर हम साथ म्यूज़ियम भी घूमे। वो पूरा दिन एक फ़िल्म जैसा था।"],
  "p-newyear": ["एक जनवरी दो हज़ार छब्बीस। नए साल की पहली रात, मैंने तुम्हें ये लिखा था।", "आज दोबारा सुनाता हूँ, क्योंकि ये दिल से लिखा था।"],
  "p-m-umt": ["तीस जुलाई दो हज़ार छब्बीस। यू एम टी में मेरा आख़िरी दिन।", "हम बाहर लंच के लिए गए। ऑफ़िस का साथ छूटा, दोस्ती का नहीं।"],
  "p-fun": ["अक्टूबर। एम्पोरियम फ़न लैंड। वर्चुअल रियलिटी, बंपर कार्स और बहुत सारी हँसी।", "कुछ दिन बस हँसने के लिए होते हैं।"],
  "p-chat-07": ["नौ अक्टूबर दो हज़ार छब्बीस। चार बजे आइसक्रीम ले आना।", "इतनी सी बात, और दिन ख़ास हो गया।"],
  "p-quiz": ["अब एक छोटा सा क्विज़। देखते हैं, तुम्हें हमारी कहानी कितनी याद है।", "ग़लत जवाब पर भी कोई सज़ा नहीं। बस हँसी मिलेगी।"],
  "quiz-high": ["परफ़ेक्ट! तुम्हें हमारी कहानी ज़ुबानी याद है।"],
  "quiz-mid": ["काफ़ी अच्छा! बाक़ी मैं याद दिला दूँगा।"],
  "quiz-low": ["कोई बात नहीं। इसी लिए तो ये डायरी बनाई है।"],
  "p-cert": ["और ये रहा तुम्हारा ऑफ़िशियल सर्टिफ़िकेट।", "बेस्ट लड़का इन फ़ीमेल वर्ज़न। नाम ही काफ़ी है।"],
  "p-film": ["मैं नदाब हूँ, इस किंगडम का होस्ट।", "अब मैं आप सबके सामने महरुख की डॉक्यूमेंट्री पेश करता हूँ - आइए जानते हैं, महरुख कौन हैं।"],
  "p-a0": ["इस तस्वीर में जन्मदिन के पैग़ाम के साथ तुम्हारी तस्वीर है।", "ये इस डायरी के लिए एक यादगार तस्वीर है।"],
  "p-a1": ["ये खाने और हमारी टेबल की एक तस्वीर है।", "साथ गुज़रे हुए लम्हों में से एक और याद।"],
  "p-a2": ["हमारी टेबल, हमारी बातें। के एफ़ सी और अच्छी कंपनी।", "और ये एक छोटा सा कोलाज, साथ गुज़रे हुए लम्हों का।"],
  "p-montage": ["अब बस देखते हैं। कुछ कहना नहीं।", "सब लम्हे, एक फ़िल्म की तरह।"],
  "p-gems": ["अब सात छोटे जूवेल्स। हर जेम में एक बात छुपी है।", "एक एक करके टैप करो।"],
  "p-letter": ["अब एक लेटर। जो दिल में था, वही लिखा है।", "आराम से सुनना।"],
  "p-voice": ["एक आख़िरी चीज़। एक आवाज़, सिर्फ़ तुम्हारे लिए।", "प्ले दबाओ।"],
  "p-wish": ["और अब आख़िरी काम। आँखें बंद करो।", "दिल से एक विश माँगो। फिर मोमबत्ती बुझा दो।"],
  "blown": ["विश हो गई। ख़ुदा करे हर विश पूरी हो।", "चाहो तो उसे जार में डाल दो, जैसे हमने मेमोरी जार में रखा था। सिर्फ़ तुम्हें दिखेगी।", "और हाँ… केक अभी भी पेंडिंग है।"],
  "p-end": ["कहानी यहाँ ख़त्म नहीं होती, बस एक पन्ना पलटता है।", "शुक्रिया, महरुख़, एक दोस्त बनने के लिए।", "जन्मदिन मुबारक। हमेशा मुस्कुराती रहो।"],
};
// The letter, same order as LETTER
const SPEAK_LETTER = [
  "प्रिय महरुख़,",
  "यू एम टी में हम अजनबी थे। एक सिंपल सा हेलो भेजा था। मुझे नहीं पता था कि वो हेलो इतनी यादों में बदल जाएगा।",
  "ऑफ़िस के दिन, लंच के प्लान्स, मक्खन वाली बातें, और वो केक जो हमेशा पेंडिंग रहा। इन सब छोटी चीज़ों में तुम मेरे लिए ख़ास रही हो।",
  "तीस जुलाई दो हज़ार छब्बीस को यू एम टी में मेरा आख़िरी दिन था। ऑफ़िस का साथ छूटा, दोस्ती का नहीं। आज भी चार बजे आइसक्रीम ले आना जैसी एक लाइन से दिन अच्छा हो जाता है।",
  "तुम बहुत कम लोगों जैसी हो। सिंपल, ऑनेस्ट, और अपनी ही तरह की।",
  "एक जनवरी दो हज़ार छब्बीस को मैंने लिखा था कि कुछ रिश्ते अल्फ़ाज़ के मोहताज नहीं होते। वो बात आज भी उतनी ही सच्ची है।",
  "शुक्रिया, महरुख़, एक दोस्त बनने के लिए।",
  "मेरी दुआ है कि ये साल तुम्हें सुकून, सक्सेस और वो सब दे जो तुम दिल से चाहती हो।",
  "हैप्पी बर्थडे, महरुख़।",
  "नदाब",
];

/* =====================================================================
   V8 additions: narration for the 10 scenes, memory-jar notes, little-moment notes
   ===================================================================== */
Object.assign(NARR, {
  "p-start": ["Assalam o alaikum, Mahrukh.", "Aaj tumhare liye kuch khaas hai.", "Kuch yaadein, kuch hansi ke lamhe, aur ek chhoti si kahani jo maine sambhaal kar rakhi hai.", "Koi jaldi nahi hai. Aaram se, ek ek chapter."],
  "p-final": ["Kuch yaadein itni khaas hoti hain ke unhein phone ke andar nahi chhodna chahiye.", "Isliye maine unmein se kuch ek jagah jama kar di, sirf tumhare liye.", "Happy Birthday, Mahrukh."],
  "v8-timeline": ["Ye hamari kahani hai, ek ek yaad ke saath.", "Tum chaho to kisi bhi yaad par tap karo, ya bas sunti jao."],
  "v8-ny-tl": ["1 January 2026. Naye saal ki pehli raat, ek message likha tha. Poora letter wale page par hai."],
  "v8-museum": ["Ye hamari yaadon ka museum hai.", "Kisi bhi tasveer par tap karo, wo bari ho jayegi."],
  "v8-moments": ["Ab chhoti chhoti baatein, jo bade bade dinon jaisi lagti hain.", "Hamare inside jokes."],
  "v8-cinema": ["Birthday cinema mein tumhara swagat hai. Popcorn le lo."],
  "v8-box": ["Ab ek chhota sa tohfa. Dabbe ko tap karo."],
  "v8-boxopen": ["Dekha? Is baar wada sirf likha hua nahi, asli hoga."],
  "v8-jar": ["Ye memory jar hai. Isme hamari asli yaadein hain, kuch dua, aur thoda sa shukriya.", "Kisi bhi parchi par tap karo. Aur apni parchi bhi daal sakti ho."],
});
Object.assign(SPEAK, {
  "p-start": ["अस्सलामु अलैकुम, महरुख़।", "आज तुम्हारे लिए कुछ ख़ास है।", "कुछ यादें, कुछ हँसी के लम्हे, और एक छोटी सी कहानी जो मैंने सँभाल कर रखी है।", "कोई जल्दी नहीं है। आराम से, एक एक चैप्टर।"],
  "p-final": ["कुछ यादें इतनी ख़ास होती हैं कि उन्हें फ़ोन के अंदर नहीं छोड़ना चाहिए।", "इसलिए मैंने उनमें से कुछ एक जगह जमा कर दीं, सिर्फ़ तुम्हारे लिए।", "हैप्पी बर्थडे, महरुख़।"],
  "v8-timeline": ["ये हमारी कहानी है, एक एक याद के साथ।", "तुम चाहो तो किसी भी याद पर टैप करो, या बस सुनती जाओ।"],
  "v8-ny-tl": ["एक जनवरी दो हज़ार छब्बीस। नए साल की पहली रात, एक मैसेज लिखा था। पूरा लेटर वाले पन्ने पर है।"],
  "v8-museum": ["ये हमारी यादों का म्यूज़ियम है।", "किसी भी तस्वीर पर टैप करो, वो बड़ी हो जाएगी।"],
  "v8-moments": ["अब छोटी छोटी बातें, जो बड़े बड़े दिनों जैसी लगती हैं।", "हमारे इनसाइड जोक्स।"],
  "v8-cinema": ["बर्थडे सिनेमा में तुम्हारा स्वागत है। पॉपकॉर्न ले लो।"],
  "v8-box": ["अब एक छोटा सा तोहफ़ा। डिब्बे को टैप करो।"],
  "v8-boxopen": ["देखा? इस बार वादा सिर्फ़ लिखा हुआ नहीं, असली होगा।"],
  "v8-jar": ["ये मेमोरी जार है। इसमें हमारी असली यादें हैं, कुछ दुआ, और थोड़ा सा शुक्रिया।", "किसी भी पर्ची पर टैप करो। और अपनी पर्ची भी डाल सकती हो।"],
});
// Avatar pose per line (idle, wave, point, cheer, heart, hold, clap, shrug, think, presenter)
Object.assign(POSES, {
  "p-start": ["wave", "presenter", "idle", "point"], "p-final": ["presenter", "heart", "wave"], "v8-timeline": ["presenter", "point"], "v8-ny-tl": ["hold"],
  "v8-museum": ["presenter", "point"], "v8-moments": ["shrug", "cheer"], "v8-cinema": ["cheer"], "v8-box": ["point"],
  "v8-boxopen": ["cheer"], "v8-jar": ["presenter", "heart"], "p-wish": ["hold", "cheer"],
});
Object.assign(REACT, { "p-start": ["👋", "🎬", null, "✨"], "p-final": ["✨", "💛", "🎂"], "v8-cinema": ["🍿"], "v8-boxopen": ["🎂"], "v8-jar": ["🫙", "💛"], "v8-moments": ["😄", "😂"] });

/* Memory jar: every note comes from something already in this diary. Add your own lines freely. kind: memory | wish | thanks */
const JAR = [
  { k: "memory", t: "8 May 2025, Model Town Park: we made a memory jar. 🫙" },
  { k: "memory", t: "The washroom mission: it turned out to be the men’s washroom. 😂" },
  { k: "memory", t: "30 July 2026: one last lunch together." },
  { k: "memory", t: "“One and only piece.” “No doubt, master piece.”" },
  { k: "memory", t: "“Dil pe na lena, mazaak tha.” 😂" },
  { k: "memory", t: "“4 baje ice cream le aana.” 🍦" },
  { k: "memory", t: "Every picture of you reminding me of Chutki. 😄" },
  { k: "memory", t: "Emporium Fun Land: VR, bumper cars and way too much fun. 🎡" },
  { k: "memory", t: "The MARUKH cake. Correct spelling is on its way. 🎂" },
  { k: "wish",   t: "“Khuda kare aapki khwahish zaroor poori ho.” “Ameen.”" },
  { k: "wish",   t: "May this year bring you sukoon, success and everything your heart really wants." },
  { k: "thanks", t: "Simple, honest and your own kind. Thank you for being exactly that." },
  { k: "thanks", t: "“Some connections don’t need words, because they live in the heart.”" },
  { k: "thanks", t: "Ordinary days feel better with you in them." },
];

/* Little moments: small sticky notes beside the chat prints (all taken from earlier pages of this diary) */
const STICKIES = [
  { c: "pink",  e: "😂", t: "The men’s washroom mission", s: "8 May 2025 · Model Town Park" },
  { c: "mint",  e: "🍽️", t: "Lunch plans that never end", s: "photo-07 says it all" },
  { c: "sun",   e: "🎂", t: "Cake: still pending", s: "case open, hisaab barabar hoga" },
  { c: "sky",   e: "✨", t: "“Makhhan” wali baatein", s: "an office classic" },
  { c: "lav",   e: "🌹", t: "The MARUKH cake", s: "correct spelling: promised" },
];


/* =====================================================================
   V8.1: bridge lines. Spoken once at the end of a chapter so each page leads into the next.
   Key = "bridge-<sceneId>". Keep them short and true; edit freely.
   ===================================================================== */
Object.assign(NARR, {
  "bridge-timeline": ["Un dinon ki kuch tasveerein bhi hain. Chalo, museum chalte hain."],
  "bridge-museum": ["Tasveerein bohot kuch kehti hain. Par kuch baatein sirf chat mein hain."],
  "bridge-moments": ["Itni baatein dekh li. Ab thoda sa cinema ho jaye."],
  "bridge-cinema": ["Film khatam. Ab wo baatein jo mujhe tumhare baare mein sabse achhi lagti hain."],
  "bridge-gems": ["Aur ab, ek chhota sa surprise."],
  "bridge-box": ["Kuch cheezein dabbe mein hoti hain, kuch yaadein jar mein."],
});
Object.assign(SPEAK, {
  "bridge-timeline": ["उन दिनों की कुछ तस्वीरें भी हैं। चलो, म्यूज़ियम चलते हैं।"],
  "bridge-museum": ["तस्वीरें बहुत कुछ कहती हैं। पर कुछ बातें सिर्फ़ चैट में हैं।"],
  "bridge-moments": ["इतनी बातें देख लीं। अब थोड़ा सा सिनेमा हो जाए।"],
  "bridge-cinema": ["फ़िल्म ख़त्म। अब वो बातें जो मुझे तुम्हारे बारे में सबसे अच्छी लगती हैं।"],
  "bridge-gems": ["और अब, एक छोटा सा सरप्राइज़।"],
  "bridge-box": ["कुछ चीज़ें डिब्बे में होती हैं, कुछ यादें जार में।"],
});
Object.assign(POSES, { "bridge-timeline": ["point"], "bridge-museum": ["point"], "bridge-moments": ["cheer"], "bridge-cinema": ["presenter"], "bridge-gems": ["point"], "bridge-box": ["hold"], "bridge-jar": ["hold"], "bridge-letter": ["hold"] });

/* ---- V10: birthday greeting, wish, invitation, new bridges (Nadab must approve wording) ---- */
Object.assign(NARR, {
  "p-start": ["Welcome, Mahrukh.", "Janamdin bahut bahut mubarak ho!", "Aaj ka din, aur ye poori duniya, sirf tumhari hai."],
  "bw1": ["Mahrukh, aaj tumhara din hai, aur main chahta hoon ke tum aaj ka din dil se mehsoos karo."],
  "bw2": ["Khuda tumhein hamesha khush rakhe, sehatmand rakhe, aur dil ko sukoon de."],
  "bw3": ["Tum jo bhi karna chahti ho, us par yaqeen rakho. Himmat rakho, aur aage badhti raho."],
  "bw4": ["Aane wale saal mein tumhe achhe mauqe milen, achhe log milen, aur woh sab kuch milen jiski tum haqdar ho."],
  "bw5": ["Ek dost ki taraf se bas itni si dua. Janamdin mubarak, Mahrukh."],
  "p-invite": ["Kuch lamhe camera roll se zyada ke haqdar hote hain.", "Aur agar tum chaho, to hamari kuch anmol yaadein aaj bhi tumhara intezar kar rahi hain."],
  "bridge-timeline": ["Chalo, shuru se shuru karte hain."],
  "bridge-moments": ["Kuch chhote lamhe, jo bade din se kam nahi."],
  "bridge-convo": ["Aur kuch baatein, jo humne ek doosre se ki."],
  "bridge-museum": ["Kuch din aise hote hain jo yaad rakhne ke qabil hote hain."],
  "bridge-cinema": ["Ab, humari yaadon ki ek chhoti si film."],
  "bridge-gems": ["Ab wo saat baatein jo mujhe achhi lagti hain."],
  "bridge-box": ["Ek cheez aur hai. Apna surprise kholo."],
  "bridge-cake": ["Make a wish, Mahrukh."],
});
Object.assign(SPEAK, {
  "p-start": ["वेलकम, महरुख़।", "जन्मदिन बहुत बहुत मुबारक हो!", "आज का दिन सिर्फ़ तुम्हारा है।"],
  "bw1": ["महरुख़, आज तुम्हारा दिन है, और मैं चाहता हूँ के तुम आज का दिन दिल से महसूस करो।"],
  "bw2": ["ख़ुदा तुम्हें हमेशा ख़ुश रखे, सेहतमंद रखे, और दिल को सुकून दे।"],
  "bw3": ["तुम जो भी करना चाहती हो, उस पर यक़ीन रखो। हिम्मत रखो, और आगे बढ़ती रहो।"],
  "bw4": ["आने वाले साल में तुम्हें अच्छे मौक़े मिलें, अच्छे लोग मिलें, और वो सब कुछ मिले जिसकी तुम हक़दार हो।"],
  "bw5": ["एक दोस्त की तरफ़ से बस इतनी सी दुआ। जन्मदिन मुबारक, महरुख़।"],
  "p-invite": ["कुछ लम्हे कैमरा रोल से ज़्यादा के हक़दार होते हैं।", "और अगर तुम चाहो, कुछ यादें भी तुम्हारा इंतज़ार कर रही हैं।"],
  "bridge-timeline": ["चलो, शुरू से शुरू करते हैं।"],
  "bridge-moments": ["कुछ छोटे लम्हे, जो बड़े दिन से कम नहीं।"],
  "bridge-convo": ["और कुछ बातें, जो हमने एक दूसरे से कीं।"],
  "bridge-museum": ["कुछ दिन ऐसे होते हैं जो याद रखने के क़ाबिल होते हैं।"],
  "bridge-cinema": ["अब, हमारी यादों की एक छोटी सी फ़िल्म।"],
  "bridge-gems": ["अब वो सात बातें जो मुझे अच्छी लगती हैं।"],
  "bridge-box": ["एक चीज़ और है। अपना सरप्राइज़ खोलो।"],
  "bridge-cake": ["मेक अ विश, महरुख़।"],
});
Object.assign(POSES, { "p-start": ["wave", "cheer", "presenter"], "bw1": ["presenter"], "bw2": ["hold"], "bw3": ["point"], "bw4": ["presenter"], "bw5": ["heart"], "p-invite": ["presenter", "point"],
  "bridge-convo": ["point"], "bridge-cake": ["point"] });
Object.assign(REACT, { "p-start": [null, "✨", null], "bw1": [null], "bw2": [null], "bw3": [null], "bw4": [null], "bw5": ["✨"], "p-invite": [null, null] });
const WISH_KEYS = ["bw1", "bw2", "bw3", "bw4", "bw5"];
Object.assign(NARR, { "v8-convo": ["Kuch baatein jaise thi, waisi hi rakhi hain."], "v8-cake": ["Aankhein band karo, ek wish socho, aur phir candle bujha do."] });
Object.assign(SPEAK, { "v8-convo": ["कुछ बातें जैसे थीं, वैसी ही रखी हैं।"], "v8-cake": ["आँखें बंद करो, एक विश सोचो, और फिर कैंडल बुझा दो।"] });
Object.assign(POSES, { "v8-convo": ["point"], "v8-cake": ["hold"] });
Object.assign(REACT, { "v8-convo": [null], "v8-cake": [null] });
