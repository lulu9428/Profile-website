const ARCH_W = 800, ARCH_H = 1131;
const ARCH_SPEED = 360, ARCH_ANIM = 520;
const ARCH_CELL = 1.52, ARCH_KEEP = 16;
const ARCH_ART = [12,72,776,960], ARCH_BAR = 36;

const archColors = [
  ["Peach / Jade","#F8F0DE","#F8DDB9","#77A9A2","#D9917D","#355C5A","#B86553"],
  ["Botanical","#E5E7D3","#E2E1BC","#658B78","#A5B7A0","#294C48","#C49D58"],
  ["Blue Paradox","#F4C7B9","#FFF2DE","#6A9EBA","#376A8D","#213F61","#C86358"],
  ["Mineral","#E4E9E9","#F3EFDC","#7294A7","#A6B2CE","#344E66","#B18468"],
  ["Violet Dusk","#EEE3E8","#F1D8D6","#998DAD","#C29CB0","#564D76","#BB786F"],
  ["Sandstone","#F3E6CD","#EED3A4","#8C9A84","#BC8870","#514D3D","#B66A42"],
  ["Celadon / Rose","#F0E8DE","#E4DCC7","#729C9A","#C99C9B","#3E5B61","#9D6F78"],
  ["Acid / Concrete","#F3E66A","#F5EFE1","#A8ACA3","#737A7D","#282D29","#DC6045"],
  ["Cobalt / Ivory","#E4E8E6","#FAF4DF","#82A8C9","#416B9D","#192F54","#DF715A"],
  ["Vermilion / Stone","#E8DFD7","#F8F0E2","#B6B0AA","#787D80","#2D3030","#E1533B"]
];

const archNames = [
  "THE RAMBLING PALACE",
  "THE HANGING GARDENS",
  "THE OPEN LABYRINTH",
  "THE SKY CROSSING"
];

const archKinds = [
  ["arcade","tower","terrace","house","pavilion","gate","court","dome"],
  ["garden","terrace","dome","arcade","water","house","pavilion","garden"],
  ["gate","arcade","court","terrace","house","dome","tower","arcade"],
  ["gate","terrace","arcade","tower","pavilion","house","dome","water"]
];

const archDirs=[[1,0],[0,1],[-1,0],[0,-1]];
let arch = {};

function archRange(n,fn){
  Array.from({length:Math.max(0,Math.floor(n))},(_,i)=>i).forEach(fn);
}

function setup() {
  pixelDensity(1);
  arch.canvas = createCanvas(ARCH_W,ARCH_H);
  frameRate(24);

  document.body.style.cssText = "margin:0;padding:0;background:white;display:block";
  document.documentElement.style.background = "white";
  arch.canvas.elt.style.cssText="display:block;margin:0;padding:0";

  arch.paper = archMakeCanvas(800,1131);
  arch.ctx = arch.paper.getContext("2d");
  arch.grain = archMakeCanvas(128,128);

  let g = arch.grain.getContext("2d");
  let img = g.createImageData(128,128);

  archRange(img.data.length/4,j=>{
    let i=j*4,tone=Math.random()<0.5?0:255;
    img.data[i]=tone;
    img.data[i+1]=tone;
    img.data[i+2]=tone;
    img.data[i+3]=Math.random()*13;
  });

  g.putImageData(img,0,0);

  archInitGL();
  archButtons();
  archFit();
  archReset();
}

function draw(){
  arch.time+=Math.min(deltaTime,100);

  if(arch.time-arch.last>=ARCH_SPEED){
    archGrow();
    arch.last=arch.time;
  }

  archCamera(false);
  archRender();
}

function windowResized(){
  archFit();
}

function archFit(){
  if(!arch.canvas||!arch.bar)return;

  let availH=Math.max(80,window.innerHeight-ARCH_BAR-2);
  let displayW=Math.floor(Math.min(window.innerWidth,availH*ARCH_W/ARCH_H));
  let displayH=Math.floor(displayW*ARCH_H/ARCH_W);
  let el=arch.canvas.elt;

  el.style.setProperty("width",displayW+"px","important");
  el.style.setProperty("height",displayH+"px","important");
  el.style.setProperty("max-width","none","important");

  el.parentElement.style.cssText=
    "display:block;margin:0;padding:0;width:"+displayW+"px";

  arch.bar.style.width=displayW+"px";
}

function keyPressed(){
  if(key==="r"||key==="R"){
    archReset();
    return false;
  }

  if(key==="s"||key==="S"){
    archSave();
    return false;
  }
}

function archMakeCanvas(w,h){
  let c=document.createElement("canvas");
  c.width=w;
  c.height=h;
  return c;
}

function archButtons(){
  arch.bar=document.createElement("div");

  arch.bar.style.cssText=
    "box-sizing:border-box;width:"+ARCH_W+
    "px;height:"+ARCH_BAR+
    "px;display:flex;gap:6px;padding:4px 8px;align-items:center";

  arch.canvas.elt.insertAdjacentElement("afterend",arch.bar);
  arch.btn=[];

  let labels=["↻ 重新生成","↓ 保存海報"];
  let actions=[archReset,archSave];

  archRange(2,i=>{
    let b=document.createElement("button");
    b.textContent=labels[i];

    b.style.cssText=
      "height:28px;cursor:pointer;border-radius:16px;"+
      "border:1px solid;font:600 12px Arial;"+
      "padding:0 12px;white-space:nowrap";

    if(i===1)b.style.flex="1";

    b.onclick=function(){
      b.blur();
      actions[i]();
    };

    arch.bar.appendChild(b);
    arch.btn.push(b);
  });
}

