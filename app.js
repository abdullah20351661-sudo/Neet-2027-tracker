const syllabus={
Physics:{"Class 11":["Physical World","Units and Measurements","Motion in a Straight Line","Motion in a Plane","Laws of Motion","Work, Energy and Power","System of Particles and Rotational Motion","Gravitation","Mechanical Properties of Solids","Mechanical Properties of Fluids","Thermal Properties of Matter","Thermodynamics","Kinetic Theory","Oscillations","Waves"],"Class 12":["Electric Charges and Fields","Electrostatic Potential and Capacitance","Current Electricity","Moving Charges and Magnetism","Magnetism and Matter","Electromagnetic Induction","Alternating Current","Electromagnetic Waves","Ray Optics and Optical Instruments","Wave Optics","Dual Nature of Radiation and Matter","Atoms","Nuclei","Semiconductor Electronics"]},
Chemistry:{"Class 11":["Some Basic Concepts of Chemistry","Structure of Atom","Classification of Elements and Periodicity","Chemical Bonding and Molecular Structure","States of Matter","Thermodynamics","Equilibrium","Redox Reactions","Hydrogen","The s-Block Elements","The p-Block Elements","Organic Chemistry: Basic Principles","Hydrocarbons","Environmental Chemistry"],"Class 12":["The Solid State","Solutions","Electrochemistry","Chemical Kinetics","Surface Chemistry","The p-Block Elements","The d- and f-Block Elements","Coordination Compounds","Haloalkanes and Haloarenes","Alcohols, Phenols and Ethers","Aldehydes, Ketones and Carboxylic Acids","Amines","Biomolecules","Polymers","Chemistry in Everyday Life"]},
Biology:{"Class 11":["The Living World","Biological Classification","Plant Kingdom","Animal Kingdom","Morphology of Flowering Plants","Anatomy of Flowering Plants","Structural Organisation in Animals","Cell: The Unit of Life","Biomolecules","Cell Cycle and Cell Division","Photosynthesis in Higher Plants","Respiration in Plants","Plant Growth and Development","Breathing and Exchange of Gases","Body Fluids and Circulation","Excretory Products and Their Elimination","Locomotion and Movement","Neural Control and Coordination","Chemical Coordination and Integration"],"Class 12":["Sexual Reproduction in Flowering Plants","Human Reproduction","Reproductive Health","Principles of Inheritance and Variation","Molecular Basis of Inheritance","Evolution","Human Health and Disease","Microbes in Human Welfare","Biotechnology: Principles and Processes","Biotechnology and Its Applications","Organisms and Populations","Ecosystem","Biodiversity and Conservation"]}
};
const $=id=>document.getElementById(id);
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
let completed=load("neet_completed",[]),tasks=load("neet_tasks",[]),tests=load("neet_tests",[]);
let activeSubject="Physics",activeGrade="Class 11";
const chapterKey=(s,g,c)=>`${s}|${g}|${c}`;
const allChapters=Object.entries(syllabus).flatMap(([s,grades])=>Object.entries(grades).flatMap(([g,cs])=>cs.map(c=>chapterKey(s,g,c))));
const today=()=>new Date().toLocaleDateString("en-CA");
$("taskDate").value=today();$("testDate").value=today();
function showTab(tab){document.querySelectorAll("main section").forEach(x=>x.classList.toggle("hidden",x.id!==tab));document.querySelectorAll(".tabs button").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));if(tab==="home")renderHome();if(tab==="chapters")renderChapters();if(tab==="todo")renderTasks();if(tab==="tests")renderTests();}
document.querySelectorAll(".tabs button").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.tab)));
function bar(id,p){$(id).style.width=Math.max(0,Math.min(100,p))+"%"}
function renderHome(){
 const n=completed.length,p=Math.round(n/allChapters.length*100);$("overallPct").textContent=p+"%";$("doneCount").textContent=`${n} / ${allChapters.length}`;bar("overallBar",p);
 $("subjectStats").innerHTML=Object.keys(syllabus).map(s=>{let total=Object.values(syllabus[s]).flat().length,done=allChapters.filter(k=>k.startsWith(s+"|")&&completed.includes(k)).length;return `<div class="subjectstat"><div class="row between"><b>${s}</b><span>${done}/${total}</span></div><div class="progress"><i style="width:${done/total*100}%"></i></div></div>`}).join("");
 const ts=tasks.filter(t=>t.date===today()),td=ts.filter(t=>t.done).length;$("todayTaskCount").textContent=`${td} / ${ts.length} completed`;bar("todayBar",ts.length?td/ts.length*100:0);$("testCount").textContent=tests.length;
}
function renderChapters(){
 $("subjectChips").innerHTML=Object.keys(syllabus).map(s=>`<button class="chip ${s===activeSubject?"selected":""}" data-subject="${s}">${s}</button>`).join("");
 $("subjectChips").querySelectorAll("button").forEach(b=>b.onclick=()=>{activeSubject=b.dataset.subject;renderChapters()});
 document.querySelectorAll("[data-grade]").forEach(b=>{b.classList.toggle("selected",b.dataset.grade===activeGrade);b.onclick=()=>{activeGrade=b.dataset.grade;renderChapters()}});
 const cs=syllabus[activeSubject][activeGrade],n=cs.filter(c=>completed.includes(chapterKey(activeSubject,activeGrade,c))).length,p=Math.round(n/cs.length*100);
 $("chapterProgress").textContent=`${n} / ${cs.length} completed`;$("chapterPercent").textContent=p+"%";bar("chapterBar",p);
 $("chapterList").innerHTML=cs.map((c,i)=>{let key=chapterKey(activeSubject,activeGrade,c),yes=completed.includes(key);return `<div class="chapter ${yes?"done":""}"><input type="checkbox" data-chapter="${encodeURIComponent(key)}" ${yes?"checked":""}><label>${i+1}. ${c}</label></div>`}).join("");
 $("chapterList").querySelectorAll("input").forEach(b=>b.onchange=()=>{let k=decodeURIComponent(b.dataset.chapter);completed=b.checked?[...completed,k]:completed.filter(x=>x!==k);save("neet_completed",completed);renderChapters();renderHome()});
}
$("taskDate").addEventListener("change",renderTasks);
$("taskForm").addEventListener("submit",e=>{e.preventDefault();let text=$("taskInput").value.trim();if(!text)return;tasks.push({id:Date.now(),text,date:$("taskDate").value,done:false});save("neet_tasks",tasks);$("taskInput").value="";renderTasks();renderHome()});
function renderTasks(){let date=$("taskDate").value,items=tasks.filter(t=>t.date===date),n=items.filter(t=>t.done).length,p=items.length?Math.round(n/items.length*100):0;$("taskProgress").textContent=`${n} / ${items.length} completed`;$("taskPct").textContent=p+"%";bar("taskBar",p);$("taskList").innerHTML=items.length?items.map(t=>`<div class="task ${t.done?"done":""}"><input type="checkbox" data-id="${t.id}" ${t.done?"checked":""}><div class="grow taskname">${escapeHtml(t.text)}</div><button class="danger" data-delete="${t.id}">Delete</button></div>`).join():'<div class="empty">No tasks for this date yet.<br>Add your first study task above.</div>';
 $("taskList").querySelectorAll('input[type=checkbox]').forEach(b=>b.onchange=()=>{tasks=tasks.map(t=>t.id==b.dataset.id?{...t,done:b.checked}:t);save("neet_tasks",tasks);renderTasks();renderHome()});
 $("taskList").querySelectorAll("[data-delete]").forEach(b=>b.onclick=()=>{tasks=tasks.filter(t=>t.id!=b.dataset.delete);save("neet_tasks",tasks);renderTasks();renderHome()});
}
$("testForm").addEventListener("submit",e=>{e.preventDefault();let score=Number($("testScore").value);if(score<0||score>720)return alert("Enter a score from 0 to 720.");tests.push({id:Date.now(),name:$("testName").value.trim(),score,date:$("testDate").value});save("neet_tests",tests);$("testName").value="";$("testScore").value="";renderTests();renderHome()});
function renderTests(){$("testList").innerHTML=tests.length?[...tests].reverse().map(t=>`<div class="test"><div class="grow"><b>${escapeHtml(t.name)}</b><div class="muted">${t.date||""}</div></div><b>${t.score}/720</b><button class="danger" data-testdel="${t.id}">×</button></div>`).join():'<div class="empty">No tests recorded yet.</div>';$("testList").querySelectorAll("[data-testdel]").forEach(b=>b.onclick=()=>{tests=tests.filter(t=>t.id!=b.dataset.testdel);save("neet_tests",tests);renderTests();renderHome()})}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function exportData(){let blob=new Blob([JSON.stringify({completed,tasks,tests},null,2)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="neet-2027-backup.json";a.click();URL.revokeObjectURL(a.href)}
$("importFile").addEventListener("change",async e=>{let f=e.target.files[0];if(!f)return;try{let d=JSON.parse(await f.text());completed=Array.isArray(d.completed)?d.completed:[];tasks=Array.isArray(d.tasks)?d.tasks:[];tests=Array.isArray(d.tests)?d.tests:[];save("neet_completed",completed);save("neet_tasks",tasks);save("neet_tests",tests);renderHome();alert("Backup imported.");}catch{alert("That backup file could not be read.")}e.target.value=""});
function resetAll(){if(confirm("Delete all chapter progress, tasks and test records on this device?")){completed=[];tasks=[];tests=[];["neet_completed","neet_tasks","neet_tests"].forEach(k=>localStorage.removeItem(k));renderHome();renderChapters();renderTasks();renderTests()}}
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
renderHome();renderChapters();renderTasks();renderTests();
// ==================================
// NEET TRACKER PUSH NOTIFICATIONS
// ==================================

// Enter your Firebase VAPID public key here

// Initialize Firebase in the main app
if (!firebase.apps.length) {
  firebase.initializeApp({
    apiKey: "AIzaSyD195z5U4V9aI5CAxlvXFz8h1swxlVL8S0",
    authDomain: "neet-2027-tracker-5853b.firebaseapp.com",
    projectId: "neet-2027-tracker-5853b",
    storageBucket: "neet-2027-tracker-5853b.firebasestorage.app",
    messagingSenderId: "131740784740",
    appId: "1:131740784740:web:7507653c73ff28d9876771"
  });
}
const VAPID_KEY = "BMPDQxD_3euvi3WhZ-TBa89908qnzN7osQ4zIsShLvY8YoKXM6tsl0-Uu3GLTS-QkOUDGXts0d9xM_emhR0-kZU";

// Create notification setup button
const notificationButton = document.createElement("button");
notificationButton.textContent = "Enable Study Reminders";
notificationButton.className = "primary";
notificationButton.style.margin = "12px";
notificationButton.style.padding = "12px";
notificationButton.style.width = "calc(100% - 24px)";

document.querySelector("main").appendChild(notificationButton);

// Enable notifications
notificationButton.addEventListener("click", async () => {
  try {
    if (!("Notification" in window)) {
      alert("Notifications are not supported by this browser.");
      return;
    }

    if (!("serviceWorker" in navigator)) {
      alert("Service workers are not supported.");
      return;
    }

    if (!window.firebase || !firebase.messaging) {
      alert("Firebase SDK is not loaded.");
      return;
    }

    const permission = await Notification.requestPermission();

    if (permission !== "granted") {
      alert("Please allow notifications in browser settings.");
      return;
    }

    const registration = await navigator.serviceWorker.register("./sw.js");
    await navigator.serviceWorker.ready;

    const messaging = firebase.messaging();

    const token = await messaging.getToken({
      vapidKey: VAPID_KEY,
      serviceWorkerRegistration: registration
    });

    if (!token) {
      alert("Unable to register this device.");
      return;
    }

    localStorage.setItem("neet_fcm_token", token);

    notificationButton.textContent = "Reminders Enabled ✓";
    alert("Notifications enabled successfully!");

    console.log("NEET notification token:", token);

  } catch (error) {
    console.error("Notification setup error:", error);
    alert("Notification setup failed: " + error.message);
  }
});
