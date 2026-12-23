const RS_W=1100, RS_H=620;
const RS_GATE=.010, RS_INTERVAL=800;
const RS_MAX=22, RS_MIN=7;
const RS_HOLD=2000, RS_DECAY_MS=1900;
const RS_VOICE_GAP=230;

const rsPal=[
  ["#F8EFE1","#DCECE8","#FFF1CF","#76AAA5","#D68E78","#BF624E","#3B655F","#83A88B"],
  ["#F4E7DB","#E1EAF5","#FFF6E3","#7DA8CF","#7293B8","#DC7659","#334E71","#8DB5A2"],
  ["#F3E8ED","#E9E5F6","#FFF1E2","#A29DC6","#C08DAA","#CE8168","#625279","#9CA990"],
  ["#FFF0D7","#E6EFDC","#FFF4D5","#98B795","#DCA16C","#C87945","#4D725F","#83A67C"]
];

const rsDirs=[[1,0],[-1,0],[0,1],[0,-1]];
let rs={ready:false,waiting:false,level:0};

function setup(){
  pixelDensity(1);
  rs.canvas=createCanvas(RS_W,RS_H);
  frameRate(24);
  rs.scene=createGraphics(RS_W,RS_H,WEBGL);
  rs.scene.pixelDensity(1);
  document.body.style.cssText="margin:0;padding:0;background:#F8EFE1";
  rs.canvas.elt.style.cssText="display:block;cursor:pointer;touch-action:none";
  rsFit();rsReset();
}

function windowResized(){rsFit();}

function rsFit(){
  let w=Math.floor(Math.min(window.innerWidth,window.innerHeight*RS_W/RS_H));
  rs.canvas.elt.style.setProperty("width",w+"px","important");
  rs.canvas.elt.style.setProperty("height",Math.floor(w*RS_H/RS_W)+"px","important");
}

function rsEach(n,fn){
  Array.from({length:n},(_,i)=>i).forEach(fn);
}

function rsPart(x,z,y,kind){
  return {x:x,z:z,y:y,tx:x,tz:z,ty:y,h:1,th:1,r:0,tr:0,
    kind:kind,style:floor(random(3)),detail:random(),roof:0,
    u:1,tu:1,flip:0,tf:0,build:1,decor:random([0,1,2])};
}

function rsReset(){
  rs.p=random(rsPal.filter(p=>p!==rs.p));
  document.body.style.background=rs.p[0];

  rs.parts=[
    rsPart(0,0,0,"palace"),
    rsPart(-2.15,0,0,"gallery"),
    rsPart(2.15,0,0,"tower"),
    rsPart(0,2.15,0,"court"),
    rsPart(0,-2.15,-.75,"dome"),
    rsPart(-2.15,2.15,0,"garden"),
    rsPart(2.15,-2.15,-.75,"gate"),
    rsPart(-2.15,-2.15,-.75,"palace"),
    rsPart(0,-4.3,-1.5,"tower")
  ];

  rs.links=[[0,1],[0,2],[0,3],[0,4],[1,5],[1,7],[2,6],[3,5],[4,6],[4,7],[4,8]];

  rs.focus=0;rs.history=[];rs.events=0;rs.secret=0;rs.core=0;
  rs.angle=.85;rs.view=10;rs.target=[0,-1,0];rs.lastSound=-10000;
  rs.lastAction=-10000;rs.active=false;rs.onset=0;rs.peak=0;
  rs.emitted=false;rs.overview=false;rs.label="LISTENING";rs.flash=0;
  rs.nextSecret=floor(random(7,10));rs.waves=[];rs.lastForm=-1;
  rs.lastVoice=-10000;rs.voiceKind="mid";rs.holdMode=false;
  rs.steadySince=0;rs.anchorHz=0;rs.anchorAmp=0;
  rs.modUntil=-10000;rs.wasQuiet=false;
  rs.pitchHz=0;rs.pitchLive=false;rs.holdAmount=0;
  rs.decay=null;rs.lastDecay=-10000;
}

function rsStart(){
  if(rs.ready||rs.waiting)return;

  if(typeof p5.AudioIn!=="function"||typeof p5.FFT!=="function"){
    rs.error="p5.sound is required";return;
  }

  userStartAudio();rs.waiting=true;rs.error="";

  try{
    rs.mic=new p5.AudioIn();
    rs.mic.disconnect();
    rs.amp=new p5.Amplitude();

    rs.fft=typeof p5.FFT.prototype.getEnergy==="function"
      ?new p5.FFT(.3,1024):new p5.FFT(1024);

    rs.mic.connect(rs.amp);
    rs.mic.connect(rs.fft);

    rs.mic.start(()=>{
      rs.ready=true;
      rs.waiting=false;
    },()=>{
      rs.waiting=false;
      rs.error="Allow microphone access";
    });

    rs.waitTime=millis();

  }catch(e){
    rs.waiting=false;
    rs.error="Microphone unavailable";
    console.error(e);
  }
}

