(function(){
"use strict";
var script=document.currentScript;
var base=script?script.src.replace(/\/ai-agent\.js.*$/,""):"";
var avatar=base+"/cv-profile-photo.jpg";
var WA="https://wa.me/8801708341448",MAIL="mailto:engrrafi866@gmail.com";
var LI="https://www.linkedin.com/in/rafi-ahammed-ullas-ab794a434/",BE="https://www.behance.net/rafi66",YT="https://www.youtube.com/@rs-866";
var NBIU_HOME="https://www.nbiu.edu.bd/";
var NBIU="https://www.nbiu.edu.bd/prospectivestudents/admission-form.html";
var NBIU_LINK='<a class="nbiu-link" href="'+NBIU_HOME+'" target="_blank" rel="noopener noreferrer">North Bengal International University (NBIU)</a>';
function page(p){return base+p;}
/* Button helpers: every answer is 1-2 short lines + action buttons.
   No raw URLs, emails or phone numbers as plain text. */
function B(icon,label,href,ext){return{icon:icon,label:label,href:href,ext:!!ext};}
function Q(icon,label,ask){return{icon:icon,label:label,ask:ask};}
var bWA=B("💬","WhatsApp করুন",WA,true),
    bMail=B("✉️","ইমেইল করুন",MAIL),
    bContact=B("📇","Contact পেজ",page("/contact/")),
    bAbout=B("👤","About দেখুন",page("/about/")),
    bSkills=B("🛠️","Skills দেখুন",page("/skills/")),
    bEdu=B("🎓","Education দেখুন",page("/education/")),
    bProj=B("💼","Projects দেখুন",page("/projects/")),
    bBehance=B("🎨","Behance",BE,true),
    bGallery=B("🖼️","Gallery দেখুন",page("/gallery/")),
    bCV=B("📄","CV দেখুন",page("/cv-resume/")),
    bCVdl=B("⬇️","CV ডাউনলোড",page("/rafi-ahammed-ullas-cv.pdf")),
    bLI=B("in","LinkedIn",LI,true),
    bYT=B("▶️","YouTube",YT,true),
    bNbiu=B("🎓","NBIU ওয়েবসাইট",NBIU_HOME,true);
function btns(list){
  if(!list||!list.length)return"";
  return '<span class="ai-actions">'+list.map(function(b){
    var inner='<span class="ai-action-icon">'+b.icon+'</span>'+b.label;
    if(b.ask)return '<button type="button" class="ai-action" data-ask="'+b.ask+'">'+inner+"</button>";
    var ext=b.ext?' target="_blank" rel="noopener"':"";
    var dl=b.href.indexOf(".pdf")>-1?' download="Rafi-Ahammed-Ullas-CV.pdf"':"";
    return '<a class="ai-action" href="'+b.href+'"'+ext+dl+">"+inner+"</a>";
  }).join("")+"</span>";
}
function ans(text,list){return text+btns(list);}

var ANSWERS=[
{keys:["কোথায় পড়াশোনা","কোথায় পড়াশোনা","কোথায় পড়ে","কোথায় পড়েন","কোথায় পড়ছ","কোথায় পড়তেছে","পড়াশোনা কোথায়","পড়াশোনা কোথায়","কোন বিশ্ববিদ্যালয়","কোন ইউনিভার্সিটি","কোন ভার্সিটি","kothay porasona","kothai porasona","kothay porashona","kothay pore","kothay poren","porasona kothay","where studying","where does rafi study","where does he study","where study","which university","kon university","kon varsity","university te pore","varsity te pore","ভার্সিটিতে পড়ে","বিশ্ববিদ্যালয়ে পড়ে","nbiu te pore","nbiu-তে পড়ে","nbiu te porasona"],
 text:"রাফি পড়াশোনা করছেন "+NBIU_LINK+"-তে 🎓<br>BSc in Engineering, Department of CSE, Batch 28",
 btns:[bNbiu,bEdu,bCV]},
{keys:["সালাম","আসসালামু","hello","hi ","হ্যালো","হাই"],
 text:"ওয়ালাইকুমুস সালাম! 😊 কী জানতে চান?",
 btns:[Q("👤","রাফি কে?","রাফি কে?"),Q("🛠️","স্কিল","তার স্কিল কী কী?"),bCV,bWA]},
{keys:["ধন্যবাদ","thank"],
 text:"আপনাকেও ধন্যবাদ! 😊",
 btns:[bWA,bContact]},
{keys:["যোগাযোগ","contact","email","ইমেইল","whatsapp","হোয়াটসঅ্যাপ","phone","ফোন","নম্বর","number","কল"],
 text:"রাফির সঙ্গে যোগাযোগ করুন 👇",
 btns:[bWA,bMail,bContact]},
{keys:["চাকরি","job","hire","available","কাজের সুযোগ","opportunit","নিয়োগ"],
 text:"হ্যাঁ, রাফি Computer Operator পদের জন্য available ✅",
 btns:[bWA,bMail,bCV]},
{keys:["cv","resume","সিভি","রেজুমে"],
 text:"রাফির CV তৈরি আছে 👇",
 btns:[bCV,bCVdl]},
{keys:["admission","ভর্তি","nbiu","notice","নোটিশ","waiver","ছাড়"],
 text:'<a class="nbiu-link" href="'+NBIU_HOME+'" target="_blank" rel="noopener noreferrer">NBIU</a> Spring 2027 ভর্তি চলছে — SSC/HSC ফলে সর্বোচ্চ 100% tuition waiver 🎓',
 btns:[B("🎓","ভর্তির ফর্ম",NBIU,true),bWA,bContact]},
{keys:["social","সোশ্যাল","linkedin","behance","youtube","লিংকডইন"],
 text:"রাফির প্রোফাইলগুলো 👇",
 btns:[bLI,bBehance,bYT]},
{keys:["গ্যালারি","gallery","ছবি","photo"],
 text:"রাফির ছবি দেখুন 👇",
 btns:[bGallery]},
{keys:["প্রজেক্ট","project","কাজ দেখা","portfolio website"],
 text:"প্রধান কাজ: Portfolio Website, Graphic Design ও Colab AI প্রজেক্ট 💼",
 btns:[bProj,bBehance]},
{keys:["শিক্ষা","education","gpa","cgpa","university","বিশ্ববিদ্যালয়","diploma","ডিপ্লোমা","ssc","পড়াশোনা","student","ছাত্র","batch","bsc","department"],
 text:"BSc in Engineering, Department of CSE, Batch 28, "+NBIU_LINK+" 🎓<br>SSC GPA 4.93, Diploma CGPA 3.32",
 btns:[bNbiu,bEdu,bCV]},
{keys:["স্কিল","skill","দক্ষতা","typing","টাইপিং","photoshop","illustrator","office","excel","word","powerpoint","python","design","ডিজাইন","colab"],
 text:"Office, Photoshop/Illustrator, IT Support — টাইপিং 30 WPM 🛠️",
 btns:[bSkills,bProj]},
{keys:["অভিজ্ঞতা","experience","attachment","bdset","training"],
 text:"BDSET Hi-Tech Park-এ ৩ মাসের attachment-এ Colab AI নিয়ে কাজ করেছেন ✅",
 btns:[bAbout,bCV]},
{keys:["ঠিকানা","location","রাজশাহী","rajshahi","কোথায় থাকে","address"],
 text:"রাফি রাজশাহী, বাংলাদেশে থাকেন 📍",
 btns:[bContact,bWA]},
{keys:["কে","পরিচয়","about","who","নাম","রাফি সম্পর্কে"],
 text:"Rafi Ahammed Ullas — Computer Operator, BSc in Engineering, Department of CSE, Batch 28, "+NBIU_LINK+" 👤",
 btns:[bAbout,bNbiu,bWA]}
];
var FALLBACK={text:"দুঃখিত, এটা জানা নেই 🙏 এগুলো দেখুন 👇",
 btns:[Q("👤","রাফি কে?","রাফি কে?"),Q("🛠️","স্কিল","তার স্কিল কী কী?"),bCV,bWA]};
var CHIPS=["রাফি কে?","কোথায় পড়াশোনা করছে?","তার স্কিল কী কী?","শিক্ষাগত যোগ্যতা কী?","প্রজেক্টগুলো দেখাও","CV কোথায় পাবো?","যোগাযোগ করব কীভাবে?","চাকরির জন্য available কিনা?"];
var GREET=ans("আসসালামু আলাইকুম! 👋 আমি রাফির এআই এজেন্ট। কী জানতে চান?",[bCV,bWA]);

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
'<button class="ai-agent-iconbtn" data-act="attach" aria-label="ছবি যোগ করুন" style="background:#0d1f3c">🖼</button>'+
'<input type="file" accept="image/*" hidden>'+
'<input type="text" placeholder="আপনার প্রশ্ন লিখুন..." aria-label="আপনার প্রশ্ন লিখুন">'+
'<button class="ai-agent-iconbtn" data-act="mic" aria-label="ভয়েসে বলুন" style="background:#0d1f3c">🎤</button>'+
'<button class="ai-agent-iconbtn ai-send" data-act="send" aria-label="পাঠান">➤</button></div>';
document.body.appendChild(launcher);document.body.appendChild(panel);

var msgs=panel.querySelector(".ai-agent-msgs"),input=panel.querySelector('input[type=text]'),file=panel.querySelector('input[type=file]');
var history=[];
try{history=JSON.parse(sessionStorage.getItem("rafi-ai-chat-v2")||"[]");}catch(e){history=[];}
function save(){try{sessionStorage.setItem("rafi-ai-chat-v2",JSON.stringify(history.slice(-40)));}catch(e){}}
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
      if(s.indexOf(ANSWERS[i].keys[j])>-1)return ans(ANSWERS[i].text,ANSWERS[i].btns);
    }
  }
  return ans(FALLBACK.text,FALLBACK.btns);
}
function reply(html){
  var t=bubble("bot",'<span class="ai-typing"><i></i><i></i><i></i></span>');
  setTimeout(function(){
    t.innerHTML=html;history.push({who:"bot",html:html});save();
    msgs.scrollTop=msgs.scrollHeight;
  },650);
}
function ask(q){
  q=(q||"").trim();if(!q)return;
  var safe=q.replace(/&/g,"&amp;").replace(/</g,"&lt;");
  bubble("user",safe);history.push({who:"user",html:safe});save();
  reply(answer(q));
}
msgs.addEventListener("click",function(e){
  var b=e.target.closest?e.target.closest("[data-ask]"):null;
  if(b)ask(b.getAttribute("data-ask"));
});
function open(){panel.classList.add("open");launcher.style.display="none";render();setTimeout(function(){input.focus();},60);}
function close(){panel.classList.remove("open");launcher.style.display="";}
/* Draggable launcher: drag anywhere, click opens */
(function(){
 var KEY="rafi-ai-pos",dragging=false,moved=false,sx=0,sy=0,ox=0,oy=0;
 function clamp(x,y){var w=launcher.offsetWidth||64,h=launcher.offsetHeight||64;return{x:Math.max(4,Math.min(x,window.innerWidth-w-4)),y:Math.max(4,Math.min(y,window.innerHeight-h-4))};}
 function place(x,y){var c=clamp(x,y);launcher.style.left=c.x+"px";launcher.style.top=c.y+"px";launcher.style.right="auto";launcher.style.bottom="auto";return c;}
 try{var saved=JSON.parse(localStorage.getItem(KEY)||"null");if(saved)place(saved.x,saved.y);}catch(e){}
 launcher.addEventListener("pointerdown",function(e){dragging=true;moved=false;sx=e.clientX;sy=e.clientY;var r=launcher.getBoundingClientRect();ox=r.left;oy=r.top;launcher.setPointerCapture(e.pointerId);launcher.style.animation="none";});
 launcher.addEventListener("pointermove",function(e){if(!dragging)return;var dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)+Math.abs(dy)>6)moved=true;if(moved)place(ox+dx,oy+dy);});
 function end(e){if(!dragging)return;dragging=false;if(moved){var r=launcher.getBoundingClientRect();try{localStorage.setItem(KEY,JSON.stringify({x:r.left,y:r.top}));}catch(err){}setTimeout(function(){moved=false;},50);}}
 launcher.addEventListener("pointerup",end);launcher.addEventListener("pointercancel",end);
 window.addEventListener("resize",function(){var r=launcher.getBoundingClientRect();if(launcher.style.left)place(r.left,r.top);});
 launcher.onclick=function(){if(!moved)open();};
})();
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
  reply(ans("ছবি পেয়েছি 📷 আমি ছবি দেখতে পারি না — রাফিকে পাঠান 👇",[bWA]));
  file.value="";
};
panel.querySelector('[data-act=mic]').onclick=function(){
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){reply(ans("এই ব্রাউজারে ভয়েস চলবে না 🎤 লিখে প্রশ্ন করুন।",[bWA]));return;}
  var r=new SR();r.lang="bn-BD";r.interimResults=false;
  r.onresult=function(e){var q=e.results[0][0].transcript;input.value=q;ask(q);input.value="";};
  r.onerror=function(){reply(ans("ভয়েস শোনা যায়নি 🎤 আবার চেষ্টা করুন।",[bWA]));};
  r.start();
};
})();
