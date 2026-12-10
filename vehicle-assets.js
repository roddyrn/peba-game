/* Original curved vehicle meshes, normalized to the existing collision dimensions. */
(function(){
const specs=[
[.46,.68,.52,.92,.76,.80,.80,.67,.86,.56,0],
[.54,.72,.48,.94,.72,.74,.66,.43,.74,.36,0],
[.43,.78,.72,.96,.92,.91,.90,.83,.91,.72,0],
[.48,.71,.59,.97,.79,.85,.82,.66,.89,.54,1],
[.46,.75,.78,.97,.86,.89,.87,.65,.92,.76,2],
[.66,.65,.43,.97,.82,.76,.63,.40,.81,.31,0],
[.34,.60,.47,.92,.78,.76,.76,.72,.75,.47,0],
[.52,.70,.46,.98,.81,.79,.69,.54,.82,.35,0],
[.64,.60,.48,.91,.72,.77,.65,.32,.74,.38,3],
[.76,.50,.57,.83,.60,.67,.63,.46,.68,.50,4],
[.82,.48,.30,.63,.49,.52,.48,.26,.60,.28,5],
[.43,.57,.57,.73,.67,.68,.67,.40,.77,.50,6]];
function smooth(a,b,t){return a+(b-a)*(t*t*(3-2*t))}
function sample(rows,z){let i=0;while(i<rows.length-2&&z>rows[i+1][0])i++;let a=rows[i],b=rows[i+1],t=Math.max(0,Math.min(1,(z-a[0])/(b[0]-a[0])));return a.slice(1).map((v,j)=>smooth(v,b[j+1],t))}
function shell(B,scene,name,rows,steps,sides,fn,mat,root){let pos=[],ind=[],norm=[],uv=[];for(let i=0;i<=steps;i++){let z=rows[0][0]+(rows[rows.length-1][0]-rows[0][0])*i/steps,v=sample(rows,z);for(let j=0;j<=sides;j++){let a=Math.PI*2*j/sides;pos.push(...fn(z,v,a));uv.push(j/sides,i/steps);if(i&&j){let k=i*(sides+1)+j;ind.push(k-sides-2,k-sides-1,k,k-sides-2,k,k-1)}}}B.VertexData.ComputeNormals(pos,ind,norm);let data=new B.VertexData();data.positions=pos;data.indices=ind;data.normals=norm;data.uvs=uv;let m=new B.Mesh(name,scene);data.applyToMesh(m,true);m.parent=root;m.material=mat;return m}
function build(B,scene,root,p,model,mats,low){let q=specs[model]||specs[0], [hood,roofL,boot,wide,rearW,frontW,cabinW,rearSlope,midW,frontSlope,kind]=q;let L=p.l/2,W=p.w/2,R=p.r,top=p.roof,bodyH=top*(kind===5?.40:kind===6?.45:.65),base=R*.60;let steps=low?24:52,sides=low?16:28,meshes=[];function add(m){meshes.push(m);return m}
let rows=[[-1,.12,.22],[-.98,rearW*.78,.75],[-.85,rearW,.94],[-.64,wide,1],[-.30,midW,1],[.05,midW,.98],[.38,wide,.91],[.66,frontW,.84],[.88,frontW*.94,.73],[.98,frontW*.70,.47],[1,.10,.16]];
add(shell(B,scene,'sculpted body',rows,steps,sides,(z,v,a)=>{let x=Math.cos(a)*W*v[0],y=base+(bodyH-base)*v[1]*(.51+.49*Math.sin(a));let ax=Math.abs(x)/W;let arch=Math.min(Math.abs(z-.64),Math.abs(z+.64))*L;if(ax>.76&&Math.sin(a)<-.05&&arch<R*1.09){let cut=R+Math.sqrt(Math.max(0,(R*1.09)**2-arch**2));y=Math.max(y,cut*(.90+.10*ax))}return [x,y,z*L]},mats.paint,root));
if(kind!==5&&kind!==6){let back=-Math.min(.82,roofL+boot*.13),front=1-hood*1.55;let cabinRows=[[back,.10,.02],[back+.06,cabinW*.75,.15],[back+(front-back)*.23,cabinW,.88],[back+(front-back)*.40,cabinW*.98,1],[back+(front-back)*.65,cabinW*.93,1],[front-(front-back)*.13,cabinW*.82,.35],[front,.10,.02]];let cabinFn=(z,v,a)=>[Math.cos(a)*W*v[0],bodyH*.94+(top-bodyH*.94)*v[1]*Math.max(0,Math.sin(a)),z*L];add(shell(B,scene,'curved cabin glazing',cabinRows,steps,Math.floor(sides*.8),cabinFn,mats.glass,root));if(kind!==3){let roofRows=cabinRows.slice(2,5).map(a=>[a[0],a[1]*.89,a[2]]);add(shell(B,scene,'roof crown',roofRows,low?12:24,low?12:20,(z,v,a)=>{let angle=.65+(Math.atan2(Math.sin(a),Math.cos(a))+Math.PI)/2;return [Math.cos(angle)*W*v[0],bodyH*.94+(top-bodyH*.94)*v[1]*Math.sin(angle)+.018,z*L]},mats.paint,root))}}
function part(name,x,y,z,w,h,l,mat){let m=B.MeshBuilder.CreateBox(name,{width:w,height:h,depth:l},scene);m.parent=root;m.position.set(x,y,z);m.material=mat;return m}
for(let side of [-1,1]){let rear=part('rear lamp',side*W*.63,bodyH*.82,-L*.94,W*.50,.095,.09,mats.tail);rear.rotation.y=-side*.23;let front=part('front lamp',side*W*.62,bodyH*.68,L*.93,W*.52,.12,.12,mats.lamp);front.rotation.y=side*.24;part('sill',side*W*.94,R*.80,0,.055,.12,L*.93,mats.trim);if(kind!==5&&kind!==6){let mirror=B.MeshBuilder.CreateSphere('mirror housing',{diameter:1,segments:low?8:16},scene);mirror.parent=root;mirror.scaling.set(.22,.13,.18);mirror.position.set(side*W*1.04,bodyH+.12,L*.21);mirror.material=mats.paint;part('door handle',side*W*.92,bodyH*.87,-L*.08,.035,.04,.16,mats.trim)}}
part('rear diffuser',0,R*.83,-L*.92,W*1.55,.14,.19,mats.trim);part('front intake',0,R*.87,L*.96,W*1.35,.16,.09,mats.trim);part('plate',0,bodyH*.53,-L*.97,.36,.10,.025,mats.rim);
if([1,2,5,6].includes(kind)||model===5||model===7){for(let x of [-W*.55,W*.55])part('wing support',x,bodyH+.08,-L*.80,.055,.25,.09,mats.trim);part('rear wing',0,bodyH+.22,-L*.82,W*1.85,.075,.36,mats.paint)}
if(kind===2){part('pickup bed',0,bodyH+.02,-L*.55,W*1.35,.045,L*.65,mats.trim)}
if(kind===5){part('front wing',0,R*.80,L*.88,W*1.86,.07,.32,mats.paint);let seat=B.MeshBuilder.CreateSphere('cockpit',{diameter:1,segments:12},scene);seat.parent=root;seat.scaling.set(.48,.30,.7);seat.position.set(0,bodyH,.0);seat.material=mats.trim}
if(kind===6){for(let x of [-W*.65,W*.65])for(let z of [-L*.30,L*.30]){let m=B.MeshBuilder.CreateCylinder('roll cage',{diameter:.07,height:top*.7,tessellation:8},scene);m.parent=root;m.position.set(x,top*.66,z);m.material=mats.trim}part('roof cage',0,top,-.05,W*1.35,.08,L*.60,mats.trim)}
return meshes}
window.RallyVehicleAssets={build,specs};
})();