function mousePressed(){rsStart();}
function touchStarted(){rsStart();return false;}

function keyPressed(){
  if(key===" ")rsStart();
  if(key==="r"||key==="R")rsReset();
  if(key==="s"||key==="S")saveCanvas("Resonance-"+rs.events,"png");

  if(["1","2","3","4","5"].includes(key)){
    rs.lastSound=millis();
    rsAct(["low","mid","high","pulse","secret"][Number(key)-1]);
  }

  return false;
}

function rsListen(){
  let now=millis();

  if(rs.waiting&&(rs.mic.started||rs.mic.enabled)){
    rs.ready=true;
    rs.waiting=false;
  }

  if(rs.waiting&&now-rs.waitTime>15000){
    rs.waiting=false;
    rs.error="Click to retry microphone";
  }

  if(!rs.ready)return;

  let raw=Number(rs.amp.getLevel())||0;
  rs.level+=(raw-rs.level)*.25;

  let spec=rs.fft.analyze(),rate=48000;

  if(typeof getAudioContext==="function"){
    let ctx=getAudioContext();
    if(ctx&&ctx.sampleRate)rate=ctx.sampleRate;
  }

  let hz=rate/(2*spec.length),best=0,idx=0;

  Array.from(spec).forEach((v,i)=>{
    if(i*hz>=75&&i*hz<=2600&&v>best){
      best=v;idx=i;
    }
  });

  let loud=raw>RS_GATE||(rs.active&&raw>RS_GATE*.55);
  let freq=idx*hz;

  rs.pitchLive=loud&&freq>0;

  if(rs.pitchLive)rs.pitchHz=freq;

  if(!loud&&rs.active)rs.wasQuiet=true;

  if(loud){
    let gap=now-rs.lastVoice;

    rs.lastSound=now;
    rs.lastVoice=now;

    if(!rs.active){
      rs.active=true;
      rs.onset=now;
      rs.peak=raw;
      rs.emitted=false;
      rs.holdMode=false;
      rs.voiceKind="mid";

      rs.steadySince=now;
      rs.anchorHz=freq;
      rs.anchorAmp=raw;
      rs.modUntil=-10000;
    }

    rs.peak=Math.max(rs.peak,raw);

    if(freq>0){
      rs.voiceKind=freq<330?"low":freq>800?"high":"mid";
    }

    let pitchChange=freq>0&&rs.anchorHz>0&&
      Math.abs(freq-rs.anchorHz)>Math.max(45,rs.anchorHz*.16);

    let ampChange=Math.abs(raw-rs.anchorAmp)>
      Math.max(.010,rs.anchorAmp*.42);

    if(pitchChange||ampChange||(rs.wasQuiet&&gap>140)){
      rs.steadySince=now;
      rs.anchorHz=freq;
      rs.anchorAmp=raw;
      rs.modUntil=now+1000;
      rs.holdMode=false;

    }else if(!rs.anchorHz&&freq>0){
      rs.anchorHz=freq;
      rs.steadySince=now;
    }

    rs.wasQuiet=false;

    let steady=now-rs.steadySince;
    rs.holdAmount=Math.min(1,steady/RS_HOLD);

    if(steady>=RS_HOLD&&rs.anchorHz>0){
      rs.holdMode=true;
      rs.emitted=true;

      if(rs.parts.length>RS_MIN){

        if(now-rs.lastDecay>=RS_DECAY_MS+2100){
          rsBeginDecay();
        }

      }else if(!rs.decay&&now-rs.lastAction>=1400){

        rsAct(rs.voiceKind,false);
        rs.lastAction=now;
      }

    }else if(
      now<rs.modUntil&&
      now-rs.lastAction>=RS_INTERVAL&&
      now-rs.onset>180
    ){
      rsAct(rs.voiceKind);
      rs.emitted=true;
      rs.lastAction=now;
    }

  }else if(rs.active&&now-rs.lastVoice>RS_VOICE_GAP){

    let duration=rs.lastVoice-rs.onset;

    if(!rs.holdMode&&!rs.emitted&&now-rs.lastAction>=240){

      if(duration<350&&rs.peak>RS_GATE*1.25){
        rsAct("pulse");

      }else if(duration>=80){
        rsAct(rs.voiceKind);
      }

      rs.lastAction=now;
    }

    rs.active=false;
    rs.holdMode=false;
    rs.holdAmount=0;
  }
}