function archStyle(){
  let p=arch.p;
  arch.bar.style.background=p[1];

  arch.btn.forEach((b,i)=>{
    b.style.borderColor=p[5];
    b.style.color=i===1?p[1]:p[5];
    b.style.background=i===1?p[5]:p[1];
  });
}

function archReset(archForced){
  noLoop();

  let oldPalette=arch.p,oldMode=arch.mode;

  arch.seed=Math.floor(Math.random()*900000)+100000;
  randomSeed(arch.seed);

  arch.p=random(archColors.filter(p=>p!==oldPalette));

  arch.mode=Number.isInteger(archForced)
    ?archForced
    :random([0,1,2,3].filter(m=>m!==oldMode));

  arch.parts=[];
  arch.layers=[];
  arch.stairs=[];
  arch.bridges=[];
  arch.map=new Map();

  arch.time=0;
  arch.last=0;
  arch.lock=null;
  arch.follow=false;
  arch.cam=[0,0,65];
  arch.dirty=true;
  arch.levels=0;
  arch.spaces=0;
  arch.first=0;

  let l=archLayer(0,0,1.05,random(archDirs));
  archAdd(l,0,0,"court").born=-ARCH_ANIM;

  archStyle();
  archCamera(true);
  archRender();
  loop();
}

function archID(n,x,y){
  return n+":"+x+":"+y;
}

function archGet(n,x,y){
  return arch.map.get(archID(n,x,y));
}

function archLayerAt(n){
  return arch.layers[n-arch.first];
}

function archLayer(x,y,z,d){
  let n=arch.levels++;
  let ranges=[[9,15],[10,15],[8,13],[7,12]];
  let rr=ranges[arch.mode];

  let l={
    n:n,x:x,y:y,z:z,d:d,
    cells:[],
    limit:floor(random(rr[0],rr[1]+1))+(n===0?3:0),
    reserve:new Set(),
    landmark:null
  };

  arch.layers.push(l);
  return l;
}

function archAdd(l,x,y,kind){
  let p={
    gx:x,gy:y,
    x:x*ARCH_CELL,
    y:y*ARCH_CELL,
    z:l.z,l:l.n,
    kind:kind||random(archKinds[arch.mode]),
    v:random(),
    o:random([0,1]),
    detail:random(),
    edges:[],
    bridgeEdges:[],
    pass:false,
    born:arch.time
  };

  arch.map.set(archID(l.n,x,y),p);
  arch.parts.push(p);
  l.cells.push(p);
  arch.spaces++;
  arch.dirty=true;
  return p;
}

function archNeighbor(p,d){
  return archGet(p.l,p.gx+d[0],p.gy+d[1]);
}

function archGrow(){
  let l=arch.layers[arch.layers.length-1],choices=[];

  if(l.cells.length<l.limit){
    l.cells.forEach(p=>archDirs.forEach(d=>{
      let x=p.gx+d[0],y=p.gy+d[1];
      let dx=x-l.x,dy=y-l.y;

      if(
        archNeighbor(p,d)||
        l.reserve.has(x+":"+y)||
        Math.abs(dx)>4||
        Math.abs(dy)>4
      )return;

      let previous=l.n?archLayerAt(l.n-1).landmark:null;

      if(previous&&previous.cells.some(q=>q.gx===x&&q.gy===y))
        return;

      let neighbors=archDirs.filter(
        k=>archGet(l.n,x+k[0],y+k[1])
      ).length;

      let overlap=l.n&&archGet(l.n-1,x,y);
      let radial=Math.hypot(dx,dy);
      let direction=dx*l.d[0]+dy*l.d[1];
      let shapeBias;

      if(arch.mode===0)
        shapeBias=-.13*radial+.10*direction+.20*neighbors;
      else if(arch.mode===1)
        shapeBias=-.22*radial+.30*neighbors;
      else if(arch.mode===2)
        shapeBias=-Math.abs(radial-2.5)*.28-.25*Math.max(0,neighbors-2);
      else
        shapeBias=.24*Math.abs(direction)
          -.18*Math.abs(dx*l.d[1]-dy*l.d[0])-.10*radial;

      choices.push({
        x:x,y:y,
        s:random(1.35)+shapeBias+(overlap?.22:0)
      });
    }));

    if(choices.length){
      choices.sort((a,b)=>b.s-a.s);
      let q=random(choices.slice(0,Math.min(4,choices.length)));
      archAdd(l,q.x,q.y);
      return;
    }
  }

  choices=[];

  l.cells.forEach(p=>archDirs.forEach(d=>{
    if(p.edges.length||p.pass)return;

    [3,2].forEach(span=>{
      let x=p.gx+d[0]*span,y=p.gy+d[1]*span;

      let path=Array.from({length:span-1},(_,i)=>[
        p.gx+d[0]*(i+1),
        p.gy+d[1]*(i+1)
      ]);

      if(path.some(q=>archGet(l.n,q[0],q[1])))return;
      if(archGet(l.n,x,y))return;

      let neighbors=archDirs.filter(
        k=>archGet(l.n,x+k[0],y+k[1])
      ).length;

      let score=random(1.3)+neighbors*.25
        -Math.hypot(x,y)*.075+(span===3?.22:0);

      choices.push({
        p:p,d:d,x:x,y:y,span:span,path:path,s:score
      });
    });
  }));

  if(!choices.length){
    l.cells.forEach(p=>archDirs.forEach(d=>{
      let x=p.gx+d[0]*3,y=p.gy+d[1]*3;

      let path=[
        [p.gx+d[0],p.gy+d[1]],
        [p.gx+d[0]*2,p.gy+d[1]*2]
      ];

      if(
        !path.some(q=>archGet(l.n,q[0],q[1]))&&
        !archGet(l.n,x,y)
      ){
        choices.push({
          p:p,d:d,x:x,y:y,span:3,path:path,
          s:-Math.hypot(x,y)
        });
      }
    }));
  }

  choices.sort((a,b)=>b.s-a.s);

  let q=random(choices.slice(0,Math.min(4,choices.length)));
  let d=q.d;

  let rise=q.span===2?random(1.15,1.45):random(1.5,2.05);
  let next=archLayer(q.x,q.y,l.z+rise,random(archDirs));

  q.path.forEach(v=>next.reserve.add(v.join(":")));

  let dest=archAdd(next,q.x,q.y,"terrace");

  q.p.edges.push(d.join(","));
  dest.edges.push([-d[0],-d[1]].join(","));

  arch.stairs.push({
    from:q.p,to:dest,
    dx:d[0],dy:d[1],
    span:q.span,born:arch.time
  });

  archConnect(l);
  archLandmark(l);

  if(l.n>0)archFinish(archLayerAt(l.n-1));

  if(arch.lock===null)
    arch.lock=Math.min(arch.cam[2],62);

  archPrune();
}

