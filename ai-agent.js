/* AI Agent widget — answers from Rafi's real info only. No photo avatar. */
(function () {
  if (window.__rafiAiAgent) return;
  window.__rafiAiAgent = true;

  var INFO = {
    greeting: "Hi! I'm Rafi's AI agent. Ask me about his skills, education, projects, CV, contact or location — or tap a topic below. বাংলায়ও জিজ্ঞেস করতে পারেন।",
    skills: "Rafi's skills: Computer Operation, MS Word · Excel · PowerPoint, Bangla & English typing (30 WPM), Adobe Photoshop & Illustrator, IT Support, Python & C (Beginner), and AI-assisted workflows. Details: /skills/",
    education: "Education: BSc in Engineering, Department of CSE, Batch 28, North Bengal International University (NBIU), Rajshahi (2024–present). Diploma in Computer Technology, Rajshahi Polytechnic Institute, CGPA 3.32/4.00. S.S.C. Vocational, GPA 4.93/5.00. Details: /about/#education",
    projects: "Projects: Graphic Design (Behance), AI Coding in Google Colab (three-month attachment at BDSET, Hi-Tech Park, Rajshahi), and this Portfolio website. Details: /projects/",
    contact: "Contact Rafi: WhatsApp / phone 01708341448, email engrrafi866@gmail.com, Rajshahi, Bangladesh. WhatsApp: https://wa.me/8801708341448 · More: /contact/",
    cv: "You can view and download Rafi's full CV here: /cv-resume/",
    about: "Rafi Ahammed Ullas is a Computer Operator studying BSc in Engineering, Department of CSE, Batch 28, North Bengal International University (NBIU), Rajshahi, Bangladesh. He is open to Computer Operator opportunities. More: /about/",
    gallery: "See Rafi's photos and moments in the gallery: /gallery/",
    location: "Rafi is in Rajshahi, Bangladesh. Location map (Sun Child Care Academy) is in the footer of this site — open it here: https://www.google.com/maps/place/Sun+Child+Care+Academy/@24.1704424,88.8596126,17z/data=!3m1!4b1!4m6!3m5!1s0x39fc0159cab356cb:0xfa662a7f1462fde6!8m2!3d24.1704375!4d88.8621875!16s%2Fg%2F11pdby7433",
    fallback: "I can help with Rafi's skills, education, projects, CV, gallery and contact. Try one of the topics below, or message him on WhatsApp: https://wa.me/8801708341448"
  };

  function answer(q) {
    q = (q || "").toLowerCase();
    if (/skill|office|typing|photoshop|illustrator|python|computer operation|it support|দক্ষতা|স্কিল/.test(q)) return INFO.skills;
    if (/education|study|bsc|cse|diploma|ssc|cgpa|gpa|university|nbiu|batch|শিক্ষা|পড়া/.test(q)) return INFO.education;
    if (/project|behance|colab|graphic|portfolio|প্রজেক্ট|কাজ/.test(q)) return INFO.projects;
    if (/contact|whatsapp|phone|email|call|number|যোগাযোগ|ফোন|নম্বর/.test(q)) return INFO.contact;
    if (/cv|resume|রেজুমে|সিভি/.test(q)) return INFO.cv;
    if (/gallery|photo|picture|ছবি|গ্যালারি/.test(q)) return INFO.gallery;
    if (/location|map|address|where|rajshahi|sun child|ঠিকানা|কোথায়|ম্যাপ|রাজশাহী/.test(q)) return INFO.location;
    if (/about|who|rafi|name|job|work|opportunit|কে|নাম|চাকরি/.test(q)) return INFO.about;
    if (/hi|hello|hey|assalamu|হাই|হ্যালো/.test(q)) return INFO.greeting;
    return INFO.fallback;
  }

  function linkify(text) {
    return text
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/(https:\/\/[^\s]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>')
      .replace(/(^|[\s:])(\/[a-z][a-z0-9\-\/#]*)/g, '$1<a href="$2">$2</a>');
  }

  var root = document.createElement("div");
  root.className = "ai-agent-root";
  root.innerHTML =
    '<button type="button" class="ai-agent-button" aria-label="Open AI Agent chat" aria-expanded="false">' +
      '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 8V4M8 4h8"/><circle cx="9" cy="13.5" r="1" fill="currentColor"/><circle cx="15" cy="13.5" r="1" fill="currentColor"/><path d="M9.5 16.5h5"/></svg>' +
      '<span class="ai-agent-dot" aria-hidden="true"></span></button>' +
    '<section class="ai-agent-panel" role="dialog" aria-label="AI Agent chat" hidden>' +
      '<header class="ai-agent-head"><span class="ai-agent-head-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="8.5" width="16" height="11" rx="3"/><path d="M12 8.5V4.5M8.5 4.5h7"/><circle cx="9" cy="13.5" r=".6" fill="currentColor"/><circle cx="15" cy="13.5" r=".6" fill="currentColor"/><path d="M9.5 16.8h5"/></svg></span>' +
      '<span class="ai-agent-head-text"><strong>AI Agent</strong><small>Ask about Rafi</small></span>' +
      '<button type="button" class="ai-agent-close" aria-label="Close AI Agent chat">×</button></header>' +
      '<div class="ai-agent-messages" aria-live="polite"></div>' +
      '<div class="ai-agent-chips">' +
        ["Skills", "Education", "Projects", "Contact", "CV", "Location"].map(function (t) {
          return '<button type="button" class="ai-agent-chip" data-q="' + t + '">' + t + "</button>";
        }).join("") +
      "</div>" +
      '<form class="ai-agent-form"><input type="text" class="ai-agent-input" placeholder="Type your question…" aria-label="Type your question" autocomplete="off">' +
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
    setTimeout(function () { addMsg(answer(q), "bot"); }, 250);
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
})();