function rsBeginDecay(){
  if(rs.decay||rs.parts.length<=RS_MIN)return;

  let cx=rs.parts.reduce((a,b)=>a+b.tx,0)/rs.parts.length;
  let cz=rs.parts.reduce((a,b)=>a+b.tz,0)/rs.parts.length;
  let cy=rs.parts.reduce((a,b)=>a+b.ty,0)/rs.parts.length;

  let candidates=rs.parts.map((a,i)=>({
    a:a,i:i,
    score:Math.hypot(a.tx-cx,a.tz-cz,a.ty-cy)*.45
      -rs.links.filter(l=>l.includes(i)).length*2
  })).sort((a,b)=>b.score-a.score);

  let q=candidates.find(c=>c.a.build>=.9)||candidates[0];

  rs.lastDecay=millis();
  rs.decay={part:q.a,born:rs.lastDecay,initial:q.a.build};
  q.a.ty-=.8;
  rs.label="EROSION / DISSOLVING";

  rs.waves.push({x:q.a.x,z:q.a.z,y:q.a.y,born:millis()});
}

function rsTickDecay(){
  if(!rs.decay)return;

  let q=rs.decay,a=q.part;
  let t=Math.min(1,(millis()-q.born)/RS_DECAY_MS);
  let ease=t*t*(3-2*t);

  a.build=Math.max(.001,q.initial*(1-ease));

  if(t<1)return;

  let i=rs.parts.indexOf(a);

  if(i<0){
    rs.decay=null;return;
  }

  let neighbors=rs.links.filter(l=>l.includes(i))
    .map(l=>l[0]===i?l[1]:l[0]);

  let remap=k=>k>i?k-1:k;

  rs.parts.splice(i,1);
  rs.links=rs.links.filter(l=>!l.includes(i))
    .map(l=>l.map(remap));

  neighbors=neighbors.map(remap);

  neighbors.slice(1).forEach(j=>{
    let k=neighbors[0];

    if(j!==k&&!rs.links.some(l=>l.includes(j)&&l.includes(k))){
      rs.links.push([k,j]);
    }
  });

  rs.focus=rs.focus===i?0:remap(rs.focus);
  rs.focus=Math.max(0,Math.min(rs.parts.length-1,rs.focus));
  rs.decay=null;

  rs.label=rs.parts.length<=RS_MIN?
    "STABLE / MINIMUM":"EROSION / COMPLETE";
}

function rsGrow(kind,preferred){
  if(rs.parts.length>=RS_MAX)return false;

  let choices=[];

  rs.parts.forEach((a,i)=>rsDirs.forEach(d=>{
    if(rs.decay&&a===rs.decay.part)return;

    let jump=kind==="high"?2.8:2.15;
    let x=a.tx+d[0]*jump,z=a.tz+d[1]*jump;
    let y=a.ty-(kind==="high"?random(1.2,1.75):kind==="pulse"?.65:0);

    if(!rs.parts.some(b=>Math.hypot(x-b.tx,z-b.tz)<1.95&&Math.abs(y-b.ty)<2.7)){
      choices.push({
        x:x,z:z,y:y,from:i,
        score:random(1.4)-.035*Math.hypot(x,z)+(i===preferred?.55:0)
      });
    }
  }));

  if(!choices.length)return false;

  choices.sort((a,b)=>b.score-a.score);

  let q=random(choices.slice(0,Math.min(5,choices.length)));

  let kinds=kind==="low"?["palace","court","gallery"]:
    kind==="high"?["tower","dome","gate"]:
    kind==="mid"?["gallery","garden","dome","gate"]:
    ["gate","palace","tower","garden"];

  let a=rsPart(q.x,q.z,q.y,random(kinds));
  let source=rs.parts[q.from];

  a.x=source.x;
  a.z=source.z;
  a.y=source.y;
  a.build=.02;

  rs.parts.push(a);
  rs.links.push([q.from,rs.parts.length-1]);
  rs.focus=rs.parts.length-1;

  return true;
}