function archPrune(){
  if(arch.layers.length<=ARCH_KEEP)return;

  let old=arch.layers.shift();
  arch.first=old.n+1;

  old.cells.forEach(p=>
    arch.map.delete(archID(p.l,p.gx,p.gy))
  );

  arch.parts=arch.parts.filter(p=>p.l>=arch.first);
  arch.stairs=arch.stairs.filter(s=>s.from.l>=arch.first);
  arch.bridges=arch.bridges.filter(b=>b.a.l>=arch.first);
}

function archConnect(l){
  let options=[];

  l.cells.forEach(p=>[[1,0],[0,1]].forEach(d=>{
    let x=p.gx+d[0],y=p.gy+d[1];
    let q=archGet(l.n,x+d[0],y+d[1]);

    if(!q||archGet(l.n,x,y)||p.edges.length||q.edges.length)
      return;

    if(l.reserve.has(x+":"+y))return;

    if(arch.stairs.some(s=>
      s.from.l===l.n&&
      Array.from({length:s.span-1},(_,i)=>i+1).some(i=>
        x===s.from.gx+i*s.dx&&y===s.from.gy+i*s.dy
      )
    ))return;

    options.push({a:p,b:q,d:d,born:arch.time});
  }));

  if(options.length){
    let b=random(options);
    b.a.bridgeEdges.push(b.d.join(","));
    b.b.bridgeEdges.push([-b.d[0],-b.d[1]].join(","));
    arch.bridges.push(b);
  }
}

function archLandmark(l){
  let choices=[];

  l.cells.forEach(p=>[0,1].forEach(o=>{
    let q=archGet(l.n,p.gx+(o?0:1),p.gy+(o?1:0));

    if(
      !q||p.edges.length||q.edges.length||
      p.bridgeEdges.length||q.bridgeEdges.length
    )return;

    [-1,1].forEach(s=>{
      let d=o?[s,0]:[0,s];

      if(!archNeighbor(p,d)&&!archNeighbor(q,d)){
        choices.push({
          p:p,cells:[p,q],o:o,s:s,
          h:random(1.6,2.32),
          form:floor(random(3)),
          born:arch.time
        });
      }
    });
  }));

  if(choices.length&&random()<.8)
    l.landmark=random(choices);
}

function archFinish(l){
  let opts=l.cells.filter(p=>
    !p.edges.length&&
    !p.bridgeEdges.length&&
    !archGet(p.l+1,p.gx,p.gy)&&
    (!l.landmark||!l.landmark.cells.includes(p))&&
    ["terrace","court","house","pavilion","tower"].includes(p.kind)
  );

  let count=opts.length>4&&random()<.35?2:1;

  archRange(count,()=>{
    if(!opts.length)return;

    let p=random(opts);
    p.roof=floor(random(3));
    p.roofBorn=arch.time;

    opts=opts.filter(q=>
      Math.abs(q.gx-p.gx)+Math.abs(q.gy-p.gy)>1
    );
  });
}

function archRGB(c){
  return typeof c==="string"?[
    parseInt(c.slice(1,3),16)/255,
    parseInt(c.slice(3,5),16)/255,
    parseInt(c.slice(5,7),16)/255
  ]:c;
}

function archMix(a,b,t){
  a=archRGB(a);
  b=archRGB(b);
  return a.map((v,i)=>v*(1-t)+b[i]*t);
}

