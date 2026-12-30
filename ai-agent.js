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
    website: "This portfolio website was built by Rafi to present his education, skills, projects and CV. Pages: Home, About, Education, Skills, Projects, Gallery, CV / Resume, Contact.",
    cv: "View or download Rafi's CV here: /cv-resume/ — white page, print-ready, with Download CV PDF button.",
    contact: "Contact: WhatsApp / phone 01708341448, email engrrafi866@gmail.com, Rajshahi, Bangladesh. WhatsApp: https://wa.me/8801708341448 · Page: /contact/",
    phone: "Phone / WhatsApp number: 01708341448 (call or WhatsApp). https://wa.me/8801708341448",
    email: "Email: engrrafi866@gmail.com",
    location: "Rafi is in Rajshahi, Bangladesh. Map (Sun Child Care Academy) is in the site footer — open: https://www.google.com/maps/place/Sun+Child+Care+Academy/@24.1704424,88.8596126,17z/data=!3m1!4b1!4m6!3m5!1s0x39fc0159cab356cb:0xfa662a7f1462fde6!8m2!3d24.1704375!4d88.8621875!16s%2Fg%2F11pdby7433",
    socials: "Social profiles: LinkedIn https://www.linkedin.com/in/rafi-ahammed-ullas-ab794a434/ · Behance https://www.behance.net/rafi66 · GitHub https://github.com/engrrafi866-cyber · YouTube https://www.youtube.com/@rs-866 · WhatsApp https://wa.me/8801708341448",
    github: "GitHub: https://github.com/engrrafi866-cyber",
    linkedin: "LinkedIn: https://www.linkedin.com/in/rafi-ahammed-ullas-ab794a434/",
    youtube: "YouTube: https://www.youtube.com/@rs-866",
    gallery: "Photos and moments are in the gallery: /gallery/",
    certificate: "Volunteer at the 20th Apex Astro-Olympiad 2025 (Bangladesh Astronomical Association) — Certificate of Excellence in Volunteering is linked on his CV: /cv-resume/",
    references: "References (on CV): Abdur Rashid, Ex-Chief Instructor, Rajshahi Polytechnic Institute; Fazlul Huq, Instructor, Rajshahi Polytechnic Institute. Details: /cv-resume/",
    navigation: "Site pages: Home / · About /about/ · Education /about/#education · Skills /skills/ · Projects /projects/ · Gallery /gallery/ · CV /cv-resume/ · Contact /contact/",
    thanks: "You're welcome! আর কিছু জানতে চাইলে জিজ্ঞেস করুন, অথবা WhatsApp করুন: https://wa.me/8801708341448",
    fallback: "Sorry, I don't have that answer. Try asking about: name, job, education, skills, typing, projects, Behance, CV, contact, phone, email, location/map, socials, gallery, certificate, or hiring. Or message Rafi on WhatsApp: https://wa.me/8801708341448"
  };

  function answer(q) {
    q = (q || "").toLowerCase();
    if (/thank|dhonnobad|ধন্যবাদ|shukriya/.test(q)) return INFO.thanks;
    if (/hire|freelance|kaj dibo|job dibo|niog|নিয়োগ|কাজ দিব|হায়ার/.test(q)) return INFO.hire;
    if (/certificate|volunteer|apex|olympiad|সার্টিফিকেট|ভলান্টিয়ার/.test(q)) return INFO.certificate;
    if (/reference|referee|abdur|fazlul|রেফারেন্স/.test(q)) return INFO.references;
    if (/behance|বিহ্যান্স/.test(q)) return INFO.behance;
    if (/github|গিটহাব/.test(q)) return INFO.github;
    if (/linkedin|লিংকডইন/.test(q)) return INFO.linkedin;
    if (/youtube|ইউটিউব/.test(q)) return INFO.youtube;
    if (/social|facebook|profile|সোশ্যাল|প্রোফাইল/.test(q)) return INFO.socials;
    if (/colab|bdset|ai coding|কোল্যাব/.test(q)) return INFO.colab;
    if (/typing|wpm|টাইপিং|টাইপ/.test(q)) return INFO.typing;
    if (/photoshop|illustrator|graphic|design|ডিজাইন|গ্রাফিক/.test(q)) return INFO.design;
    if (/python|programming|c language|code|coding|প্রোগ্রামিং|কোডিং/.test(q)) return INFO.programming;
    if (/office|word|excel|powerpoint|ms office|অফিস/.test(q)) return INFO.office;
    if (/skill|dokkhota|parar|ki ki pare|দক্ষতা|স্কিল|কি কি পারে/.test(q)) return INFO.skills;
    if (/diploma|polytechnic|ডিপ্লোমা|পলিটেকনিক/.test(q)) return INFO.diploma;
    if (/ssc|s\.s\.c|school|এসএসসি|স্কুল/.test(q)) return INFO.ssc;
    if (/university|nbiu|bsc|cse|batch|বিশ্ববিদ্যালয়|ব্যাচ/.test(q)) return INFO.university;
    if (/education|study|porashona|cgpa|gpa|result|শিক্ষা|পড়াশোনা|রেজাল্ট/.test(q)) return INFO.education;
    if (/project|portfolio|website|site|প্রজেক্ট|ওয়েবসাইট|সাইট/.test(q)) return INFO.projects;
    if (/cv|resume|download|সিভি|রেজুমে|ডাউনলোড/.test(q)) return INFO.cv;
    if (/whatsapp|phone|call|number|mobile|jogajog|ফোন|নম্বর|যোগাযোগ|কল/.test(q)) return INFO.phone;
    if (/email|mail|gmail|ইমেইল|মেইল/.test(q)) return INFO.email;
    if (/contact|যোগাযোগ/.test(q)) return INFO.contact;
    if (/gallery|photo|picture|chobi|ছবি|গ্যালারি/.test(q)) return INFO.gallery;
    if (/location|map|address|where|thikana|kothay|rajshahi|sun child|ঠিকানা|কোথায়|ম্যাপ|রাজশাহী|থাকে/.test(q)) return INFO.location;
    if (/page|menu|navigate|kivabe|কীভাবে|পেজ/.test(q)) return INFO.navigation;
    if (/job|work|operator|chakri|pesha|চাকরি|পেশা|কাজ করে/.test(q)) return INFO.job;
    if (/nam ki|name|ke tumi|who|porichoy|নাম|কে|পরিচয়/.test(q)) return INFO.name;
    if (/about|সম্পর্কে/.test(q)) return INFO.about;
    if (/hi|hello|hey|assalamu|salam|হাই|হ্যালো|সালাম/.test(q)) return INFO.greeting;
    return INFO.fallback;
  }

  function linkify(text) {
    return text
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/(https:\/\/[^\s]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>')
      .replace(/(^|[\s:])(\/[a-z][a-z0-9\-\/#]*)/g, '$1<a href="$2">$2</a>');
  }

  var scriptEl = document.currentScript;
  var base = scriptEl && scriptEl.src ? scriptEl.src.replace(/\/ai-agent\.js.*$/, "") : "";
  var photo = base + "/cv-profile-photo.jpg";
  var root = document.createElement("div");
  root.className = "ai-agent-root";
  root.innerHTML =
    '<button type="button" class="ai-agent-button" aria-label="Open AI Agent chat" aria-expanded="false">' +
      '<img class="ai-agent-photo" src="' + photo + '" alt="" aria-hidden="true">' +
      '<span class="ai-agent-robot-badge" aria-hidden="true"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 8V4M8 4h8"/><circle cx="9" cy="13.5" r="1" fill="currentColor"/><circle cx="15" cy="13.5" r="1" fill="currentColor"/><path d="M9.5 16.5h5"/></svg></span>' +
      '<span class="ai-agent-dot" aria-hidden="true"></span></button>' +
    '<section class="ai-agent-panel" role="dialog" aria-label="AI Agent chat" hidden>' +
      '<header class="ai-agent-head"><span class="ai-agent-head-icon" aria-hidden="true"><img class="ai-agent-head-photo" src="' + photo + '" alt=""></span>' +
      '<span class="ai-agent-head-text"><strong>AI Agent</strong><small>Ask about Rafi</small></span>' +
      '<button type="button" class="ai-agent-close" aria-label="Close AI Agent chat">×</button></header>' +
      '<div class="ai-agent-messages" aria-live="polite"></div>' +
      '<div class="ai-agent-chips">' +
        ["Who is Rafi?", "Job", "Education", "Skills", "Typing speed", "Projects", "Behance", "CV", "Contact", "Phone", "Email", "Location / Map", "Socials", "Gallery", "Certificate", "Hire Rafi"].map(function (t) {
          return '<button type="button" class="ai-agent-chip" data-q="' + t + '">' + t + "</button>";
        }).join("") +
      "</div>" +
      '<form class="ai-agent-form"><input type="text" class="ai-agent-input" placeholder="Type or speak your question…" aria-label="Type your question" autocomplete="off">' +
      '<button type="button" class="ai-agent-mic" aria-label="Speak your question (microphone)" title="Speak / বলুন"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button>' +
      '<button type="submit" class="ai-agent-send" aria-label="Send"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 3 10.5 13.5M21 3l-6.8 18-3.7-7.5L3 9.8z"/></svg></button></form>' +
    "</section>";
  document.body.appendChild(root);

  var btn = root.querySelector(".ai-agent-button");
  var panel = root.querySelector(".ai-agent-panel");
  var msgs = root.querySelector(".ai-agent-messages");
  var input = root.querySelector(".ai-agent-input");
  var greeted = false;

  function addMsg(text, who) {
    var d = document.createElement("div");
    d.className = "ai-agent-msg ai-agent-msg-" + who;
    d.innerHTML = linkify(text);
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
  }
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
  function toggle(open) {
    var willOpen = typeof open === "boolean" ? open : panel.hidden;
    panel.hidden = !willOpen;
    btn.setAttribute("aria-expanded", String(willOpen));
    root.classList.toggle("ai-agent-open", willOpen);
    if (willOpen && !greeted) { greeted = true; addMsg(INFO.greeting, "bot"); }
    if (willOpen) setTimeout(function () { input.focus(); }, 60);
  }
  btn.addEventListener("click", function () { toggle(); });
  root.querySelector(".ai-agent-close").addEventListener("click", function () { toggle(false); });
  root.querySelectorAll(".ai-agent-chip").forEach(function (c) {
    c.addEventListener("click", function () { ask(c.dataset.q); });
  });
  root.querySelector(".ai-agent-form").addEventListener("submit", function (e) {
    e.preventDefault();
    ask(input.value);
    input.value = "";
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !panel.hidden) toggle(false);
  });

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
      input.placeholder = "Type or speak your question…";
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
      input.placeholder = "Type or speak your question…";
      var q = input.value.trim();
      if (q) { ask(q); input.value = ""; }
    };
    try { recognition.start(); } catch (err) { micStop(); }
  });
})();