function rsAct(kind,allowGrowth=true){
  let now=millis();

  let a=random(rs.parts.filter(b=>!rs.decay||b!==rs.decay.part));
  let pivot=rs.parts.indexOf(a);

  rs.focus=pivot;
  rs.events++;
  rs.flash=1;

  let group=rs.parts.filter(b=>!rs.decay||b!==rs.decay.part)
    .sort((b,c)=>
      Math.hypot(b.tx-a.tx,b.tz-a.tz)-
      Math.hypot(c.tx-a.tx,c.tz-a.tz)
    ).slice(0,Math.min(rs.parts.length,kind==="pulse"?5:3));

  if(kind==="low"){

    group.forEach((b,i)=>{
      b.th=random(.68,.98);
      b.tu=1.08;
      b.ty=Math.min(1,b.ty+random(.25,.75));
      b.kind=i===0?"palace":random(["court","gallery","garden"]);
    });

    rs.label="EXPANSION / NEW FOUNDATION";

  }else if(kind==="high"){

    group.forEach((b,i)=>{
      b.ty=Math.max(-9,b.ty-random(.75,1.45));
      b.th=random(1.08,1.48);
      b.tu=.94;
      b.kind=i===0?"tower":random(["dome","gate","gallery"]);
      b.tr+=Math.PI/2;
      b.roof=1;
    });

    rs.label="ASCENSION / SKY TERRACES";

  }else if(kind==="mid"){

    group.forEach((b,i)=>{
      b.tr+=random([-1,1])*Math.PI/2;
      b.th=random(.8,1.25);
      b.kind=random(["gallery","garden","dome","gate","palace"]);
      b.style=(b.style+1)%3;
      if(i===0)b.ty-=.65;
    });

    rs.label="METAMORPHOSIS / NEW WING";

  }else if(kind==="pulse"){

    let slots=group.map(b=>[b.tx,b.tz,b.ty]);

    group.forEach((b,i)=>{
      let q=slots[(i+1)%slots.length];

      b.tx=q[0];
      b.tz=q[1];
      b.ty=q[2]-.35;
      b.tr+=Math.PI;

      b.kind=random(["gallery","gate","tower","dome","garden"]);
    });

    rs.label="SHOCKWAVE / DISPLACEMENT";
  }

  if(kind!=="secret"){

    if(allowGrowth){
      rsGrow(kind,pivot);

      if(kind==="pulse"&&rs.parts.length<RS_MAX){
        rsGrow("high",rs.focus);
      }
    }

    rs.waves.push({x:a.x,z:a.z,y:a.y,born:now});
  }

  rs.history.push({kind:kind,t:now});
  rs.history=rs.history.filter(e=>now-e.t<6500).slice(-8);

  let h=rs.history.slice(-4).map(e=>e.kind).join(",");

  let pulses=rs.history.slice(-3).every(e=>e.kind==="pulse")
    &&rs.history.length>=3;

  let alternating=h==="low,high,low,high"||
    h==="high,low,high,low";

  if(kind==="secret"||alternating||pulses||rs.events>=rs.nextSecret){

    let forms=[0,1,2,3,4,5].filter(i=>i!==rs.lastForm);

    rsHidden(pulses?1:alternating?0:random(forms));

    rs.history=[];
    rs.nextSecret=rs.events+floor(random(7,11));
  }
}

function rsHidden(form){
  rs.secret++;
  rs.core=1;
  rs.lastForm=form;

  let n=rs.parts.length,rad=Math.max(3.6,n*.38);
  rs.links=[];

  rs.parts.forEach((a,i)=>{
    let angle=i*Math.PI*2/n+rs.secret*.45;

    a.tf=0;a.th=1;a.tu=1;a.roof=1;

    if(form===0){

      a.tx=Math.cos(angle)*rad;
      a.tz=Math.sin(angle)*rad;
      a.ty=-1-Math.sin(angle*3)*.95;
      a.tr=-angle;

    }else if(form===1){

      angle=i*.9;
      let radius=2.8+i*.31;

      a.tx=Math.cos(angle)*radius;
      a.tz=Math.sin(angle)*radius;
      a.ty=-(i-(n-1)/2)*Math.min(.78,6.0/Math.max(1,n-1));
      a.tr=-angle;

    }else if(form===2){

      let arm=i%5,rsArmStep=Math.floor(i/5);
      let theta=arm*Math.PI*2/5;
      let reach=2.3+rsArmStep*2.2;

      a.tx=Math.cos(theta)*reach;
      a.tz=Math.sin(theta)*reach;
      a.ty=-rsArmStep*.85-Math.sin(theta)*.35;
      a.tr=-theta;
      a.kind=rsArmStep%2?"garden":"dome";

    }else if(form===3){

      let side=i%2?1:-1,k=Math.floor(i/2);

      a.tx=side*(2.25+(k%3)*2.2);
      a.tz=(Math.floor(k/3)-Math.floor(n/12))*2.2;
      a.ty=side===1?-2.2:0;
      a.tr=side*Math.PI/2;
      a.kind=k%3===0?"gate":"palace";

    }else if(form===4){

      let k=i%6,row=Math.floor(i/6);

      a.tx=(k-2.5)*2.25;
      a.tz=(row%4-1.5)*2.35;
      a.ty=-(row*1.35+(k%3)*.6);
      a.tr=(k%2)*Math.PI/2;
      a.kind=k%3===0?"tower":"gallery";

    }else{

      let pair=Math.floor(i/2);
      let theta=pair*Math.PI*2/Math.ceil(n/2);
      let reach=Math.max(3.6,n*.26);

      a.tx=Math.cos(theta)*reach;
      a.tz=Math.sin(theta)*reach;
      a.ty=i%2?-4.5:0;
      a.tf=i%2?Math.PI:0;
      a.tr=-theta;
      a.kind=i%2?"gate":"dome";
    }
  });

  rs.parts.forEach((a,i)=>{
    let closest=rs.parts.map((b,j)=>({
      j:j,
      d:i===j?999:Math.hypot(a.tx-b.tx,a.tz-b.tz,a.ty-b.ty)
    })).sort((a,b)=>a.d-b.d).slice(0,2);

    closest.forEach(q=>{
      if(!rs.links.some(l=>l.includes(i)&&l.includes(q.j))){
        rs.links.push([i,q.j]);
      }
    });
  });

  rs.waves.push({x:0,z:0,y:0,born:millis()});

  rs.label=[
    "RESONANCE RING",
    "SKY SPIRAL",
    "FLOWERING PALACE",
    "TWIN WORLDS",
    "CELESTIAL CASCADE",
    "MIRROR GRAVITY"
  ][form];

  rs.flash=1;
}

