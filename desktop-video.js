"use strict";
const $=id=>document.getElementById(id);
const canvas=document.querySelector("canvas"),c=canvas.getContext("2d"),wall=new Image();
const topics=[
 ["Создание папки",[
 ["desktop","Как создать папку на рабочем столе?"],
 ["right","Щёлкни правой кнопкой по свободному месту."],
 ["create","Нажми «Создать»."],
 ["folder","Выбери «Папку»."],
 ["type","Напечатай «Космос» и нажми Enter."],
 ["double","Дважды щёлкни по папке."],
 ["empty","Готово! Теперь создай свою папку."]]],
 ["Сохранение документа",[
 ["space","Как сохранить текст в папке?"],
 ["double","Открой папку «Космос» двойным щелчком."],
 ["new","Нажми «Создать» внутри папки."],
 ["doc","Выбери «Текстовый документ»."],
 ["accept","Оставь имя «Документ.txt» и нажми «Готово»."],
 ["write","Напечатай первое предложение."],
 ["save","Нажми «Сохранить»."],
 ["saved","Текст сохранён. Попробуй сам!"]]],
 ["Переименование файла",[
 ["desktop","Как изменить имя файла?"],
 ["file","Щёлкни правой кнопкой по файлу «Привет.txt»."],
 ["rename","Выбери «Переименовать»."],
 ["newname","Введи «Старт.txt» и нажми Enter."],
 ["renamed","Готово! Содержимое файла осталось прежним."]]],
 ["Перемещение файла",[
 ["move","Как убрать файл в папку?"],
 ["grab","Зажми левую кнопку мыши на файле."],
 ["drag","Перетащи файл на папку «Космос»."],
 ["drop","Отпусти кнопку мыши."],
 ["check","Дважды щёлкни по папке."],
 ["inside","Файл внутри. Теперь попробуй сам!"]]],
 ["Восстановление из корзины",[
 ["renamed","Как вернуть удалённый файл?"],
 ["trash","Перетащи «Старт.txt» в корзину."],
 ["bin","Открой корзину двойным щелчком."],
 ["pick","Щёлкни правой кнопкой по файлу."],
 ["restore","Выбери «Восстановить»."],
 ["back","Закрой корзину."],
 ["renamed","Файл вернулся на рабочий стол!"]]]
];
topics.forEach(([title],i)=>$("topic").add(new Option(title,i)));
const purple="#6035ed",ink="#251942",lime="#dfff57",white="#fff";
function box(x,y,w,h,r,color){c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function text(t,x,y,size,color=ink,align="left",max=980){
 c.font="bold "+size+"px Arial";c.textAlign=align;c.fillStyle=color;c.fillText(t,x,y,max)
}
function item(x,y,name,kind="folder",color=white){
 c.save();c.translate(x,y);
 if(kind==="folder"){
  box(-74,-58,75,60,12,"#f89822");box(-74,-42,148,92,12,"#ffaf26");box(-66,-35,132,68,8,white);box(-74,-22,148,82,12,"#ffd34c")
 }else if(kind==="bin"){
  box(-50,-45,100,103,12,"#e9f4ff");box(-61,-58,122,15,7,white);box(-23,-68,46,16,6,white);
  for(let i=-1;i<=1;i++)box(i*22-4,-23,8,59,4,"#9da6de")
 }else{
  box(-48,-65,96,124,8,color===white?white:"#eeeaff");
  for(let i=0;i<4;i++)box(-33,-39+i*22,66,8,4,"#6590e7")
 }
 if(color===white){c.shadowColor="#251942";c.shadowBlur=10}
 text(name,0,110,35,color,"center",245);c.restore()
}
const points={desktop:[634,990],right:[510,850],create:[665,922],folder:[642,921],type:[791,1130],double:[540,1130],empty:[644,1040],space:[720,942],new:[320,806],doc:[380,1022],accept:[780,1130],write:[593,905],save:[276,1278],saved:[518,1260],file:[210,1120],rename:[550,1180],newname:[784,1120],renamed:[566,973],move:[488,920],grab:[210,1120],drag:[540,1130],drop:[540,1130],check:[540,1130],inside:[360,1070],trash:[850,1130],bin:[850,1130],pick:[249,992],restore:[490,1074],back:[943,702]};
function scene(k,t){
 c.fillStyle="#9079e4";c.fillRect(0,0,1080,1920);
 if(wall.naturalWidth)c.drawImage(wall,-1010,0,3100,1920);
 const moved=["drop","check","inside","bin","pick","restore","back"].includes(k);
 const renamed=["renamed","move","grab","drag","trash"].includes(k);
 item(210,730,"Документы");item(540,730,"Картинки");item(850,1130,"Корзина","bin");
 if(!moved&&!["drag","trash"].includes(k))item(210,1120,renamed?"Старт.txt":"Привет.txt","file");
 if(["space","double","empty","move","grab","drag","drop","check","inside","new","doc","accept","write","save","saved"].includes(k))item(540,1130,"Космос");
 if(["drag","trash"].includes(k)){const [x,y]=cursor(k,t,steps.findIndex(s=>s[0]===k));item(x,y,"Старт.txt","file")}
 if(["empty","inside","new","doc","pick","restore","back","write","save","saved"].includes(k)){
  const editing=["write","save","saved"].includes(k),bin=["pick","restore","back"].includes(k);
  box(80,650,920,710,38,white);box(80,650,920,100,32,"#eee9ff");
  text(editing?"Документ.txt":bin?"Корзина":"Космос",130,715,44);text("−    □    ×",952,715,40,ink,"right");
  if(!bin&&!editing){box(137,770,350,85,19,"#eee9ff");text("＋ Создать",170,827,42,purple)}
  if(["inside","pick","restore"].includes(k))item(249,994,"Старт.txt","file",ink);
  if(["empty","new","back"].includes(k))text(bin?"Корзина пуста":"В этой папке пока пусто",540,1070,43,"#72658d","center");
  if(editing){
   const line="Я лечу на Луну!";
   text(k==="write"?line.slice(0,Math.floor(t*line.length))+"|":line,135,891,50);
   box(128,1210,340,104,22,purple);text("Сохранить",298,1277,44,white,"center");
   if(k==="saved")text("✓ Сохранено",510,1275,42,"#197341")
  }
 }
 function menu(x,y,rows){
  box(x-5,y-5,500,rows.length*100+10,23,"#d4c8f2");box(x,y,490,rows.length*100,20,white);
  rows.forEach((v,i)=>text(v,x+24,y+65+i*100,39,ink,"left",443))
 }
 if(k==="create")menu(490,860,["Создать                 ›"]);
 if(k==="folder")menu(490,860,["Папку","Текстовый документ"]);
 if(k==="doc")menu(160,866,["Папку","Текстовый документ"]);
 if(k==="rename")menu(270,1020,["Открыть","Переименовать","Вырезать","Копировать"]);
 if(k==="restore")menu(290,1010,["Восстановить"]);
 if(["type","newname","accept"].includes(k)){
  const val=k==="type"?"Космос":k==="accept"?"Документ.txt":"Старт.txt";
  box(122,740,836,480,34,white);text(k==="type"?"Новая папка":k==="accept"?"Новый документ":"Переименовать",178,842,52);
  box(173,890,730,118,20,"#efeaff");text(k==="accept"?val:val.slice(0,Math.min(val.length,Math.floor(t*1.35*val.length)))+"|",204,967,56);
  box(620,1060,280,105,24,purple);text("Готово",760,1129,46,white,"center")
 }
}
let steps=[],lines=[],duration=0;
function cursor(k,t,index=steps.indexOf(k)){
 const [a,b]=points[steps[Math.max(0,index-1)][0]], [x,y]=points[k];
 let u=Math.min(1,t/(["drag","trash"].includes(k)?.94:.58));u=u*u*(3-2*u);
 return [a+(x-a)*u,b+(y-b)*u]
}
function frame(f){
 const pos=Math.min(.999999,f)*steps.length,i=Math.floor(pos),t=pos-i,k=steps[i][0];
 c.save();
 const zoom=1+.13*Math.sin(Math.PI*t)**2;
 c.translate(540,970);c.scale(zoom,zoom);c.translate(-540,-970);scene(k,t);
 const [x,y]=cursor(k,t,i);c.translate(x,y);
 if(!["desktop","space","move","renamed","inside","empty","saved","write","drag"].includes(k)){
  for(const start of (["bin","double","check"].includes(k)?[.58,.78]:[.67])){
   const v=(t-start)*5;
   if(v>0&&v<1){c.globalAlpha=1-v;c.strokeStyle=lime;c.lineWidth=12;c.beginPath();c.arc(0,0,26+65*v,0,7);c.stroke();c.globalAlpha=1}
  }
 }
 c.beginPath();c.moveTo(0,0);for(const [a,b] of [[11,97],[34,72],[56,113],[77,102],[54,62],[92,57]])c.lineTo(a,b);
 c.closePath();c.strokeStyle=ink;c.lineJoin="round";c.lineWidth=9;c.stroke();c.fillStyle=white;c.fill();c.restore();
 box(64,106,952,396,47,ink);text("prestige.code",116,202,56,lime);text((i+1)+" / "+steps.length,949,201,43,white,"right");
 const rows=[""];c.font="bold 60px Arial";
 for(const word of lines[i].split(/\s+/)){
  let last=rows.length-1,phrase=(rows[last]+" "+word).trim();
  if(rows[last]&&c.measureText(phrase).width>845)rows.push(word);else rows[last]=phrase
 }
 const dy=Math.min(73,245/rows.length);
 rows.forEach((r,j)=>text(r,116,354+(j-(rows.length-1)/2)*dy,Math.min(60,dy*.85),white,"left",850));
 box(80,1510,920,20,10,"#ffffff66");box(80,1510,Math.max(20,920*f),20,10,lime);
 text(i===steps.length-1?"Попробуй на prestige-code.ru":"Учебный рабочий стол",540,1640,53,white,"center",890)
}

let run=null,url=null;
function invalidate(){
 if(url)URL.revokeObjectURL(url);
 url=null;$("download").hidden=true;$("info").textContent="1080 × 1920 · 9:16 · "+(steps.length*3)+" с без озвучки";
 document.querySelector("progress").value=0
}
function reset(){
 steps=topics[+$("topic").value][1];lines=steps.map(s=>s[1]);$("script").value=lines.join("\n");
 $("steps").textContent=steps.length+" строк, по одной на каждый шаг. Можно менять подписи до 85 знаков. Действия задаёт тема.";
 invalidate();frame(0)
}
$("topic").onchange=$("reset").onclick=reset;
$("voice").onchange=invalidate;$("clear").onclick=()=>{$("voice").value="";invalidate()};
$("script").oninput=()=>{invalidate();lines[0]=$("script").value.split("\n")[0];frame(0)};
function busy(on){
 for(const id of ["topic","script","voice","reset","play","make","clear"])$(id).disabled=on;
 $("stop").hidden=!on
}
async function start(record){
 if(run)return;
 const script=$("script").value.trim().split(/\n/).map(x=>x.trim());
 invalidate();
 if(script.length!==steps.length||script.some(x=>!x||x.length>85)){
  $("info").textContent="Нужно "+steps.length+" непустых строк до 85 знаков каждая.";return
 }
 lines=script;const job=run={};busy(true);
 const file=$("voice").files[0];
 let sound,source,stream,rec,finished;
 try{
  if(document.hidden)throw Error("Оставь вкладку открытой.");
  if(file){
   sound=new AudioContext();await sound.resume();
   const buffer=await sound.decodeAudioData(await file.arrayBuffer());
   duration=buffer.duration;
   if(duration<steps.length*1.3)throw Error("Озвучка слишком короткая. Нужна запись от "+Math.ceil(steps.length*1.3)+" с.");
   source=sound.createBufferSource();source.buffer=buffer
  }else duration=steps.length*3;
  await wall.decode();if(job.cancel)return;
  frame(0);
  if(record){
   if(!window.MediaRecorder||!canvas.captureStream)throw Error("Для экспорта открой страницу в актуальном Chrome или Edge.");
   stream=canvas.captureStream(30);
   if(source){
    const dest=sound.createMediaStreamDestination();source.connect(dest);stream.addTrack(dest.stream.getAudioTracks()[0])
   }
   const mime=["video/mp4","video/webm;codecs=vp9,opus","video/webm"].find(m=>MediaRecorder.isTypeSupported(m));
   if(!mime)throw Error("Браузер не поддерживает запись видео.");
   rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:6500000});
   const parts=[];
   rec.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};
   rec.onerror=()=>{job.error=true;job.end?.()};
   finished=new Promise(resolve=>rec.onstop=()=>resolve(new Blob(parts,{type:rec.mimeType||mime})));
   rec.start(1000)
  }else if(source)source.connect(sound.destination);
  $("info").textContent=(record?"Запись":"Предпросмотр")+" · "+Math.ceil(duration)+" с. Оставь вкладку открытой.";
  const now=()=>sound?sound.currentTime:performance.now()/1000;
  const from=now();source?.start();
  await new Promise(resolve=>{
   job.end=()=>{cancelAnimationFrame(job.raf);resolve()};
   function tick(){
    const f=Math.min(1,(now()-from)/duration);
    frame(f);document.querySelector("progress").value=f;
    if(f<1)job.raf=requestAnimationFrame(tick);else resolve()
   }
   tick()
  });
  if(rec&&rec.state!=="inactive")rec.stop();
  if(job.error)throw Error("Браузер прервал запись. Попробуй другой формат озвучки или браузер.");
  if(job.cancel)return;
  if(record){
   const blob=await finished;if(!blob.size)throw Error("Запись не получилась.");
   const ext=blob.type.includes("mp4")?"mp4":"webm";
   url=URL.createObjectURL(blob);$("download").href=url;$("download").download="prestige-lesson-"+(+$("topic").value+1)+"."+ext;
   $("download").textContent="Скачать видео · "+ext.toUpperCase();$("download").hidden=false
  }
  $("info").textContent=record?"Ролик готов.":"Предпросмотр завершён."
 }catch(e){$("info").textContent=e.name==="EncodingError"?"Не удалось прочитать озвучку. Попробуй MP3 или WAV.":e.message}
 finally{
  if(rec?.state==="recording")rec.stop();
  stream?.getTracks().forEach(track=>track.stop());sound?.close();
  if(job.cancel){$("info").textContent="Воспроизведение остановлено.";frame(0)}
  run=null;busy(false)
 }
}
$("play").onclick=()=>start(false);$("make").onclick=()=>start(true);
$("stop").onclick=()=>{if(run){run.cancel=true;run.end?.()}};
document.onvisibilitychange=()=>{if(document.hidden)$("stop").onclick()};
reset();wall.onload=()=>frame(0);wall.src="assets/desk.svg";