function archFace(points,col,p){
  let c=archRGB(col),b=arch.bounds;

  archRange(points.length-2,j=>{
    let i=j+1;
    let t=[points[0],points[i],points[i+1]];

    if(!arch.gl)arch.faces.push({t:t,c:c,p:p});

    t.forEach(v=>{
      if(arch.gl){
        arch.mesh.push(
          v[0],v[1],v[2],
          c[0],c[1],c[2],p.born,p.z
        );
      }

      let x=(v[0]-v[1])*.866;
      let y=(v[0]+v[1])*.5-v[2];
      let d=v[0]+v[1]+v[2];

      b[0]=Math.min(b[0],x);
      b[1]=Math.max(b[1],x);
      b[2]=Math.min(b[2],y);
      b[3]=Math.max(b[3],y);
      b[4]=Math.min(b[4],d);
      b[5]=Math.max(b[5],d);
    });
  });
}

function archBox(x,y,z,w,d,h,p,top,tint){
  if(w<=0||d<=0||h<=0)return;

  let a=[x,y,z+h],b=[x+w,y,z+h];
  let c=[x+w,y+d,z+h],e=[x,y+d,z+h];
  let f=[x,y,z],g=[x+w,y,z];
  let j=[x+w,y+d,z],k=[x,y+d,z];

  let l=archMix(arch.p[3],arch.p[5],tint||0);
  let r=archMix(arch.p[4],arch.p[5],tint||0);

  archFace([e,c,j,k],l,p);
  archFace([b,c,j,g],r,p);
  archFace([a,b,c,e],top||arch.p[2],p);
  archFace([a,b,g,f],archMix(l,arch.p[5],.25),p);
  archFace([a,e,k,f],archMix(r,arch.p[5],.25),p);
  archFace([f,g,j,k],arch.p[5],p);
}

function archArc(x,y,z,w,h,d,o,p){
  let r=Math.min(w*.33,h*.44),spring=h*.48,c=w/2;

  function archPt(u,v,t){
    return o?[x+v,y+u,z+t]:[x+u,y+v,z+t];
  }

  let front=o?arch.p[4]:arch.p[3];
  let side=archMix(front,arch.p[5],.32);

  function archStrip(u,v,a,b){
    [0,d].forEach(e=>archFace([
      archPt(u,e,a),archPt(v,e,b),
      archPt(v,e,h),archPt(u,e,h)
    ],e?front:side,p));

    archFace([
      archPt(u,0,a),archPt(v,0,b),
      archPt(v,d,b),archPt(u,d,a)
    ],side,p);
  }

  archStrip(0,c-r,0,0);

  archRange(16,i=>{
    let a=Math.PI*(1-i/16);
    let b=Math.PI*(1-(i+1)/16);

    archStrip(
      c+r*Math.cos(a),c+r*Math.cos(b),
      spring+r*Math.sin(a),spring+r*Math.sin(b)
    );
  });

  archStrip(c+r,w,0,0);

  [0,w,c-r,c+r].forEach(u=>{
    let t=(u===0||u===w)?h:spring;

    archFace([
      archPt(u,0,0),archPt(u,d,0),
      archPt(u,d,t),archPt(u,0,t)
    ],side,p);
  });

  archFace([
    archPt(0,0,h),archPt(w,0,h),
    archPt(w,d,h),archPt(0,d,h)
  ],arch.p[2],p);
}

function archRail(p){
  let x=p.x,y=p.y,z=p.z,c=ARCH_CELL;

  archDirs.forEach(d=>{
    if(
      p.edges.includes(d.join(","))||
      p.bridgeEdges.includes(d.join(","))||
      archNeighbor(p,d)
    )return;

    if(p.v<.24&&d[0]+d[1]>0)return;

    let a=d[0]?(d[0]>0?c-.08:.03):.03;
    let b=d[1]?(d[1]>0?c-.08:.03):.03;
    let w=d[0]?.07:c-.06;
    let h=d[1]?.07:c-.06;

    archBox(x+a,y+b,z+.24,w,h,.05,p);

    archRange(4,i=>archBox(
      x+a+(d[1]?i*(c-.15)/3:0),
      y+b+(d[0]?i*(c-.15)/3:0),
      z,.065,.065,.24,p
    ));
  });
}

function archTree(x,y,z,h,p){
  archBox(x-.04,y-.04,z,.08,.08,h*.45,p,arch.p[5]);

  archRange(8,j=>{
    let a=j*Math.PI/4,b=(j+1)*Math.PI/4,r=h*.25;

    let u=[x+r*Math.cos(a),y+r*Math.sin(a),z+h*.48];
    let v=[x+r*Math.cos(b),y+r*Math.sin(b),z+h*.48];

    archFace(
      [u,v,[x,y,z+h]],
      archMix(arch.p[3],j%2?arch.p[5]:arch.p[2],.28),p
    );
  });
}

function archDome(x,y,z,r,h,p){
  archRange(5,j=>{
    let a=j*Math.PI/10,b=(j+1)*Math.PI/10;
    let r0=r*Math.cos(a),r1=r*Math.cos(b);
    let z0=z+h*Math.sin(a),z1=z+h*Math.sin(b);

    archRange(12,i=>{
      let t=i*Math.PI/6,u=(i+1)*Math.PI/6;

      archFace([
        [x+r0*Math.cos(t),y+r0*Math.sin(t),z0],
        [x+r0*Math.cos(u),y+r0*Math.sin(u),z0],
        [x+r1*Math.cos(u),y+r1*Math.sin(u),z1],
        [x+r1*Math.cos(t),y+r1*Math.sin(t),z1]
      ],archMix(arch.p[6],i<6?arch.p[2]:arch.p[5],.2+j*.035),p);
    });
  });

  archBox(x-.042,y-.042,z+h,.084,.084,.14,p,arch.p[5]);
}