function draw(){
  rsListen();

  rs.parts.forEach(a=>{
    ["x","y","z","h","r","u"].forEach(k=>{
      a[k]+=(a["t"+k]-a[k])*.075;
    });

    a.flip+=(a.tf-a.flip)*.075;

    if(!rs.decay||a!==rs.decay.part){
      a.build+=(1-a.build)*.09;
    }
  });

  rsTickDecay();

  rs.flash*=.91;
  rs.waves=rs.waves.filter(w=>millis()-w.born<1250);

  rsCamera();
  rsRender();
}

function rsCamera(){
  let quiet=millis()-rs.lastSound>3000;
  let ca=Math.cos(rs.angle),sa=Math.sin(rs.angle);
  let uu=[sa,0,-ca],vv=[ca*.535,.845,sa*.535];

  let us=[],vs=[];

  rs.parts.forEach(a=>{
    let hr=(2.9*a.h+1)*a.build;
    let lr=1.45*a.u*a.build;

    [-1,1].forEach(i=>[-1,1].forEach(j=>[-hr,1.1].forEach(k=>{

      let xx=a.x+i*lr,zz=a.z+j*lr,yy=a.y+k;

      if(a.flip>Math.PI/2)yy=a.y-k;

      us.push(xx*uu[0]+zz*uu[2]);
      vs.push(xx*vv[0]+yy*vv[1]+zz*vv[2]);

    })));
  });

  let u=(Math.min(...us)+Math.max(...us))/2;
  let v=(Math.min(...vs)+Math.max(...vs))/2;

  let target=[
    u*uu[0]+v*vv[0],
    v*vv[1],
    u*uu[2]+v*vv[2]
  ];

  let span=Math.max(
    6.8,
    (Math.max(...vs)-Math.min(...vs))*1.19,
    (Math.max(...us)-Math.min(...us))*1.22*RS_H/RS_W
  );

  if(!quiet&&!rs.overview){
    let a=rs.parts[rs.focus];

    target[0]=target[0]*.87+a.x*.13;
    target[1]=target[1]*.87+(a.y-1)*.13;
    target[2]=target[2]*.87+a.z*.13;

    span*=.96;
  }

  target.forEach((q,i)=>{
    rs.target[i]+=(q-rs.target[i])*.055;
  });

  rs.view+=(span-rs.view)*.055;
  rs.angle+=quiet||rs.overview?.0028:.0009;
}

function rsBox(g,x,y,z,w,h,d,col){
  g.push();
  g.translate(x,y,z);
  g.ambientMaterial(col);
  g.box(w,h,d);
  g.pop();
}

function rsQuad(g,a,b,c,e,n){
  g.normal(...n);
  [a,b,c,a,c,e].forEach(v=>g.vertex(...v));
}

function rsRoof(g,x,y,z,w,col){
  g.push();
  g.translate(x,y,z);
  g.ambientMaterial(col);

  let rr=w/2;
  let base=[[rr,.26,rr],[-rr,.26,rr],[-rr,.26,-rr],[rr,.26,-rr]];

  g.beginShape(TRIANGLES);

  rsEach(4,i=>{
    let a=base[i],b=base[(i+1)%4];

    g.normal((a[0]+b[0])/2,-rr,(a[2]+b[2])/2);
    g.vertex(...a);
    g.vertex(...b);
    g.vertex(0,-.26,0);
  });

  g.endShape();
  g.pop();
}

