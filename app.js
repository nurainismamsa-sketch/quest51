const tasks=[
 {id:"ielts-main",title:"IELTS — Main lesson",desc:"Pelajari satu konsep utama · 45 menit",xp:30,icon:"📘",kind:"ielts"},
 {id:"ielts-practice",title:"IELTS — Practice",desc:"Latihan dan periksa jawaban · 30 menit",xp:25,icon:"🔎",kind:"ielts"},
 {id:"mura-main",title:"Murajaah — Main round",desc:"Target sesuai jadwal murajaah · 45 menit",xp:30,icon:"📚",kind:"murajaah"},
 {id:"mura-recall",title:"Murajaah — Recall",desc:"Ulang bagian yang perlu diperkuat · 30 menit",xp:20,icon:"🧠",kind:"murajaah"}
];
const KEY="quest51-v2-state";
let state=JSON.parse(localStorage.getItem(KEY)||'{"done":[],"xp":0,"reflection":"","streak":0,"lastDate":""}');
const $=id=>document.getElementById(id);
function save(){localStorage.setItem(KEY,JSON.stringify(state));}
function renderTasks(target){
 $(target).innerHTML=tasks.map(t=>`<label class="quest-card ${state.done.includes(t.id)?"done":""}"><input class="quest-check" type="checkbox" data-task="${t.id}" ${state.done.includes(t.id)?"checked":""}><span class="quest-icon ${t.kind}">${t.icon}</span><span class="quest-info"><h3>${t.title}</h3><p>${t.desc}</p></span><span class="quest-xp">+${t.xp} XP</span></label>`).join("");
}
function update(){
 renderTasks("homeQuestList");renderTasks("allQuestList");
 const done=tasks.filter(t=>state.done.includes(t.id)).length, pct=Math.round(done/tasks.length*100);
 $("doneCount").textContent=`${done} / 4 quests`; $("percent").textContent=pct+"%";$("mainProgress").style.width=pct+"%";
 $("progressRing").style.background=`conic-gradient(#fff ${pct*3.6}deg,rgba(255,255,255,.22) 0deg)`;
 $("topXp").textContent=state.xp+" XP";$("totalXp").textContent=state.xp;$("totalDone").textContent=state.done.length;
 $("streak").textContent=state.streak;$("statStreak").textContent=state.streak;
 const level=Math.floor(state.xp/100)+1,remain=state.xp%100;
 $("level").textContent=level;$("levelTitle").textContent=["Curious Starter","Brave Explorer","Skill Builder","Quest Champion"][Math.min(level-1,3)];
 $("levelDescription").textContent="Terus kumpulkan XP dari langkah kecilmu.";
 $("levelProgress").style.width=remain+"%";$("levelXp").textContent=`${remain} / 100 XP to next level`;
 $("mapDay").textContent="01";
 $("rewardHint").textContent=done===4?"All quests complete! Your surprise is ready.":`Complete ${4-done} more quest${4-done===1?"":"s"} to unlock your surprise.`;
 $("rewardButton").disabled=done!==4;$("rewardButton").style.opacity=done===4?"1":".55";
 $("reflection").value=state.reflection||"";
 $("mapPath").innerHTML=Array.from({length:51},(_,i)=>`<button class="map-node ${i===0?"current":"locked"}" ${i===0?'aria-label="Day 1, current"':'disabled aria-label="Day '+(i+1)+', locked"'}>${i===0?"🐳":String(i+1).padStart(2,"0")}</button>`).join("");
}
document.addEventListener("change",e=>{if(e.target.matches("[data-task]")){const id=e.target.dataset.task,task=tasks.find(t=>t.id===id);if(e.target.checked&&!state.done.includes(id)){state.done.push(id);state.xp+=task.xp;}else if(!e.target.checked&&state.done.includes(id)){state.done=state.done.filter(x=>x!==id);state.xp=Math.max(0,state.xp-task.xp);}save();update();}});
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>showScreen(b.dataset.screen,b)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showScreen(b.dataset.go==="quests"?"questsScreen":"homeScreen")));
function showScreen(id,button){document.querySelectorAll(".screen").forEach(s=>s.classList.toggle("active",s.id===id));document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.screen===id));window.scrollTo({top:0,behavior:"smooth"});}
$("saveReflection").addEventListener("click",()=>{state.reflection=$("reflection").value;save();$("savedNote").textContent="Saved ✓";});
function openReward(){if(state.done.length!==4)return;const rewards=["Watch one episode of a series you enjoy.","Enjoy your favourite snack or drink.","Take a guilt-free break and listen to music.","Spend some time reading something interesting.","Choose a fun game or mini adventure."];$("rewardText").textContent=rewards[Math.floor(Math.random()*rewards.length)];$("rewardModal").classList.add("open");$("rewardModal").setAttribute("aria-hidden","false");}
$("rewardButton").addEventListener("click",openReward);$("closeModal").addEventListener("click",()=>{$("rewardModal").classList.remove("open");$("rewardModal").setAttribute("aria-hidden","true");});$("claimReward").addEventListener("click",()=>{$("rewardModal").classList.remove("open");$("rewardModal").setAttribute("aria-hidden","true");});
$("avatarButton").addEventListener("click",()=>showScreen("progressScreen"));
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}));}
update();