function archRoof(x,y,z,w,p,roofType){
  let a=[x,y,z],b=[x+w,y,z];
  let c=[x+w,y+w,z],d=[x,y+w,z];
  let ink=archMix(arch.p[6],arch.p[5],.18);

  if(roofType===1){
    archRange(3,i=>archBox(
      x+i*.12,y+i*.12,z+i*.12,
      w-i*.24,w-i*.24,.12,p,
      i%2?arch.p[2]:arch.p[6]
    ));
  }else if(roofType===0){
    let e=[x+w/2,y,z+w*.43];
    let f=[x+w/2,y+w,z+w*.43];

    archFace([a,b,e],arch.p[3],p);
    archFace([d,c,f],arch.p[4],p);
    archFace([a,d,f,e],arch.p[6],p);
    archFace([b,c,f,e],ink,p);
  }else{
    archDome(x+w/2,y+w/2,z,w*.49,w*.47,p);
  }
}

function archWindow(x,y,z,w,h,o,p){
  let pts=[],r=w/2;

  function archWp(u,v){
    return o?[x,y+u,z+v]:[x+u,y,z+v];
  }

  pts.push(archWp(0,0),archWp(w,0));

  archRange(9,i=>{
    let a=i*Math.PI/8;
    pts.push(archWp(r+Math.cos(a)*r,h-r+Math.sin(a)*r));
  });

  archFace(pts,arch.p[5],p);

  archBox(
    x-(o?.02:.04),y-(o?.04:.02),z-.04,
    o?.05:w+.08,o?w+.08:.05,.04,p,arch.p[2]
  );
}

function archWall(x,y,z,w,d,h,p){
  archBox(x,y,z,w,d,h,p,null,.1);

  archRange(Math.max(1,Math.round(w/.48)),i=>{
    let n=Math.max(1,Math.round(w/.48));
    let t=(i+.5)*w/n-.09;

    archWindow(x+t,y+d+.004,z+h*.23,.18,h*.52,0,p);
  });

  archRange(Math.max(1,Math.round(d/.48)),i=>{
    let n=Math.max(1,Math.round(d/.48));
    let t=(i+.5)*d/n-.09;

    archWindow(x+w+.004,y+t,z+h*.23,.18,h*.52,1,p);
  });

  archBox(x-.04,y-.04,z+h-.08,w+.08,d+.08,.08,p);
}

function archPart(p){
  let x=p.x,y=p.y,z=p.z,c=ARCH_CELL;
  let prev=p.l?(archLayerAt(p.l-1)?.z??z-1.6):0;
  let h=z-prev-.24;

  let supported=archGet(p.l-1,p.gx,p.gy);

  if(!p.l||supported){
    if(p.v<.55){
      archArc(x+.09,y+.09,prev,c-.18,h,.32,0,p);
      archArc(x+c-.40,y+.09,prev,c-.18,h,.31,1,p);
      archBox(x+.12,y+.12,prev,.30,.30,h,p);
    }else{
      archWall(x+.14,y+.14,prev,c-.28,c-.28,h,p);
    }
  }else{
    archBox(x+.44,y+.44,z-.52,.64,.64,.29,p,null,.18);
    archBox(x+.06,y+.58,z-.36,c-.12,.36,.15,p,null,.12);
    archBox(x+.58,y+.06,z-.36,.36,c-.12,.15,p,null,.12);
  }

  if(!p.l)
    archBox(x-.035,y-.035,-.14,c+.07,c+.07,.14,p,arch.p[2],.2);

  archBox(x+.025,y+.025,z-.24,c-.05,c-.05,.12,p,null,.09);
  archBox(x,y,z-.12,c,c,.12,p);

  let m=archLayerAt(p.l).landmark;

  if(archGet(p.l+1,p.gx,p.gy)||(m&&m.cells.includes(p)))
    return;

  if(p.edges.length||p.bridgeEdges.length){
    archRail(p);
    return;
  }

  let hh=.80+p.v*.5;

  if(p.kind==="arcade"||p.kind==="gate"){
    let ww=c-.19,aa=p.kind==="gate"?hh+.45:hh;

    archArc(
      x+(p.o?.22:.09),y+(p.o?.09:.22),
      z,ww,aa,.27,p.o,p
    );

    if(p.kind==="arcade"){
      archArc(
        x+(p.o?.98:.09),y+(p.o?.09:.98),
        z,ww,aa,.27,p.o,p
      );
    }

    archBox(x+.04,y+.04,z+aa,c-.08,c-.08,.09,p);

    if(p.kind==="gate")
      archBox(x+.17,y+.17,z+aa+.09,c-.34,c-.34,.1,p,arch.p[6]);

  }else if(p.kind==="pavilion"||p.kind==="dome"){
    archArc(x+.16,y+.13,z,c-.32,hh,.22,0,p);
    archArc(x+.16,y+c-.35,z,c-.32,hh,.22,0,p);
    archBox(x+.10,y+.1,z+hh,c-.2,c-.2,.1,p);

    if(p.kind==="dome"){
      archDome(x+c/2,y+c/2,z+hh+.1,.56,.56,p);
    }else if(p.roof!==undefined){
      archRoof(
        x+.14,y+.14,z+hh+.1,c-.28,
        {z:z+hh,born:p.roofBorn},p.roof
      );
    }

  }else if(p.kind==="house"||p.kind==="tower"){
    let a=p.kind==="tower"?1.2+p.v*.65:hh;

    archWall(x+.24,y+.24,z,c-.48,c-.48,a,p);

    if(p.roof!==undefined||p.kind==="house"){
      archRoof(
        x+.14,y+.14,z+a,c-.28,
        {
          z:z+a,
          born:p.roofBorn===undefined?p.born:p.roofBorn
        },
        p.roof===undefined?Math.floor(p.detail*3):p.roof
      );
    }else{
      archBox(x+.18,y+.18,z+a,c-.36,c-.36,.12,p,arch.p[6]);
    }

  }else if(p.kind==="garden"){
    archBox(
      x+.13,y+.13,z,c-.26,c-.26,.09,p,
      archMix(arch.p[3],arch.p[2],.35)
    );

    archTree(x+.43,y+.48,z+.09,.9,p);
    archTree(x+1.05,y+1.02,z+.09,1.05,p);
    archRail(p);

  }else if(p.kind==="water"){
    archBox(x+.17,y+.26,z,c-.34,c-.52,.07,p,arch.p[5]);

    archBox(
      x+.23,y+.32,z+.071,c-.46,c-.64,.012,p,
      archMix(arch.p[3],arch.p[2],.45)
    );

    archRange(3,i=>archBox(
      x+.35,y+.45+i*.24,z+.09,.64,.012,.004,p,arch.p[2]
    ));

    archRail(p);

  }else{
    if(p.roof!==undefined){
      let q={z:z,born:p.roofBorn};

      archArc(x+.18,y+.22,z,c-.36,.75,.26,0,q);
      archArc(x+.18,y+c-.48,z,c-.36,.75,.26,0,q);
      archRoof(x+.13,y+.13,z+.75,c-.26,q,p.roof);
    }else{
      if(p.kind==="court")
        archBox(x+.2,y+.2,z,.7,.25,.23,p);

      archRail(p);
    }
  }
}