function rsDome(g,x,y,z,rr,hh,col){
  g.push();
  g.translate(x,y,z);
  g.ambientMaterial(col);

  g.beginShape(TRIANGLES);

  rsEach(5,j=>rsEach(12,i=>{
    let pt=(a,b)=>[
      rr*Math.cos(a)*Math.cos(b),
      -hh*Math.sin(a),
      rr*Math.cos(a)*Math.sin(b)
    ];

    let a=j*Math.PI/10,b=(j+1)*Math.PI/10;
    let t=i*Math.PI/6,u=(i+1)*Math.PI/6;

    let nn=pt((a+b)/2,(t+u)/2);

    rsQuad(g,pt(a,t),pt(a,u),pt(b,u),pt(b,t),nn);
  }));

  g.endShape();
  g.pop();
}

function rsArch(g,x,y,z,w,h,depth,turn,col){
  g.push();
  g.translate(x,y,z);
  g.rotateY(turn);

  let rr=w*.38,th=.17,spring=h-rr-th;

  rsBox(g,-rr-th/2,-spring/2,0,th,spring,depth,col);
  rsBox(g,rr+th/2,-spring/2,0,th,spring,depth,col);

  let pt=(a,r,e)=>[r*Math.cos(a),-spring-r*Math.sin(a),e];

  g.ambientMaterial(col);
  g.beginShape(TRIANGLES);

  rsEach(10,i=>{
    let a=i*Math.PI/10,b=(i+1)*Math.PI/10,r2=rr+th;
    let z0=-depth/2,z1=depth/2;

    [z0,z1].forEach(e=>{
      rsQuad(
        g,pt(a,rr,e),pt(b,rr,e),pt(b,r2,e),pt(a,r2,e),
        [0,0,e>0?1:-1]
      );
    });

    rsQuad(
      g,pt(a,r2,z0),pt(b,r2,z0),pt(b,r2,z1),pt(a,r2,z1),
      [Math.cos((a+b)/2),-Math.sin((a+b)/2),0]
    );

    rsQuad(
      g,pt(a,rr,z0),pt(b,rr,z0),pt(b,rr,z1),pt(a,rr,z1),
      [-Math.cos((a+b)/2),Math.sin((a+b)/2),0]
    );
  });

  g.endShape();
  g.pop();
}

function rsWindowRows(g,y,w,d,n){
  let p=rs.p;

  rsEach(n,i=>{
    let q=(i-(n-1)/2)*w/(n+.4);

    [-1,1].forEach(s=>{
      rsBox(g,q,y,s*d/2,.13,.28,.026,p[6]);
      rsBox(g,s*d/2,y,q,.026,.28,.13,p[6]);
    });
  });
}

function rsRail(g,y){
  let p=rs.p;

  [-.86,.86].forEach(s=>{
    rsBox(g,0,y-.21,s,1.64,.055,.055,p[2]);
    rsBox(g,s,y-.21,0,.055,.055,1.64,p[2]);

    [-.68,0,.68].forEach(q=>{
      rsBox(g,q,y-.10,s,.055,.21,.055,p[3]);
      rsBox(g,s,y-.10,q,.055,.21,.055,p[3]);
    });
  });
}

