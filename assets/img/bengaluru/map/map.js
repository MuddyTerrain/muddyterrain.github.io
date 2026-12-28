// written by nkbgame.com/tools/map_section.py: change it there
(()=>{
 const root=document.querySelector('#map.mp'),el=n=>root.querySelector('.mp-'+n);
 const {places,areas,roads}={"places":[{"id":"soudha","en":"Vidhana Soudha","tier":1,"x":36.4385,"y":45.27477,"box":[404.75,224.0,60.25,36.75],"side":"N"},{"id":"court","en":"High Court","tier":1,"x":39.44308,"y":51.36541,"box":[450.5,272.75,47.0,24.0],"side":"S"},{"id":"majestic","en":"Majestic bus stand","tier":1,"x":8.52525,"y":50.83514,"box":[78.0,274.5,47.25,29.75],"side":"S"},{"id":"stadium","en":"Cricket stadium","tier":1,"x":50.09758,"y":48.32793,"box":[585.5,253.0,40.5,38.0],"side":"N"},{"id":"ub","en":"UB City","tier":1,"x":44.09817,"y":71.69261,"box":[509.0,363.25,43.75,48.75],"side":"E"},{"id":"mary","en":"St Mary’s Basilica","tier":1,"x":57.18392,"y":29.53856,"box":[675.25,141.25,22.0,30.5],"side":"S"},{"id":"temple","en":"Someshwara temple","tier":1,"x":87.12075,"y":59.09514,"box":[1033.75,311.25,23.75,23.75],"side":"N"},{"id":"lake","en":"Ulsoor Lake","tier":1,"x":80.89892,"y":33.85964,"side":"S"},{"id":"track","en":"Kanteerava Stadium","tier":2,"x":40.72967,"y":78.98811,"box":[472.75,419.75,30.5,38.0],"side":"S"},{"id":"arena","en":"Kanteerava Indoor Arena","tier":2,"x":37.39533,"y":81.82991,"box":[437.0,445.0,23.5,18.75],"side":"S"},{"id":"mall","en":"Jatayu Mall","tier":2,"x":65.44575,"y":77.65532,"box":[769.75,417.75,26.75,21.75],"side":"S"},{"id":"masjid","en":"Hari Masjid","tier":2,"x":55.21767,"y":26.76883,"box":[651.5,133.5,22.25,22.75],"side":"W"},{"id":"market","en":"Russell Market","tier":2,"x":59.62158,"y":27.37315,"box":[701.5,141.75,28.0,17.5],"side":"E"},{"id":"marks","en":"St Mark’s Cathedral","tier":2,"x":51.24433,"y":57.63748,"box":[604.5,311.25,20.5,24.5],"side":"S"},{"id":"kirk","en":"St Andrew’s Kirk","tier":2,"x":57.13,"y":46.72667,"box":[675.75,240.75,21.25,24.25],"side":"E"},{"id":"patrick","en":"St Patrick’s Church","tier":2,"x":59.7105,"y":77.4755,"box":[707.75,412.0,18.5,25.5],"side":"E"},{"id":"mayo","en":"Mayo Hall","tier":2,"x":67.00558,"y":64.14342,"box":[792.75,351.25,13.25,10.75],"side":"N"},{"id":"gpo","en":"General Post Office","tier":2,"x":43.34158,"y":40.29982,"box":[504.75,215.0,26.0,19.75],"side":"N"},{"id":"utility","en":"Public Utility Building","tier":2,"x":65.649,"y":63.89946,"box":[779.25,346.5,11.5,21.25],"side":"S"},{"id":"barton","en":"Barton Centre","tier":2,"x":58.39075,"y":60.01694,"box":[691.0,327.0,17.5,18.25],"side":"S"},{"id":"guru","en":"Gurudwara","tier":2,"x":82.23583,"y":57.06649,"box":[980.75,301.0,22.25,23.5],"side":"W"},{"id":"band","en":"Cubbon Park bandstand","tier":2,"x":41.401,"y":55.37622,"box":[487.0,297.5,19.75,21.25],"side":"E"},{"id":"library","en":"State Central Library","tier":2,"x":36.35867,"y":63.23441,"box":[422.0,340.0,28.5,18.5],"side":"W"},{"id":"race","en":"Race Course","tier":2,"x":21.16608,"y":36.99009,"side":"C"},{"id":"metro348854341","en":"MG Road metro","tier":2,"x":61.053,"y":59.34667,"box":[722.75,314.0,23.0,12.75],"side":"N"},{"id":"metrotrinity","en":"Trinity metro","tier":2,"x":76.5475,"y":67.75712,"box":[904.5,378.25,23.0,12.75],"side":"S"},{"id":"metrohalasuru","en":"Halasuru metro","tier":2,"x":91.47942,"y":56.29712,"box":[1095.0,312.75,21.25,11.75],"side":"N"},{"id":"cubbon","en":"Cubbon Park","tier":3,"x":40.0,"y":64.5005,"side":"S"},{"id":"church","en":"Church Street","tier":3,"x":57.2306,"y":60.6037,"side":"S","pin":[56.31393,60.0992]},{"id":"mgroad","en":"MG Road","tier":3,"x":70.4205,"y":64.447,"side":"S"},{"id":"brigade","en":"Brigade Road","tier":3,"x":61.367,"y":73.4467,"side":"S"},{"id":"commercial","en":"Commercial Street","tier":3,"x":63.4496,"y":37.0258,"side":"S"},{"id":"shivajinagar","en":"Shivajinagar","tier":3,"x":57.4157,"y":22.4719,"side":"S"},{"id":"murphy","en":"Murphy Town","tier":3,"x":91.6433,"y":43.0307,"side":"S"},{"id":"cinema","en":"Sangama cinema","tier":2,"x":13.06419,"y":58.20802,"box":[150.0,308.75,26.25,17.25],"side":"S"},{"id":"freedom","en":"Freedom Park","tier":2,"x":23.28652,"y":53.2645,"box":[271.25,278.0,16.5,28.5],"side":"S"},{"id":"workshop","en":"Auto workshop","tier":2,"x":21.23764,"y":21.20923,"box":[243.0,110.25,23.75,15.5],"side":"N"},{"id":"manja","en":"Manja’s home","tier":2,"x":63.83132,"y":15.09566,"box":[754.25,70.5,23.75,25.5],"side":"N"},{"id":"jewel","en":"Jewellery shop","tier":2,"x":64.09185,"y":38.0495,"box":[755.75,208.25,18.5,19.25],"side":"E"},{"id":"apartment","en":"Lakeside flat","tier":2,"x":74.87247,"y":28.26966,"box":[889.25,146.0,18.5,20.5],"side":"N"}],"areas":[{"en":"Gandhinagar","x":18.75,"y":49.18919},{"en":"Shivajinagar","x":57.0,"y":20.54054},{"en":"Cubbon Park","x":37.33333,"y":68.28829},{"en":"Halasuru","x":84.41667,"y":64.5045},{"en":"Murphy Town","x":90.91667,"y":43.6036},{"en":"Parade Grounds","x":59.16667,"y":51.17117},{"en":"Army quarters","x":76.08333,"y":50.09009},{"en":"Kalahalli","x":86.25,"y":23.24324},{"en":"Majestic","x":8.0,"y":46.48649}],"roads":[{"en":"MG Road","x":74.33333,"y":66.30631,"angle":12},{"en":"Residency Road","x":53.58333,"y":80.9009,"angle":-34},{"en":"Brigade Rd","x":62.0,"y":66.30631,"angle":-73},{"en":"Kasturba Rd","x":36.41667,"y":78.01802,"angle":-38},{"en":"Commercial St","x":64.08333,"y":34.23423,"angle":18},{"en":"Sheshadri Road","x":18.75,"y":43.96396,"angle":10},{"en":"Kempegowda Road","x":26.83333,"y":76.93694,"angle":43},{"en":"Race Course Road","x":27.41667,"y":29.90991,"angle":1},{"en":"Nrupatunga Rd","x":30.83333,"y":74.23423,"angle":82},{"en":"Old Post Office Rd","x":26.25,"y":63.78378,"angle":-28},{"en":"Murphy Road","x":90.83333,"y":39.0991,"angle":-1},{"en":"Cubbon Road","x":68.25,"y":56.93694,"angle":18},{"en":"Infantry Road","x":49.41667,"y":37.47748,"angle":19},{"en":"Palace Road","x":30.0,"y":39.63964,"angle":-60},{"en":"St John’s Road","x":70.91667,"y":33.33333,"angle":-50},{"en":"Raj Bhavan Road","x":37.66667,"y":33.15315,"angle":24},{"en":"Ajantha Road","x":72.33333,"y":35.13514,"angle":8},{"en":"Kamaraj Road","x":69.91667,"y":20.0,"angle":-71},{"en":"Dickenson Road","x":72.5,"y":50.81081,"angle":73},{"en":"Church Street","x":56.75,"y":60.18018,"angle":14},{"en":"Halasuru Road","x":78.5,"y":60.36036,"angle":17},{"en":"Queen’s Road","x":48.0,"y":48.46847,"angle":65}]};
 const frame=el('window'),stage=el('stage'),map=el('map'),zoom=el('zoom');
 const mq=matchMedia('(max-width:960px)');
 let active=-1,large=false,small=false,boxes=[],hover=-1;
 const pos=(n,x,y)=>{n.style.left=x+'px';n.style.top=y+'px'};
 const put=[...stage.querySelectorAll('.mp-stop')],marks=document.createDocumentFragment();
 const nodes=places.map((p,i)=>{
  const mark=document.createElement('button'),label=put[i];
  mark.type='button';mark.className='mp-symbol';mark.dataset.site=p.id;mark.setAttribute('aria-label',p.en);marks.append(mark);
  label.onclick=()=>show(i);
  mark.onclick=e=>{if(!e.detail)show(i)};
  mark.onfocus=()=>{if(mark.matches(':focus-visible')){hover=i;center(i);names();lit(i)}};
  mark.onblur=()=>{hover=-1;names();lit(-1)};
  return {mark,label};
 });
 stage.append(marks);stage.classList.add('on');
 const lit=j=>nodes.forEach(({label},i)=>label.classList.toggle('lit',i===j));
 const put2=[...stage.querySelectorAll('.mp-area,.mp-road')];
 const text=[...areas,...roads].map((p,i)=>{
  const n=put2[i],area=p.angle===undefined;
  if(!area)n.style.transform='translate(-50%,-50%) rotate('+p.angle+'deg)';
  return {p,n,area};
 });
 function draw(){
  small=mq.matches;
  frame.classList.toggle('compact',small);frame.classList.toggle('zoom',large);
  const {width:w,height:h}=stage.getBoundingClientRect(),s=w/1200;
  map.sizes=large?'3840px':innerWidth>=2400?innerWidth+'px':Math.ceil(w)+'px';
  boxes=places.map((p,i)=>{
   const {mark,label}=nodes[i],chosen=i===active;
   const dot=!p.box||small&&p.tier===2;
   const [x,y,bw,bh]=dot?[p.x*12,p.y*5.55,0,0]:p.box;
   const box={x:(x+bw/2)*s,y:(y+bh/2)*s,w:dot?(small?10:12*s):bw*s,h:dot?(small?10:12*s):bh*s};
   mark.hidden=p.tier===3&&!chosen&&!large&&!(small&&p.id==='church');
   if(p.pin){box.w=12;box.x=p.pin[0]*w/100;box.y=p.pin[1]*h/100}
   mark.classList.toggle('dot',dot&&!(p.id==='race'&&!small));
   mark.setAttribute('aria-pressed',chosen);label.setAttribute('aria-pressed',chosen);label.setAttribute('aria-hidden',!mark.hidden);
   mark.style.width=Math.max(small?32:16,box.w)+'px';mark.style.height=Math.max(small?32:16,box.h)+'px';
   pos(mark,box.x,box.y);
   return box;
  });
 }
 // Layout in map coordinates, recomputed from the actual site font after each resize.
 // The only acceptable candidates touch one of the four sides of the drawing.
 function names(variant=0){
  const {width:w,height:h}=stage.getBoundingClientRect(),s=w/1200;
  const left=frame.scrollLeft,top=frame.scrollTop,right=left+frame.clientWidth,bottom=top+frame.clientHeight;
  const inView=(x,y,bw,bh)=>x-bw/2>=left+2&&x+bw/2<=right-2&&y-bh/2>=top+2&&y+bh/2<=bottom-2;
  const used=boxes.filter((b,i)=>!nodes[i].mark.hidden);
  if(!small||!variant)for(const [x,y] of [[264,377],[322,285],[392,161],[375,325],[381,477],[503,388],[595,308],[753,337],[738,397],[867,363],[972,378],[543,224],[555,163],[1069,343],[139,231]]){
   used.push({x:x*s,y:y*s,w:(small?4:8)*s,h:(small?4:8)*s});
  }
  const gap=small?4:3.5*s;
  const test=(x,y,bw,bh,pad)=>inView(x,y,bw,bh)&&!used.some(o=>Math.abs(o.x-x)<(o.w+bw)/2+pad&&Math.abs(o.y-y)<(o.h+bh)/2+pad);
  for(const {label} of nodes){
   label.hidden=false;
   if(label.dataset.site==='marks')label.textContent=small&&variant>0?'St Mark’s':'St Mark’s\nCathedral';
   label.classList.toggle('tight',variant>0&&label.ariaPressed==='true');
   label.classList.toggle('split',variant>1&&label.ariaPressed==='true');
  }
  for(const {n} of text)n.hidden=false;
  const dim=n=>[n.offsetWidth,n.offsetHeight];
  const metrics=nodes.map(({label})=>dim(label)),sizes=text.map(({n})=>dim(n));
  let count=0;
  const order=new Set([active,hover,...places.map((_,i)=>i)]);
  for(const i of order){
   if(i<0)continue;
   const {label,mark}=nodes[i],p=places[i],b=boxes[i],featured=i===active||i===hover;
   label.hidden=true;
   const church=p.id==='church';
   if(mark.hidden||!inView(b.x,b.y,2,2)||!featured&&(p.tier===3&&!(small&&church)||small&&p.tier===2&&!large))continue;
   if(small&&!featured&&count>=(large?9:6))continue;
   const [tw,th]=metrics[i];
   const dist=i===active&&variant?Math.max(2.25,2.45*s):gap;
   const dx=(tw+b.w)/2+dist,dy=(th+b.h)/2+dist;
   const attempts={N:[0,-dy],S:[0,dy],E:[dx,0],W:[-dx,0],C:[0,0]};
   if(p.id==='race'&&!small)used.splice(used.indexOf(b),1);
   const pref=small?({court:'W',ub:'S',mary:'N',stadium:'N',lake:'S'}[p.id]||p.side):p.side;
   const sides=church&&small?['S']:pref==='C'&&!small?['C','N','S']:[...new Set([pref==='C'?'S':pref,'S','N','E','W'])];
   search:for(const side of sides){
    const [u,v]=attempts[side],vert=side==='S'||side==='N';
    const shifts=vert?({court:[-.55,-.445,0],mary:[-.227,-.12,0],track:[.32,.24,.2,0],barton:[-.2,0,-.3],arena:[-.273,-.25,-.445,-.34,-.2,0],mayo:[.4,.25,0],kirk:[.38,.42,0,-.4],utility:[.23,.3,0],metro348854341:[0,.1],cinema:[.2,0],patrick:[-.22,-.34,0]}[p.id]||[0,-.09,.09,-.2,.2,-.34,.34,-.445,.445]):(p.id==='band'?[-.54,-.3,0]:[0,-.28,.28]);
    if(small&&!vert)shifts.push(-.63,.63,-.78,.78);
    if(variant&&i===active)shifts.push(.12,-.12,.27,-.27,.42,-.42,0);
    for(const shift of shifts){
     let x=b.x+u+(vert?shift*tw:0),y=b.y+v+(vert?0:shift*th);
     if(small&&p.id==='soudha'&&shift===0)x-=6;
     if(small&&vert)x=Math.min(right-tw/2-4,Math.max(left+tw/2+4,x));
     if(vert&&Math.abs(x-b.x)>tw/2-1)continue;
     if(!test(x,y,tw,th,variant&&i===active ? .85 : small?1.7:1.55*s))continue;
     pos(label,x,y);label.hidden=false;
     used.push({x,y,w:tw+gap,h:th+gap});count++;break search;
    }
   }
  }
  if(active>=0&&nodes[active].label.hidden&&variant<2&&inView(boxes[active].x,boxes[active].y,10,10))return names(variant+1);
  text.forEach(({n,p,area},i)=>{
   n.hidden=true;
   if(!large&&(small&&!area||p.en==='Dickenson Road'))return;
   if(!area&&p.en==='Church Street'&&small)return;
   const [tw,th]=sizes[i],rad=(p.angle||0)*Math.PI/180,c=Math.cos(rad),sn=Math.sin(rad);
   const x=p.x*w/100,y=p.y*h/100;
   if(small&&count>=(large?11:6))return;
   // Test along the printed line so that angled words can share the corner of a block.
   for(const offset of (area?[0,-9,9,-16,16]:[0,4,-4,-8,8,-13,13,18,-18,100,-100,105,-105,95,-95,112,-112,88,-88,120,-120,80,-80,200,-200,209,-209,191,-191,218,-218,182,-182])){
    if(offset&&['Commercial St','Kasturba Rd'].includes(p.en)&&Math.abs(offset)>9)continue;
    const row=Math.round(offset/100),norm=Math.abs(row)===2?Math.sign(row)*14:row*8,run=offset-row*100;
    const xx=x+(area?0:run*c-sn*norm)*s,yy=y+(area?offset:run*sn+c*norm)*s;
    let ok=true;
    const steps=Math.ceil(tw/(3*s)),step=tw/steps;
    for(let j=0;j<steps;j++){
     const d=(j+.5)*step-tw/2;
     if(!test(xx+d*c,yy+d*sn,step*Math.abs(c)+th*Math.abs(sn),step*Math.abs(sn)+th*Math.abs(c),.7*s)){ok=false;break}
    }
    if(!ok)continue;
    used.push({x:xx,y:yy,w:tw*Math.abs(c)+th*Math.abs(sn),h:tw*Math.abs(sn)+th*Math.abs(c)});
    pos(n,xx,yy);n.hidden=false;count++;return;
   }
  });
 }
 function center(i=active){
  const b=boxes[Math.max(i,0)];
  frame.scrollTo({left:b.x-frame.clientWidth/2,top:b.y-frame.clientHeight/2,behavior:'instant'});
 }
 function fit(){draw();center();names()}
 function show(i,follow=true){hover=-1;active=i;draw();if(follow)center();names()}
 zoom.onclick=()=>{
  zoom.focus({preventScroll:true});
  large=!large;zoom.setAttribute('aria-pressed',large);
  zoom.title=large?'Zoom out':'Zoom in to see road names';zoom.setAttribute('aria-label',zoom.title);fit();
 };
 root.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return;
  if(large)zoom.click();else if(active>=0)show(-1,false);
 });
 function nearest(e){
  const r=stage.getBoundingClientRect(),x=e.clientX-r.x,y=e.clientY-r.y;
  let best=Infinity,pick=-1;
  boxes.forEach((q,i)=>{
   if(nodes[i].mark.hidden)return;
   const dx=Math.abs(x-q.x),dy=Math.abs(y-q.y),hit=small?16:9;
   if(dx>Math.max(q.w/2,hit)||dy>Math.max(q.h/2,hit))return;
   const score=dx*dx+dy*dy;if(score<best){pick=i;best=score}
  });
  return pick;
 }
 let drag=null;
 stage.onpointerdown=e=>{
  if(e.target.closest('.mp-stop'))return;
  drag={x:e.clientX,y:e.clientY,l:frame.scrollLeft,t:frame.scrollTop};
  if(e.pointerType==='mouse'&&(small||large))stage.setPointerCapture(e.pointerId);
 };
 stage.onpointermove=e=>{
  if(e.pointerType!=='mouse')return;
  if(drag&&(small||large)){frame.scrollTo(drag.l+drag.x-e.clientX,drag.t+drag.y-e.clientY);return}
  if(e.target.closest('.mp-stop')){lit(-1);return}
  const j=nearest(e);lit(j);
  if(hover!==j&&(hover>=0||j>=0&&nodes[j].label.hidden)){hover=j;names()}
 };
 stage.onpointerleave=()=>{lit(-1);if(hover!==-1){hover=-1;names()}};
 stage.onpointercancel=()=>{drag=null};
 stage.onpointerup=e=>{
  if(drag&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<7){
   const j=nearest(e);if(j!==active)show(j,false);
  }
  drag=null;
 };
 let pending=0;
 frame.addEventListener('scroll',()=>{if(!pending)pending=requestAnimationFrame(()=>{pending=0;names()})},{passive:true});
 // only a real change of the map's own size lays it out again: a phone's address bar sliding away must not throw the map back
 let size='';
 new ResizeObserver(()=>{const now=[frame.clientWidth,frame.clientHeight,stage.clientWidth]+'';if(now!==size){size=now;fit();size=[frame.clientWidth,frame.clientHeight,stage.clientWidth]+''}}).observe(frame);
 fit();document.fonts.ready.then(fit);
})();