function archMonument(m){
  let p={z:m.p.z,born:m.born};
  let c=ARCH_CELL,w=2*c-.22,h=m.h,o=m.o;

  let x=m.p.x+(o?(m.s>0?c-.46:.12):.09);
  let y=m.p.y+(!o?(m.s>0?c-.46:.12):.09);

  archArc(x,y,p.z,w,h,.34,o,p);

  archBox(
    x-.065,y-.065,p.z+h,
    o?.47:w+.13,o?w+.13:.47,.13,p,arch.p[6]
  );

  if(m.form===0){
    archDome(
      x+(o?.16:w/2),y+(o?w/2:.16),
      p.z+h+.13,.43,.46,p
    );
  }else if(m.form===1){
    archRange(3,i=>archBox(
      x+(o?0:.24+i*w/3),
      y+(o?.24+i*w/3:0),
      p.z+h+.13,
      o?.3:.29,o?.29:.3,.24,p
    ));
  }
}

function archStair(s){
  let a=s.from,b=s.to,c=ARCH_CELL;
  let w=.95,h=b.z-a.z;
  let n=Math.max(12,Math.ceil(h/.12));
  let axis=s.dx!==0,stairDir=s.dx||s.dy;

  let start=axis
    ?a.x+(stairDir>0?c:0)
    :a.y+(stairDir>0?c:0);

  let across=(axis?a.y:a.x)+(c-w)/2;
  let run=c*(s.span-1);

  archRange(n,i=>{
    let u=start+stairDir*run*i/n;
    let v=start+stairDir*run*(i+1)/n;
    let z=a.z+h*(i+1)/n;
    let p={z:a.z,born:s.born+i*5};

    archBox(
      axis?Math.min(u,v):across,
      axis?across:Math.min(u,v),
      z-.16,
      axis?Math.abs(v-u)+.004:w,
      axis?w:Math.abs(v-u)+.004,
      .16,p
    );
  });

  let p={z:a.z,born:s.born};
  let end=start+stairDir*run;

  function archStepPt(u,v,z){
    return axis?[u,v,z]:[v,u,z];
  }

  [across+.035,across+w-.09].forEach(t=>{
    archFace([
      archStepPt(start,t,a.z-.06),
      archStepPt(end,t,b.z-.06),
      archStepPt(end,t,b.z-.22),
      archStepPt(start,t,a.z-.22)
    ],arch.p[3],p);
  });
}

function archBridge(b){
  let c=ARCH_CELL;
  let x=(b.a.gx+b.d[0])*c;
  let y=(b.a.gy+b.d[1])*c;
  let z=b.a.z,p={z:z,born:b.born};
  let axis=b.d[0]!==0,ww=.9,off=(c-ww)/2;

  archBox(
    x+(axis?0:off),y+(axis?off:0),
    z-.18,axis?c:ww,axis?ww:c,.18,p
  );

  [off,off+ww-.06].forEach(t=>{
    let u=x+(axis?0:t),v=y+(axis?t:0);

    archBox(u,v,z+.23,axis?c:.06,axis?.06:c,.05,p);

    archRange(4,i=>archBox(
      u+(axis?i*(c-.06)/3:0),
      v+(axis?0:i*(c-.06)/3),
      z,.06,.06,.23,p
    ));
  });
}