function rsBuilding(g,a){
  let p=rs.p,col=p[a.style===0?3:a.style===1?4:2];

  g.push();

  g.translate(a.x,a.y,a.z);
  g.rotateY(a.r);
  g.rotateZ(a.flip);
  g.scale(a.u*a.build,a.h*a.build,a.u*a.build);

  rsBox(g,0,.07,0,2.04,.14,2.04,p[2]);
  rsBox(g,0,.21,0,1.88,.14,1.88,p[3]);
  rsBox(g,0,.34,0,1.66,.12,1.66,p[2]);

  if(a.kind==="palace"){

    rsBox(g,0,-.43,0,1.66,.86,1.66,col);
    rsWindowRows(g,-.38,1.66,1.66,3);
    rsBox(g,0,-.91,0,1.83,.13,1.83,p[2]);
    rsBox(g,0,-1.14,0,1.2,.35,1.2,p[3]);
    rsBox(g,0,-1.36,0,1.4,.11,1.4,p[2]);

    if(a.decor===0)rsDome(g,0,-1.43,0,.62,.55,p[5]);
    else if(a.decor===1)rsRoof(g,0,-1.63,0,1.3,p[5]);
    else rsBox(g,0,-1.52,0,1.08,.17,1.08,p[5]);

  }else if(a.kind==="gallery"){

    [-.65,.65].forEach(z=>rsArch(g,0,0,z,1.55,1.17,.22,0,col));

    rsBox(g,0,-1.22,0,1.82,.13,1.82,p[2]);
    rsRail(g,-1.29);
    rsBox(g,0,-1.4,0,.74,.16,.74,p[5]);

  }else if(a.kind==="tower"){

    rsBox(g,0,-.42,0,1.37,.84,1.37,col);
    rsWindowRows(g,-.42,1.37,1.37,2);
    rsBox(g,0,-.87,0,1.54,.12,1.54,p[2]);
    rsBox(g,0,-1.26,0,.95,.69,.95,p[3]);
    rsWindowRows(g,-1.25,.95,.95,2);
    rsBox(g,0,-1.64,0,1.11,.12,1.11,p[2]);
    rsArch(g,0,-1.7,0,.86,.65,.22,0,p[4]);

    if(a.decor===0)rsDome(g,0,-2.35,0,.42,.39,p[5]);
    else rsRoof(g,0,-2.59,0,.9,p[5]);

  }else if(a.kind==="dome"){

    rsBox(g,0,-.16,0,1.65,.32,1.65,p[3]);

    [-.6,.6].forEach(z=>rsArch(g,0,-.32,z,1.4,1.05,.24,0,col));

    rsBox(g,0,-1.43,0,1.66,.12,1.66,p[2]);
    rsDome(g,0,-1.5,0,.77,.75,p[5]);
    rsBox(g,0,-2.32,0,.08,.18,.08,p[6]);

  }else if(a.kind==="gate"){

    rsArch(g,0,0,0,1.72,1.8,.46,0,col);
    rsBox(g,0,-1.87,0,1.87,.13,.65,p[2]);

    [-.64,.64].forEach(x=>{
      rsBox(g,x,-2.06,0,.32,.27,.32,p[3]);
      rsRoof(g,x,-2.45,0,.4,p[5]);
    });

  }else{

    rsRail(g,0);

    rsBox(g,0,-.11,0,1.52,.2,1.52,a.kind==="garden"?p[7]:p[2]);

    if(a.kind==="garden"){

      [-.52,.52].forEach(x=>{
        rsBox(g,x,-.35,0,.08,.5,.08,p[6]);

        g.push();
        g.translate(x,-.72,0);
        g.ambientMaterial(p[7]);
        g.sphere(.28,10,7);
        g.pop();
      });

      rsBox(g,0,-.22,0,.58,.11,.42,p[3]);

    }else{

      rsBox(g,0,-.2,0,.94,.17,.94,p[3]);
      rsBox(g,0,-.29,0,.77,.04,.77,p[5]);
      rsDome(g,0,-.31,0,.18,.23,p[2]);
    }
  }

  g.pop();
}

function rsBridge(g,a,b){
  let dx=b.x-a.x,dz=b.z-a.z,dy=b.y-a.y;
  let dlen=Math.hypot(dx,dz);

  if(dlen<1.9||dlen>6.8||Math.abs(dy)>4.8||a.flip>1||b.flip>1)return;

  let rsBridgeThin=Math.min(a.build,b.build);
  let run=Math.max(.1,dlen-1.8);
  let n=Math.abs(dy)>.4?Math.min(12,Math.ceil(Math.abs(dy)*5)+3):1;

  g.push();

  g.translate((a.x+b.x)/2,(a.y+b.y)/2+.04,(a.z+b.z)/2);
  g.rotateY(-Math.atan2(dz,dx));

  rsEach(n,i=>{
    rsBox(
      g,
      -run/2+(i+.5)*run/n,
      dy*((i+.5)/n-.5),
      0,
      run/n+.025,
      .13*rsBridgeThin,
      .77*rsBridgeThin,
      rs.p[2]
    );
  });

  if(n===1){
    [-.33,.33].forEach(z=>{
      rsBox(g,0,-.23,z,run,.07*rsBridgeThin,.07*rsBridgeThin,rs.p[3]);
    });
  }

  g.pop();
}

