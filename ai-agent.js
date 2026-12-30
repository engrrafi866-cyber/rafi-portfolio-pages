/* AI Agent widget — answers from Rafi's real info only. No photo avatar. */
(function () {
  if (window.__rafiAiAgent) return;
  window.__rafiAiAgent = true;

  var INFO = {
    greeting: "Hi! I'm Rafi's AI agent. Ask me anything about Rafi or this website — skills, education, projects, CV, contact, location, socials. বাংলায় বা Roman Bangla-তেও জিজ্ঞেস করতে পারেন।",
    name: "His name is Rafi Ahammed Ullas (রাফি আহমেদ উল্লাস), from Rajshahi, Bangladesh. More: /about/",
    about: "Rafi Ahammed Ullas is a Computer Operator studying BSc in Engineering, Department of CSE, Batch 28, North Bengal International University (NBIU), Rajshahi. Detail-oriented, with a Diploma in Computer Technology. Open to Computer Operator opportunities. More: /about/",
    job: "Rafi is a Computer Operator and is open to Computer Operator / IT Support opportunities. Contact: WhatsApp 01708341448 · /contact/",
    hire: "Yes — Rafi is open to Computer Operator opportunities and freelance/creative work. Message him on WhatsApp: https://wa.me/8801708341448 or email engrrafi866@gmail.com",
    education: "Education: BSc in Engineering, CSE, Batch 28, North Bengal International University (NBIU), Rajshahi (2024–present). Diploma in Computer Technology, Rajshahi Polytechnic Institute (2018–2023), CGPA 3.32/4.00. S.S.C. Vocational (Computer & IT), Jotraghab Bilateral High School, GPA 4.93/5.00. Details: /about/#education",
    university: "He studies BSc in Engineering, Department of CSE, Batch 28 at North Bengal International University (NBIU), Rajshahi. University: https://www.nbiu.edu.bd/",
    diploma: "Diploma in Computer Technology from Rajshahi Polytechnic Institute (2018–2023), CGPA 3.32 out of 4.00.",
    ssc: "S.S.C. Vocational in Computer & Information Technology, Jotraghab Bilateral High School, Rajshahi (2016–2018), GPA 4.93 out of 5.00.",
    skills: "Skills: Computer Operation, MS Word · Excel · PowerPoint, Bangla & English typing (30 WPM), Adobe Photoshop & Illustrator, IT Support, Python & C (Beginner), AI coding in Google Colab, AI-assisted workflows. Details: /skills/",
    office: "Microsoft Office: MS Word, MS Excel and MS PowerPoint for documents, spreadsheets and presentations. Details: /skills/",
    typing: "Typing speed: Bangla 30 WPM and English 30 WPM. Details: /skills/",
    design: "Graphic design with Adobe Photoshop & Illustrator — see his work on Behance: https://www.behance.net/rafi66",
    programming: "Programming: Python (Beginner), C Language (Beginner), and AI coding in Google Colab. Details: /skills/",
    projects: "Projects: 1) Graphic Design — Behance. 2) AI Coding in Google Colab — three-month attachment at BDSET, Hi-Tech Park, Rajshahi. 3) This Portfolio website. Details: /projects/",
    behance: "Graphic Design work is on Behance: https://www.behance.net/rafi66",
    colab: "AI Coding in Google Colab project, done during a three-month attachment at BDSET, Hi-Tech Park, Rajshahi (2026). GitHub: https://github.com/engrrafi866-cyber/Project",
    website: "This portfolio website was built by Rafi to present his education, skills, projects and CV. Pages: Home, About, Education, Skills, Projects, Gallery, Videos, CV / Resume, Contact.",
    cv: "View or download Rafi's CV here: /cv-resume/ — white page, print-ready, with Download CV PDF button.",
    contact: "Contact: WhatsApp / phone 01708341448, email engrrafi866@gmail.com, Rajshahi, Bangladesh. WhatsApp: https://wa.me/8801708341448 · Page: /contact/",
    phone: "Phone / WhatsApp number: 01708341448 (call or WhatsApp). https://wa.me/8801708341448",
    email: "Email: engrrafi866@gmail.com",
    location: "Rafi is in Rajshahi, Bangladesh. Map (Sun Child Care Academy) is in the site footer — open: https://www.google.com/maps/place/Sun+Child+Care+Academy/@24.1704424,88.8596126,17z/data=!3m1!4b1!4m6!3m5!1s0x39fc0159cab356cb:0xfa662a7f1462fde6!8m2!3d24.1704375!4d88.8621875!16s%2Fg%2F11pdby7433",
    socials: "Social profiles: LinkedIn https://www.linkedin.com/in/rafi-ahammed-ullas-ab794a434/ · Behance https://www.behance.net/rafi66 · GitHub https://github.com/engrrafi866-cyber · YouTube https://www.youtube.com/@rs-866 · WhatsApp https://wa.me/8801708341448",
    github: "GitHub: https://github.com/engrrafi866-cyber",
    linkedin: "LinkedIn: https://www.linkedin.com/in/rafi-ahammed-ullas-ab794a434/",
    youtube: "Rafi's YouTube channel R S (@rs-866): https://www.youtube.com/@rs-866 — watch all his videos with thumbnails on this site: /videos/",
    videos: "All of Rafi's YouTube videos (Bangla animated stories, drama, comedy, motivational & mystery) are on the Videos page: /videos/ — channel: https://www.youtube.com/@rs-866",
    gallery: "Photos and moments are in the gallery: /gallery/",
    certificate: "Volunteer at the 20th Apex Astro-Olympiad 2025 (Bangladesh Astronomical Association) — Certificate of Excellence in Volunteering is linked on his CV: /cv-resume/",
    references: "References (on CV): Abdur Rashid, Ex-Chief Instructor, Rajshahi Polytechnic Institute; Fazlul Huq, Instructor, Rajshahi Polytechnic Institute. Details: /cv-resume/",
    navigation: "Site pages: Home / · About /about/ · Education /about/#education · Skills /skills/ · Projects /projects/ · Gallery /gallery/ · Videos /videos/ · CV /cv-resume/ · Contact /contact/",
    thanks: "You're welcome! আর কিছু জানতে চাইলে জিজ্ঞেস করুন, অথবা WhatsApp করুন: https://wa.me/8801708341448",
    experience: "Experience / training: three-month Industrial Attachment at BDSET, Hi-Tech Park, Rajshahi (2026) — AI coding in Google Colab, achieved good results. Also Computer Operator work skills: documentation, office operations, IT support. Details: /projects/ and /cv-resume/",
    salary: "Salary / payment is best discussed directly with Rafi depending on the work. WhatsApp: https://wa.me/8801708341448 · Email: engrrafi866@gmail.com",
    availability: "Rafi is open to Computer Operator / IT Support opportunities and freelance or creative work. Message him on WhatsApp: https://wa.me/8801708341448",
    age: "Rafi's age is not listed on this site. You can see his education timeline on the CV: /cv-resume/ — or ask him on WhatsApp: https://wa.me/8801708341448",
    services: "Services / work he can help with: Computer Operation, MS Word · Excel · PowerPoint documents, Bangla & English typing (30 WPM), Graphic Design (Photoshop & Illustrator), IT Support, and portfolio/website work. Skills: /skills/ · Contact: /contact/",
    languages: "Languages: Bangla and English — typing speed 30 WPM in both. Details: /skills/",
    madeby: "This portfolio website belongs to Rafi Ahammed Ullas and presents his education, skills, projects and CV. Pages: Home, About, Education, Skills, Projects, Gallery, CV, Contact.",
    bye: "Goodbye! ধন্যবাদ। আর কিছু জানতে চাইলে আবার জিজ্ঞেস করুন, অথবা WhatsApp করুন: https://wa.me/8801708341448",
    suggest: "You can also ask about: skills, education, projects, CV, contact, location, or hiring.",
    fallback: "Sorry, I don't have that answer. Try asking about: name, job, education, skills, typing, projects, Behance, CV, contact, phone, email, location/map, socials, gallery, certificate, or hiring. Or message Rafi on WhatsApp: https://wa.me/8801708341448"
  };

  var INTENTS = [
    ["thanks", /thank|dhonnobad|ধন্যবাদ|shukriya|great|nice|valo|ভালো/],
    ["bye", /bye|goodbye|allah hafez|বিদায়|আসি/],
    ["age", /\bage\b|boyosh|বয়স|born|date of birth|জন্ম/],
    ["salary", /salary|beton|বেতন|payment|pay|charge|cost|price|rate|টাকা|খরচ|দাম/],
    ["hire", /hire|freelance|kaj dibo|job dibo|niog|নিয়োগ|কাজ দিব|হায়ার|collaborat|work with|কাজ কর/],
    ["availability", /available|availability|free ache|সময়|যোগ দিতে|join|start korte|শুরু/],
    ["certificate", /certificate|volunteer|apex|olympiad|সার্টিফিকেট|ভলান্টিয়ার|club/],
    ["references", /reference|referee|abdur|fazlul|রেফারেন্স/],
    ["experience", /experience|attachment|training|bdset|hi-tech|intern|অভিজ্ঞতা|ট্রেনিং|প্রশিক্ষণ/],
    ["behance", /behance|বিহ্যান্স/],
    ["github", /github|গিটহাব/],
    ["linkedin", /linkedin|লিংকডইন/],
    ["videos", /video|ভিডিও|watch|দেখতে|youtube|ইউটিউব|channel|চ্যানেল|natok|নাটক|golpo|গল্পের ভিডিও/],
    ["socials", /social|facebook|profile|সোশ্যাল|প্রোফাইল|online|link gulo|লিংক/],
    ["colab", /colab|ai coding|কোল্যাব/],
    ["typing", /typing|wpm|টাইপিং|টাইপ|speed|গতি/],
    ["design", /photoshop|illustrator|graphic|design|ডিজাইন|গ্রাফিক|poster|logo|banner/],
    ["programming", /python|programming|\bc language\b|code|coding|প্রোগ্রামিং|কোডিং|developer|web dev|html|website ban|ওয়েবসাইট বান/],
    ["office", /office|word|excel|powerpoint|ms office|অফিস|document|spreadsheet|presentation/],
    ["services", /service|সার্ভিস|সেবা|ki ki kaj|what can|কি কি কাজ|help korte|সাহায্য/],
    ["languages", /language|ভাষা|bangla|english|বাংলা|ইংরেজি/],
    ["skills", /skill|dokkhota|ki ki pare|দক্ষতা|স্কিল|কি কি পারে|ability|expert|পারে/],
    ["diploma", /diploma|polytechnic|ডিপ্লোমা|পলিটেকনিক/],
    ["ssc", /ssc|s\.s\.c|school|এসএসসি|স্কুল|jotraghab/],
    ["university", /university|nbiu|bsc|cse|batch|বিশ্ববিদ্যালয়|ব্যাচ|north bengal/],
    ["education", /education|study|porashona|cgpa|gpa|result|শিক্ষা|পড়াশোনা|রেজাল্ট|qualification|degree|যোগ্যতা/],
    ["projects", /project|portfolio|প্রজেক্ট|কাজের নমুনা|sample/],
    ["madeby", /who made|ke baniyeche|website|site|ওয়েবসাইট|সাইট|কার সাইট/],
    ["cv", /cv|resume|download|print|সিভি|রেজুমে|ডাউনলোড|প্রিন্ট|biodata/],
    ["phone", /whatsapp|phone|call|number|mobile|ফোন|নম্বর|কল|হোয়াটসঅ্যাপ/],
    ["email", /email|mail|gmail|ইমেইল|মেইল/],
    ["contact", /contact|jogajog|যোগাযোগ|reach|message|মেসেজ/],
    ["gallery", /gallery|photo|picture|chobi|ছবি|গ্যালারি|image/],
    ["location", /location|map|address|where|thikana|kothay|rajshahi|sun child|ঠিকানা|কোথায়|ম্যাপ|রাজশাহী|থাকে|বাসা|from/],
    ["navigation", /page|menu|navigate|kivabe|কীভাবে|পেজ|কোথায় পাব/],
    ["job", /job|work|operator|chakri|pesha|চাকরি|পেশা|কাজ করে|occupation|profession/],
    ["name", /nam ki|name|ke tumi|who|porichoy|নাম|কে|পরিচয়|rafi ke|রাফি কে/],
    ["about", /about|সম্পর্কে|details|বিস্তারিত|tell me/],
    ["greeting", /^(hi|hello|hey|salam|assalamu|হাই|হ্যালো|সালাম)\b/]
  ];
  function answer(q) {
    q = (q || "").toLowerCase().trim();
    if (!q) return INFO.greeting;
    /* Strict site-only rule: refuse anything outside Rafi / this site */
    var siteMention = /rafi|রাফি|portfolio|website|site|সাইট|ওয়েবসাইট|\bhis\b|তার|তিনি|\bhe\b/.test(q);
    var offTopic = /weather|আবহাওয়া|news|খবর|joke|কৌতুক|recipe|রান্না|president|প্রধানমন্ত্রী|prime minister|football|cricket|খেলা|movie|সিনেমা|song|গান|translate|অনুবাদ|essay|রচনা|math|গণিত|calculate|হিসাব কর|code likhe|code লিখ|write (a |the )?(code|program|essay|poem|story)|কবিতা|গল্প লিখ|capital of|রাজধানী|who is (the )?(president|king)|general knowledge|সাধারণ জ্ঞান|horoscope|রাশিফল|lottery|betting|বাজি/.test(q);
    if (offTopic && !siteMention) {
      return "দুঃখিত, আমি শুধু Rafi ও এই ওয়েবসাইট সম্পর্কে কথা বলি। / Sorry, I only talk about Rafi and this website. Ask me: skills, education, projects, CV, contact, location, or hiring — or tap a question above.";
    }
    var scored = [];
    INTENTS.forEach(function (it, idx) {
      var m = q.match(new RegExp(it[1].source, "g"));
      if (m) scored.push({ key: it[0], score: m.length * 10 - idx * 0.01 });
    });
    if (!scored.length) {
      /* Site-related words but no exact intent -> helpful closest topics */
      if (/rafi|রাফি|site|website|সাইট|ওয়েবসাইট|he|\bhis\b|তার|তিনি/.test(q)) {
        return "I can answer anything about Rafi and this site — try: skills, education, projects, experience, CV, contact, location, socials, or hiring. " + INFO.suggest + " WhatsApp: https://wa.me/8801708341448";
      }
      return "আমি শুধু Rafi ও এই ওয়েবসাইট সম্পর্কে উত্তর দিতে পারি বস। / I answer questions about Rafi and this site: skills, education, projects, CV, contact, location, hiring. WhatsApp: https://wa.me/8801708341448";
    }
    scored.sort(function (a, b) { return b.score - a.score; });
    var seen = {}, parts = [];
    scored.slice(0, 3).forEach(function (s2) {
      if (!seen[s2.key] && INFO[s2.key]) { seen[s2.key] = true; parts.push(INFO[s2.key]); }
    });
    var out = parts.join("\n\n");
    if (parts.length === 1 && ["thanks","bye","greeting"].indexOf(scored[0].key) === -1) out += "\n\n" + INFO.suggest;
    return out;
  }

  function linkify(text) {
    return text
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
      .replace(/(https:\/\/[^\s]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>')
      .replace(/(^|[\s:])(\/[a-z][a-z0-9\-\/#]*)/g, '$1<a href="$2">$2</a>');
  }

  var scriptEl = document.currentScript;
  var base = scriptEl && scriptEl.src ? scriptEl.src.replace(/\/ai-agent\.js.*$/, "") : "";
  var photo = base + "/cv-profile-photo.jpg?v=original";
  var root = document.createElement("div");
  root.className = "ai-agent-root";
  root.innerHTML =
    '<button type="button" class="ai-agent-button" aria-label="Open AI Agent chat" aria-expanded="false">' +
      '<img class="ai-agent-photo" width="240" height="321" decoding="async" src="' + photo + '" alt="" aria-hidden="true">' +
      '<span class="ai-agent-chat-bubble" aria-hidden="true"><i></i><i></i><i></i></span>' +
      '<span class="ai-agent-dot" aria-hidden="true"></span></button>' +
    '<section class="ai-agent-panel" role="dialog" aria-label="AI Agent chat" hidden>' +
      '<header class="ai-agent-head"><span class="ai-agent-head-icon" aria-hidden="true"><img class="ai-agent-head-photo" width="240" height="321" decoding="async" src="' + photo + '" alt=""></span>' +
      '<span class="ai-agent-head-text"><strong>রাফির এজেন্ট</strong><small><span class="ai-agent-online-dot" aria-hidden="true"></span>এখন অনলাইনে আছে</small></span>' +
      '<button type="button" class="ai-agent-delete" aria-label="Delete chat / চ্যাট মুছুন" title="Delete chat / চ্যাট মুছুন"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m3 0-1 13a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1L6 7M10 11v6M14 11v6"/></svg></button>' +
      '<button type="button" class="ai-agent-close" aria-label="Close AI Agent chat">×</button></header>' +
      '<div class="ai-agent-confirm" hidden><span>সব কথা মুছে যাবে? / Delete all chat?</span>' +
      '<button type="button" class="ai-agent-confirm-yes">হ্যাঁ, মুছুন</button>' +
      '<button type="button" class="ai-agent-confirm-no">না</button></div>' +
      '<div class="ai-agent-messages" aria-live="polite"></div>' +
      '<div class="ai-agent-chips">' +
        ["Who is Rafi? / রাফি কে?", "Skills / দক্ষতা", "Education / শিক্ষা", "Projects / প্রজেক্ট", "Experience / অভিজ্ঞতা", "Hire / Contact", "CV Download", "Where is he from? / ঠিকানা", "Typing speed", "Design work / Behance", "Certificate", "References", "Phone / WhatsApp", "Email", "Socials", "Gallery / ছবি", "Videos / ভিডিও"].map(function (t) {
          return '<button type="button" class="ai-agent-chip" data-q="' + t + '">' + t + "</button>";
        }).join("") +
      "</div>" +
      '<form class="ai-agent-form"><input type="text" class="ai-agent-input" placeholder="আপনার প্রশ্ন লিখুন..." aria-label="Type your question" autocomplete="off">' +
      '<button type="button" class="ai-agent-mic" aria-label="Speak your question (microphone)" title="Speak / বলুন"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button>' +
      '<button type="submit" class="ai-agent-send" aria-label="Send"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 3 10.5 13.5M21 3l-6.8 18-3.7-7.5L3 9.8z"/></svg></button></form>' +
    "</section>";
  document.body.appendChild(root);

  var btn = root.querySelector(".ai-agent-button");
  var panel = root.querySelector(".ai-agent-panel");
  var msgs = root.querySelector(".ai-agent-messages");
  var input = root.querySelector(".ai-agent-input");
  var greeted = false;

  /* Persistent chat history (localStorage), like modern agents */
  var STORE_KEY = "rafi-ai-agent-chat-v1";
  var MAX_MSGS = 100;
  var history = [];
  function loadHistory() {
    try {
      var raw = window.localStorage.getItem(STORE_KEY);
      if (!raw) return [];
      var arr = JSON.parse(raw);
      if (!Array.isArray(arr)) return [];
      return arr.filter(function (m) {
        return m && (m.who === "user" || m.who === "bot") && typeof m.text === "string";
      }).slice(-MAX_MSGS);
    } catch (err) { return []; }
  }
  function saveHistory() {
    try { window.localStorage.setItem(STORE_KEY, JSON.stringify(history.slice(-MAX_MSGS))); }
    catch (err) { /* storage full/blocked: chat still works for this visit */ }
  }
  function renderMsg(text, who, ts) {
    var d = document.createElement("div");
    d.className = "ai-agent-msg ai-agent-msg-" + who;
    if (ts) d.title = new Date(ts).toLocaleString();
    d.innerHTML = linkify(text);
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
  }
  function addMsg(text, who) {
    var ts = Date.now();
    renderMsg(text, who, ts);
    history.push({ who: who, text: text, ts: ts });
    if (history.length > MAX_MSGS) {
      history = history.slice(-MAX_MSGS);
      while (msgs.children.length > MAX_MSGS) msgs.removeChild(msgs.firstChild);
    }
    saveHistory();
  }
  /* Restore previous conversation on load / page change */
  history = loadHistory();
  history.forEach(function (m) { renderMsg(m.text, m.who, m.ts); });
  greeted = history.length > 0;
  function ask(q) {
    if (!q.trim()) return;
    addMsg(q, "user");
    var typing = document.createElement("div");
    typing.className = "ai-agent-msg ai-agent-msg-bot ai-agent-typing";
    typing.innerHTML = "<i></i><i></i><i></i>";
    msgs.appendChild(typing);
    msgs.scrollTop = msgs.scrollHeight;
    setTimeout(function () { typing.remove(); addMsg(answer(q), "bot"); }, 650);
  }
  function isOpen() { return !panel.hidden && panel.style.display !== "none"; }
  function toggle(open) {
    var willOpen = typeof open === "boolean" ? open : !isOpen();
    panel.hidden = !willOpen;
    panel.classList.toggle("ai-agent-hidden", !willOpen);
    panel.classList.toggle("open", willOpen);
    /* Inline !important display so no stylesheet/cached CSS can keep it visible */
    panel.style.setProperty("display", willOpen ? "flex" : "none", "important");
    if (!willOpen) panel.style.setProperty("visibility", "hidden", "important");
    else panel.style.removeProperty("visibility");
    btn.setAttribute("aria-expanded", String(willOpen));
    btn.setAttribute("aria-label", willOpen ? "Close AI Agent chat" : "Open AI Agent chat");
    root.classList.toggle("ai-agent-open", willOpen);
    if (!willOpen && listening && recognition) { try { recognition.stop(); } catch (err) {} }
    if (willOpen && !greeted) { greeted = true; addMsg(INFO.greeting, "bot"); }
    if (willOpen) msgs.scrollTop = msgs.scrollHeight;
    if (willOpen) setTimeout(function () { input.focus(); }, 60);
  }
  /* Start firmly closed */
  toggle(false);
  btn.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    toggle();
  });
  var closeBtn = root.querySelector(".ai-agent-close");
  function closePanel(e) {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    toggle(false);
  }
  closeBtn.addEventListener("click", closePanel);
  closeBtn.addEventListener("touchend", closePanel, { passive: false });
  panel.addEventListener("click", function (e) { e.stopPropagation(); });
  var confirmBar = root.querySelector(".ai-agent-confirm");
  root.querySelector(".ai-agent-delete").addEventListener("click", function (e) {
    e.preventDefault(); e.stopPropagation();
    confirmBar.hidden = !confirmBar.hidden;
  });
  root.querySelector(".ai-agent-confirm-no").addEventListener("click", function () {
    confirmBar.hidden = true;
  });
  root.querySelector(".ai-agent-confirm-yes").addEventListener("click", function () {
    history = [];
    try { window.localStorage.removeItem(STORE_KEY); } catch (err) {}
    msgs.innerHTML = "";
    confirmBar.hidden = true;
    greeted = true;
    addMsg(INFO.greeting, "bot");
    input.focus();
  });
  root.querySelectorAll(".ai-agent-chip").forEach(function (c) {
    c.addEventListener("click", function () { ask(c.dataset.q); });
  });
  root.querySelector(".ai-agent-form").addEventListener("submit", function (e) {
    e.preventDefault();
    ask(input.value);
    input.value = "";
  });
  document.addEventListener("keydown", function (e) {
    if ((e.key === "Escape" || e.key === "Esc") && isOpen()) {
      e.preventDefault();
      e.stopPropagation();
      toggle(false);
      btn.focus();
    }
  }, true);

  /* Microphone: Web Speech API, Bangla first */
  var micBtn = root.querySelector(".ai-agent-mic");
  var Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  var recognition = null, listening = false;
  function micStop() {
    listening = false;
    micBtn.classList.remove("ai-agent-mic-listening");
    micBtn.setAttribute("aria-pressed", "false");
  }
  micBtn.setAttribute("aria-pressed", "false");
  micBtn.addEventListener("click", function () {
    if (listening && recognition) { recognition.stop(); return; }
    if (!Recognition) {
      addMsg("দুঃখিত বস, এই ব্রাউজারে মাইক্রোফোনে কথা বলার সুবিধা নেই। Chrome ব্রাউজারে চেষ্টা করুন, অথবা লিখে জিজ্ঞেস করুন।", "bot");
      return;
    }
    if (!window.isSecureContext) {
      addMsg("মাইক্রোফোন চালু করতে HTTPS লাগবে বস। সাইটের https লিংক থেকে খুলে আবার চেষ্টা করুন।", "bot");
      return;
    }
    recognition = new Recognition();
    recognition.lang = "bn-BD";
    recognition.interimResults = true;
    recognition.continuous = false;
    recognition.maxAlternatives = 1;
    var finalText = "";
    recognition.onstart = function () {
      listening = true;
      micBtn.classList.add("ai-agent-mic-listening");
      micBtn.setAttribute("aria-pressed", "true");
      input.placeholder = "শুনছি… বলুন / Listening…";
    };
    recognition.onresult = function (e) {
      var interim = "";
      for (var i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) finalText += e.results[i][0].transcript;
        else interim += e.results[i][0].transcript;
      }
      input.value = (finalText + interim).trim();
    };
    recognition.onerror = function (e) {
      micStop();
      input.placeholder = "আপনার প্রশ্ন লিখুন...";
      if (e.error === "not-allowed" || e.error === "service-not-allowed") {
        addMsg("মাইক্রোফোনের অনুমতি পাইনি বস। ব্রাউজারের ঠিকানার পাশের তালা/সেটিংস থেকে Microphone Allow করে আবার চেষ্টা করুন।", "bot");
      } else if (e.error === "no-speech") {
        addMsg("কোনো কথা শুনতে পাইনি বস, আবার মাইক বাটনে চাপ দিয়ে বলুন।", "bot");
      } else if (e.error === "language-not-supported") {
        try { recognition.lang = "en-US"; recognition.start(); } catch (err) {}
      } else if (e.error !== "aborted") {
        addMsg("মাইক্রোফোনে সমস্যা হলো বস, আবার চেষ্টা করুন অথবা লিখে জিজ্ঞেস করুন।", "bot");
      }
    };
    recognition.onend = function () {
      micStop();
      input.placeholder = "আপনার প্রশ্ন লিখুন...";
      var q = input.value.trim();
      if (q) { ask(q); input.value = ""; }
    };
    try { recognition.start(); } catch (err) { micStop(); }
  });
})();