function archRebuild(){
  arch.mesh=[];
  arch.faces=[];
  arch.bounds=[Infinity,-Infinity,Infinity,-Infinity,Infinity,-Infinity];

  arch.parts.forEach(archPart);

  arch.layers.forEach(l=>{
    if(l.landmark)archMonument(l.landmark);
  });

  arch.stairs.forEach(archStair);
  arch.bridges.forEach(archBridge);

  if(arch.gl){
    let g=arch.gl;
    g.bindBuffer(g.ARRAY_BUFFER,arch.buffer);
    g.bufferData(g.ARRAY_BUFFER,new Float32Array(arch.mesh),g.DYNAMIC_DRAW);
    arch.count=arch.mesh.length/8;
  }else{
    arch.faces.sort(function(a,b){
      function archDepth(f){
        return f.t.reduce(
          (s,v)=>s+v[0]+v[1]+v[2],0
        );
      }

      return archDepth(a)-archDepth(b);
    });
  }

  arch.mesh=[];
  arch.dirty=false;
}

function archInitGL(){
  arch.surface=archMakeCanvas(ARCH_ART[2],ARCH_ART[3]);

  let g=arch.surface.getContext("webgl",{
    alpha:true,
    antialias:true,
    preserveDrawingBuffer:true
  });

  arch.gl=g;
  if(!g)return;

  let vs="attribute vec3 a; attribute vec3 c; attribute float b; attribute float z; uniform vec2 cam; uniform float scaleV; uniform float tm; uniform float dep; uniform float ran; varying vec3 col;";

  vs+="void main(){float t=clamp((tm-b)/"+ARCH_ANIM.toFixed(1)+",0.0,1.0);vec3 p=a;p.z=z+(p.z-z)*max(1.0-pow(1.0-t,3.0),0.001);vec2 q=(vec2((p.x-p.y)*0.866,(p.x+p.y)*0.5-p.z)-cam)*scaleV;gl_Position=vec4(q.x/388.0,-q.y/480.0,-(p.x+p.y+p.z-dep)/ran,1.0);col=c;}";

  let fs="precision mediump float; varying vec3 col; void main(){gl_FragColor=vec4(col,1.0);}";

  try{
    function archCompile(type,src){
      let s=g.createShader(type);
      g.shaderSource(s,src);
      g.compileShader(s);

      if(!g.getShaderParameter(s,g.COMPILE_STATUS))
        throw Error(g.getShaderInfoLog(s));

      return s;
    }

    let pr=g.createProgram();

    g.attachShader(pr,archCompile(g.VERTEX_SHADER,vs));
    g.attachShader(pr,archCompile(g.FRAGMENT_SHADER,fs));
    g.linkProgram(pr);

    if(!g.getProgramParameter(pr,g.LINK_STATUS))
      throw Error(g.getProgramInfoLog(pr));

    arch.program=pr;
    arch.buffer=g.createBuffer();
    arch.vars={};

    g.useProgram(pr);

    ["a","c","b","z"].forEach(k=>
      arch.vars[k]=g.getAttribLocation(pr,k)
    );

    ["cam","scaleV","tm","dep","ran"].forEach(k=>
      arch.vars[k]=g.getUniformLocation(pr,k)
    );

    g.enable(g.DEPTH_TEST);
    g.depthFunc(g.LEQUAL);
    g.clearColor(0,0,0,0);

  }catch(e){
    console.warn(e);
    arch.gl=null;
  }
}

function archGeometry(c){
  let g=arch.gl,b=arch.bounds,k=arch.cam;

  if(g){
    let v=arch.vars;

    g.viewport(0,0,ARCH_ART[2],ARCH_ART[3]);
    g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
    g.useProgram(arch.program);
    g.bindBuffer(g.ARRAY_BUFFER,arch.buffer);

    [["a",3,0],["c",3,12],["b",1,24],["z",1,28]].forEach(a=>{
      g.enableVertexAttribArray(v[a[0]]);
      g.vertexAttribPointer(v[a[0]],a[1],g.FLOAT,false,32,a[2]);
    });

    g.uniform2f(v.cam,k[0],k[1]);
    g.uniform1f(v.scaleV,k[2]);
    g.uniform1f(v.tm,arch.time);
    g.uniform1f(v.dep,(b[4]+b[5])/2);
    g.uniform1f(v.ran,Math.max(1,(b[5]-b[4])/2+4));

    g.drawArrays(g.TRIANGLES,0,arch.count);

    c.save();
    c.shadowColor="rgba(30,25,22,0.13)";
    c.shadowBlur=6;
    c.shadowOffsetX=3;
    c.shadowOffsetY=5;
    c.drawImage(arch.surface,ARCH_ART[0],ARCH_ART[1]);
    c.restore();

  }else{
    c.save();
    c.beginPath();
    c.rect(ARCH_ART[0],ARCH_ART[1],ARCH_ART[2],ARCH_ART[3]);
    c.clip();

    arch.faces.forEach(f=>{
      let e=1-Math.pow(
        1-Math.max(0,Math.min(1,(arch.time-f.p.born)/ARCH_ANIM)),3
      );

      c.beginPath();

      archRange(3,i=>{
        let v=f.t[i];
        let z=f.p.z+(v[2]-f.p.z)*Math.max(.001,e);

        let x=400+((v[0]-v[1])*.866-k[0])*k[2];
        let y=552+((v[0]+v[1])*.5-z-k[1])*k[2];

        if(!i)c.moveTo(x,y);
        else c.lineTo(x,y);
      });

      c.closePath();
      c.fillStyle="rgb("+f.c.map(n=>Math.round(n*255)).join(",")+")";
      c.fill();
    });

    c.restore();
  }
}