function rsRender(){
  let c=drawingContext,p=rs.p,g=rs.scene;
  let grad=c.createLinearGradient(0,0,RS_W,RS_H);

  grad.addColorStop(0,p[0]);
  grad.addColorStop(1,p[1]);

  c.fillStyle=grad;
  c.fillRect(0,0,RS_W,RS_H);

  c.save();
  c.globalAlpha=.17;
  c.strokeStyle=p[6];
  c.lineWidth=1;

  rsEach(4,i=>{
    c.beginPath();
    c.ellipse(
      RS_W/2,RS_H*.56,
      260+i*130,90+i*48,
      0,0,Math.PI*2
    );
    c.stroke();
  });

  c.restore();

  g.clear();
  g.resetMatrix();
  g.noStroke();

  let [cx,cy,cz]=rs.target;
  let span=rs.view;
  let rsDist=Math.max(30,rs.view*2.5);

  let cam=typeof g.camera==="function"?g:g._renderer.mainCamera;

  cam.camera(
    cx+Math.cos(rs.angle)*rsDist,
    cy-rsDist*.6333,
    cz+Math.sin(rs.angle)*rsDist,
    cx,cy,cz,0,1,0
  );

  cam.ortho(
    -span*RS_W/RS_H/2,
    span*RS_W/RS_H/2,
    -span/2,span/2,.1,200
  );

  g.noLights();
  g.ambientLight(143,145,150);
  g.directionalLight(190,174,151,-.6,.8,-.5);
  g.directionalLight(85,110,146,.5,.2,.7);

  rs.links.forEach(l=>{
    rsBridge(g,rs.parts[l[0]],rs.parts[l[1]]);
  });

  rs.parts.forEach(a=>rsBuilding(g,a));

  if(rs.core){

    g.push();
    g.translate(0,-1.5+Math.sin(millis()*.0015)*.12,0);
    g.emissiveMaterial(p[5]);
    g.sphere(.54,20,16);
    g.rotateX(Math.PI/2);
    g.noStroke();
    g.torus(.91,.018,24,6);
    g.pop();
  }

  rs.waves.forEach(w=>{
    let t=(millis()-w.born)/1250;

    g.push();
    g.translate(w.x,w.y+.15,w.z);
    g.rotateX(Math.PI/2);
    g.noStroke();
    g.ambientMaterial(p[5]);
    g.torus(.5+t*6,Math.max(.003,.023*(1-t)),24,5);
    g.pop();
  });

  image(g,0,0);

  c.fillStyle=p[6];
  c.font="700 26px Arial";
  c.textAlign="left";
  c.fillText("RESONANCE",30,46);

  c.font="600 13px Arial";
  c.fillText(rs.label,31,66);

  c.textAlign="right";
  c.fillText(rs.parts.length+" SPACES",RS_W-30,41);

  rsAudioPanel(c,p);

  c.fillStyle=p[6];
  c.font="600 13px Arial";
  c.textAlign="right";

  c.fillText("R  NEW     S  SAVE",RS_W-30,RS_H-27);
}

function rsAudioPanel(c,p){
  let y=RS_H-54;

  c.textAlign="left";
  c.fillStyle=p[6];
  c.font="600 12px Arial";

  c.fillText(
    rs.error||(
      rs.ready?"HUM / SING / CLAP":
      rs.waiting?"ALLOW MICROPHONE":"CLICK TO START MICROPHONE"
    ),30,y-13
  );

  c.font="600 11px Arial";
  c.fillText("VOLUME",30,y+4);

  c.fillStyle=p[3];
  c.globalAlpha=.35;
  c.fillRect(30,y+10,116,6);

  c.globalAlpha=1;
  c.fillStyle=p[5];
  c.fillRect(30,y+10,116*Math.min(1,rs.level*14),6);

  let bandX=175,bandW=215;
  let pitch=rs.pitchLive?Math.round(rs.pitchHz):0;
  let category=pitch<330?"LOW":pitch>800?"HIGH":"MID";

  c.fillStyle=p[6];

  c.fillText(
    pitch?"PITCH  "+pitch+" Hz  /  "+category:"PITCH  —",
    bandX,y+4
  );

  let fraction=f=>Math.max(
    0,Math.min(1,Math.log(f/75)/Math.log(2600/75))
  );

  let lo=fraction(330),hi=fraction(800);

  c.globalAlpha=.6;

  c.fillStyle=p[3];
  c.fillRect(bandX,y+10,bandW*lo,6);

  c.fillStyle=p[4];
  c.fillRect(bandX+bandW*lo,y+10,bandW*(hi-lo),6);

  c.fillStyle=p[5];
  c.fillRect(bandX+bandW*hi,y+10,bandW*(1-hi),6);

  c.globalAlpha=1;
  c.fillStyle=p[6];
  c.font="500 9px Arial";

  c.fillText("LOW",bandX,y+31);
  c.fillText("MID",bandX+bandW*lo+3,y+31);
  c.fillText("HIGH",bandX+bandW*hi+3,y+31);

  if(pitch){

    let px=bandX+bandW*fraction(rs.pitchHz);

    c.beginPath();
    c.arc(px,y+13,5,0,Math.PI*2);
    c.fill();

    c.strokeStyle=p[0];
    c.lineWidth=1.4;
    c.stroke();
  }
}
window.addEventListener('message',({source,data})=>{
  if(source!==parent || !rs.parts)return;
  if(data==='decay')rsBeginDecay();
  else if(['low','mid','high','pulse'].includes(data)){rs.lastSound=millis();rsAct(data)}
});
