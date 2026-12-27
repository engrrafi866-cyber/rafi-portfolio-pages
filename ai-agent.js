(function(){
"use strict";
var script=document.currentScript;
var base=script?script.src.replace(/\/ai-agent\.js.*$/,""):"";
var avatar=base+"/cv-profile-photo.jpg";
var WA="https://wa.me/8801708341448",EMAIL="engrrafi866@gmail.com";
function link(p,label){return '<a href="'+base+p+'">'+label+"</a>";}
var ANSWERS=[
{keys:["সালাম","আসসালামু","hello","hi ","হ্যালো","হাই"],text:"ওয়ালাইকুমুস সালাম! 😊 আমি রাফির এআই এজেন্ট। রাফির পরিচয়, স্কিল, শিক্ষা, প্রজেক্ট, CV বা যোগাযোগ — যেকোনো কিছু জিজ্ঞেস করুন।"},
{keys:["ধন্যবাদ","thank"],text:"আপনাকেও ধন্যবাদ! 😊 আর কিছু জানতে চাইলে জিজ্ঞেস করুন, অথবা সরাসরি রাফির সঙ্গে যোগাযোগ করুন WhatsApp-এ: "+WA},
{keys:["কে","পরিচয়","about","who","নাম","রাফি সম্পর্কে"],text:"রাফি আহম্মেদ উল্লাস (Rafi Ahammed Ullas) একজন Computer Operator এবং North Bengal International University (NBIU)-এর CSE শিক্ষার্থী। তিনি রাজশাহী, বাংলাদেশে থাকেন। প্রযুক্তি, ক্রিয়েটিভ কাজ আর নতুন কিছু শেখায় তার আগ্রহ।\n\nবিস্তারিত: "+link("/about/","About পেজ")},
{keys:["স্কিল","skill","দক্ষতা","typing","টাইপিং","photoshop","illustrator","office","excel","word","powerpoint","python","design","ডিজাইন","colab"],text:"রাফির প্রধান স্কিল:\n• Computer Operation ও IT Support\n• Microsoft Word, Excel, PowerPoint\n• Adobe Photoshop ও Illustrator (Graphic Design)\n• বাংলা ও ইংরেজি টাইপিং — দুটোতেই 30 WPM\n• Python ও C (Beginner), Google Colab-এ AI coding\n\nসব স্কিল: "+link("/skills/","Skills পেজ")},
{keys:["শিক্ষা","education","gpa","cgpa","university","বিশ্ববিদ্যালয়","diploma","ডিপ্লোমা","ssc","পড়াশোনা","student","ছাত্র"],text:"রাফির শিক্ষাগত যোগ্যতা:\n• B.Sc. in CSE — North Bengal International University (NBIU), রাজশাহী (2024 — বর্তমান)\n• Diploma in Computer Technology — Rajshahi Polytechnic Institute, CGPA 3.32/4.00\n• S.S.C. Vocational (Computer & Information Technology) — Jotraghab Bilateral High School, GPA 4.93/5.00"},
{keys:["প্রজেক্ট","project","কাজ দেখা","portfolio website"],text:"রাফির প্রজেক্টসমূহ:\n• Portfolio Website — নিজের শিক্ষা, স্কিল ও প্রজেক্ট তুলে ধরার responsive ওয়েবসাইট\n• Graphic Design — Photoshop ও Illustrator দিয়ে কাজ (Behance-এ দেখা যাবে)\n• AI Coding in Google Colab — BDSET, Hi-Tech Park রাজশাহীতে তিন মাসের attachment-এ কাজ\n\nসব প্রজেক্ট: "+link("/projects/","Projects পেজ")},
{keys:["গ্যালারি","gallery","ছবি","photo"],text:"রাফির ছবির গ্যালারি এখানে দেখতে পারবেন: "+link("/gallery/","Gallery পেজ")},
{keys:["cv","resume","সিভি","রেজুমে"],text:"রাফির CV এখানে পাবেন: "+link("/cv-resume/","CV / Resume পেজ")+" — সেখান থেকে PDF ডাউনলোডও করা যাবে।"},
{keys:["যোগাযোগ","contact","email","ইমেইল","whatsapp","হোয়াটসঅ্যাপ","phone","ফোন","নম্বর","number"],text:"রাফির সঙ্গে যোগাযোগের সবচেয়ে দ্রুত উপায় WhatsApp: 01708341448 ("+WA+")\nইমেইল: "+EMAIL+"\n\nআরো তথ্য: "+link("/contact/","Contact পেজ")},
{keys:["চাকরি","job","hire","available","কাজের সুযোগ","opportunit","নিয়োগ"],text:"হ্যাঁ! রাফি Computer Operator পদের সুযোগের জন্য available আছেন। কাজের বিষয়ে কথা বলতে WhatsApp করুন: "+WA+" অথবা ইমেইল করুন: "+EMAIL},
{keys:["ঠিকানা","location","রাজশাহী","rajshahi","কোথায় থাকে","address"],text:"রাফি রাজশাহী, বাংলাদেশে থাকেন।"},
{keys:["social","সোশ্যাল","linkedin","behance","youtube","লিংকডইন"],text:"রাফির সোশ্যাল প্রোফাইল:\n• LinkedIn: https://www.linkedin.com/in/rafi-ahammed-ullas-ab794a434/\n• Behance: https://www.behance.net/rafi66\n• YouTube: https://www.youtube.com/@rs-866"},
{keys:["admission","ভর্তি","nbiu","notice","নোটিশ","waiver","ছাড়"],text:"সাইটের নোটিশ অনুযায়ী: NBIU Spring 2027 admission open আছে। SSC ও HSC ফলাফলের ভিত্তিতে undergraduate শিক্ষার্থীরা দুই সেমিস্টারের জন্য সর্বোচ্চ 100% tuition fee waiver পেতে পারেন। বিস্তারিত: https://www.nbiu.edu.bd/prospectivestudents/admission-form.html"},
{keys:["অভিজ্ঞতা","experience","attachment","bdset","training"],text:"রাফির অভিজ্ঞতার মধ্যে আছে BDSET, Hi-Tech Park রাজশাহীতে তিন মাসের industrial attachment (2026), যেখানে তিনি Google Colab-এ AI coding নিয়ে কাজ করে ভালো ফল করেছেন। এছাড়া Graphic Design-এও তার কাজের অভিজ্ঞতা আছে।"}
];
var FALLBACK="দুঃখিত, এই প্রশ্নের উত্তর আমার কাছে নেই। 🙏 আপনি জিজ্ঞেস করতে পারেন: রাফির পরিচয়, স্কিল, শিক্ষা, প্রজেক্ট, CV, যোগাযোগ বা চাকরির availability সম্পর্কে। সরাসরি কথা বলতে WhatsApp করুন: "+WA;
var CHIPS=["রাফি কে?","তার স্কিল কী কী?","শিক্ষাগত যোগ্যতা কী?","প্রজেক্টগুলো দেখাও","CV কোথায় পাবো?","যোগাযোগ করব কীভাবে?","চাকরির জন্য available কিনা?"];
var GREET="আসসালামু আলাইকুম! 👋 আমি রাফির এআই এজেন্ট। রাফি সম্পর্কে যেকোনো প্রশ্ন করুন, সাথে সাথে উত্তর পাবেন।";

var launcher=document.createElement("button");
launcher.className="ai-agent-launcher";launcher.setAttribute("aria-label","রাফির এআই এজেন্টের সঙ্গে চ্যাট করুন");
launcher.innerHTML='<span class="ai-agent-bubble">•••</span><img src="'+avatar+'" alt="Rafi Ahammed Ullas"><span class="ai-agent-online"></span>';

var panel=document.createElement("section");
panel.className="ai-agent-panel";panel.setAttribute("role","dialog");panel.setAttribute("aria-label","রাফির এআই এজেন্ট চ্যাট");
panel.innerHTML=
'<div class="ai-agent-head"><img src="'+avatar+'" alt=""><div><h2>রাফির এআই এজেন্ট</h2><p><i></i>এখন অনলাইনে আছে</p></div><span class="sp"></span>'+
'<button class="ai-agent-iconbtn" data-act="clear" aria-label="চ্যাট মুছুন" title="চ্যাট মুছুন">🗑</button>'+
'<button class="ai-agent-iconbtn" data-act="close" aria-label="বন্ধ করুন" title="বন্ধ করুন">✕</button></div>'+
'<div class="ai-agent-msgs" aria-live="polite"></div>'+
'<div class="ai-agent-input">'+
'<button class="ai-agent-iconbtn" data-act="attach" aria-label="ছবি যোগ করুন" style="background:#14100a">🖼</button>'+
'<input type="file" accept="image/*" hidden>'+
'<input type="text" placeholder="আপনার প্রশ্ন লিখুন..." aria-label="আপনার প্রশ্ন লিখুন">'+
'<button class="ai-agent-iconbtn" data-act="mic" aria-label="ভয়েসে বলুন" style="background:#14100a">🎤</button>'+
'<button class="ai-agent-iconbtn ai-send" data-act="send" aria-label="পাঠান">➤</button></div>';
document.body.appendChild(launcher);document.body.appendChild(panel);

var msgs=panel.querySelector(".ai-agent-msgs"),input=panel.querySelector('input[type=text]'),file=panel.querySelector('input[type=file]');
var history=[];
try{history=JSON.parse(sessionStorage.getItem("rafi-ai-chat")||"[]");}catch(e){history=[];}
function save(){try{sessionStorage.setItem("rafi-ai-chat",JSON.stringify(history.slice(-40)));}catch(e){}}
function bubble(who,html){
  var d=document.createElement("div");d.className="ai-msg "+who;d.innerHTML=html;
  msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;return d;
}
function chips(){
  var wrap=document.createElement("div");wrap.className="ai-chips";
  CHIPS.forEach(function(q){
    var b=document.createElement("button");b.className="ai-chip";b.textContent=q;
    b.onclick=function(){wrap.remove();ask(q);};
    wrap.appendChild(b);
  });
  msgs.appendChild(wrap);msgs.scrollTop=msgs.scrollHeight;
}
function render(){
  msgs.innerHTML="";
  if(!history.length){bubble("bot",GREET);chips();return;}
  history.forEach(function(m){bubble(m.who,m.html);});
}
function answer(q){
  var s=" "+q.toLowerCase()+" ";
  for(var i=0;i<ANSWERS.length;i++){
    for(var j=0;j<ANSWERS[i].keys.length;j++){
      if(s.indexOf(ANSWERS[i].keys[j])>-1)return ANSWERS[i].text;
    }
  }
  return FALLBACK;
}
function ask(q){
  q=(q||"").trim();if(!q)return;
  var safe=q.replace(/&/g,"&amp;").replace(/</g,"&lt;");
  bubble("user",safe);history.push({who:"user",html:safe});save();
  var t=bubble("bot",'<span class="ai-typing"><i></i><i></i><i></i></span>');
  setTimeout(function(){
    var a=answer(q);t.innerHTML=a;history.push({who:"bot",html:a});save();
    msgs.scrollTop=msgs.scrollHeight;
  },650);
}
function open(){panel.classList.add("open");launcher.style.display="none";render();setTimeout(function(){input.focus();},60);}
function close(){panel.classList.remove("open");launcher.style.display="";}
launcher.onclick=open;
panel.querySelector('[data-act=close]').onclick=close;
panel.querySelector('[data-act=clear]').onclick=function(){history=[];save();render();};
panel.querySelector('[data-act=send]').onclick=function(){ask(input.value);input.value="";};
input.addEventListener("keydown",function(e){if(e.key==="Enter"){ask(input.value);input.value="";}});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&panel.classList.contains("open"))close();});
panel.querySelector('[data-act=attach]').onclick=function(){file.click();};
file.onchange=function(){
  var f=file.files&&file.files[0];if(!f)return;
  var url=URL.createObjectURL(f);
  bubble("user",'<img src="'+url+'" alt="আপলোড করা ছবি">');
  var t=bubble("bot",'<span class="ai-typing"><i></i><i></i><i></i></span>');
  setTimeout(function(){
    t.innerHTML="ছবিটি পেয়েছি! 📷 তবে আমি ছবি বিশ্লেষণ করতে পারি না। ছবিটি রাফিকে পাঠাতে WhatsApp করুন: "+WA+" — তিনি নিজে দেখে উত্তর দেবেন।";
    msgs.scrollTop=msgs.scrollHeight;
  },650);
  file.value="";
};
panel.querySelector('[data-act=mic]').onclick=function(){
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){bubble("bot","দুঃখিত, এই ব্রাউজারে ভয়েস ইনপুট সাপোর্ট করে না। 🎤 অনুগ্রহ করে লিখে প্রশ্ন করুন।");return;}
  var r=new SR();r.lang="bn-BD";r.interimResults=false;
  r.onresult=function(e){var q=e.results[0][0].transcript;input.value=q;ask(q);input.value="";};
  r.onerror=function(){bubble("bot","ভয়েস শোনা যায়নি। আবার চেষ্টা করুন বা লিখে প্রশ্ন করুন।");};
  r.start();
};
})();