function archCamera(instant){
  if(arch.dirty)archRebuild();

  let b=arch.bounds,f=[25,155,750,847];
  let bw=Math.max(1,b[1]-b[0]);
  let bh=Math.max(1,b[3]-b[2]);

  let x=(b[0]+b[1])/2;
  let y=(b[2]+b[3])/2;
  let s=Math.min((f[2]-16)/bw,(f[3]-16)/bh,100);

  let midX=f[0]+f[2]/2;
  let midY=f[1]+f[3]/2;
  let verticalSlack=Math.max(0,(f[3]-16-bh*s)/2);

  midY+=Math.min(12,verticalSlack);

  if(arch.lock!==null&&s<arch.lock*.94)
    arch.follow=true;

  if(arch.follow){
    let cells=arch.layers[arch.layers.length-1].cells;
    let xx=cells.map(p=>(p.x-p.y)*.866);
    let yy=cells.map(p=>(p.x+p.y)*.5-p.z);

    x=(Math.min(...xx)+Math.max(...xx))/2;
    y=(Math.min(...yy)+Math.max(...yy))/2+1.15;

    s=arch.lock;
    midY=570;

  }else{
    let avg=arch.parts.reduce(
      (a,p)=>[
        a[0]+(p.x-p.y)*.866,
        a[1]+(p.x+p.y)*.5-p.z
      ],[0,0]
    );

    let maxX=Math.max(0,(f[2]-16)/s-bw)/2;
    let maxY=Math.max(0,(f[3]-16)/s-bh)/2;

    x+=Math.max(
      -maxX,Math.min(maxX,(avg[0]/arch.parts.length-x)*.18)
    );

    y+=Math.max(
      -maxY,Math.min(maxY,(avg[1]/arch.parts.length-y)*.18)
    );
  }

  x-=(midX-400)/s;
  y-=(midY-552)/s;

  let a=instant?1:.12;

  arch.cam[0]+=(x-arch.cam[0])*a;
  arch.cam[1]+=(y-arch.cam[1])*a;
  arch.cam[2]+=(s-arch.cam[2])*a;
}

function archType(t,x,y,w,sz,col,isOutline){
  let c=arch.ctx;

  c.save();
  c.translate(x,y);
  c.font="900 "+sz+"px Arial, sans-serif";

  let measured=c.measureText(t).width;

  c.scale(w/Math.max(1,measured),1);
  c.textAlign="left";
  c.textBaseline="alphabetic";

  if(isOutline){
    c.strokeStyle=col;
    c.lineWidth=1.8;
    c.strokeText(t,0,0);
  }else{
    c.fillStyle=col;
    c.fillText(t,0,0);
  }

  c.restore();
}

function archText(t,x,y,sz,col,align,weight){
  let c=arch.ctx;

  c.font=(weight||"500")+" "+sz+"px Arial, sans-serif";
  c.fillStyle=col;
  c.textAlign=align||"left";
  c.textBaseline="alphabetic";
  c.fillText(t,x,y);
}

function archTint(a,b,t){
  let v=archMix(a,b,t);
  return "rgb("+v.map(x=>Math.round(x*255)).join(",")+")";
}

function archLine(x1,y1,x2,y2,col){
  let c=arch.ctx;

  c.strokeStyle=col;
  c.lineWidth=1;
  c.beginPath();
  c.moveTo(x1,y1);
  c.lineTo(x2,y2);
  c.stroke();
}

function archRender(){
  let c=arch.ctx,p=arch.p;

  c.globalAlpha=1;
  c.fillStyle=p[1];
  c.fillRect(0,0,800,1131);

  let muted=archTint(p[1],p[3],.38);

  c.fillStyle=muted;
  c.beginPath();
  c.moveTo(270,240);
  c.lineTo(800,240);
  c.lineTo(800,930);
  c.lineTo(94,930);
  c.closePath();
  c.fill();

  c.fillStyle=archTint(p[1],p[6],.40);
  c.beginPath();
  c.arc(574,420,208,0,Math.PI*2);
  c.fill();

  archText(
    "THE  /  GENERATIVE ARCHITECTURE",
    32,39,12,p[5],"left","700"
  );

  archText(
    "ED. "+arch.seed,
    768,39,13,p[5],"right","700"
  );

  archType("DREAM",22,172,752,161,p[5],false);
  archLine(32,52,768,52,p[5]);

  archGeometry(c);

  archType("ARCHITECT",24,987,750,110,p[5],true);

  archLine(32,1020,768,1020,p[5]);

  archText(
    archNames[arch.mode],
    32,1060,26,p[5],"left","700"
  );

  archText(
    arch.levels+" LEVELS  /  "+arch.spaces+" SPACES",
    32,1088,12,p[5],"left","600"
  );

  archText(
    "ARCHITECTURE OF NOWHERE",
    768,1088,11,p[5],"right","600"
  );

  c.globalAlpha=.75;
  c.fillStyle=c.createPattern(arch.grain,"repeat");
  c.fillRect(0,0,800,1131);
  c.globalAlpha=1;

  drawingContext.drawImage(arch.paper,0,0,ARCH_W,ARCH_H);
}

function archSave(){
  let a=document.createElement("a");

  a.href=arch.paper.toDataURL("image/png");

  a.download=
    "DreamArchitect-"+
    arch.seed+"-"+
    Math.floor(arch.time)+".png";

  document.body.appendChild(a);
  a.click();
  a.remove();
}