import * as T from './vendor/three.module.min.js';
export function hero(build){const c=document.getElementById('hero');let r;try{r=new T.WebGLRenderer({canvas:c,antialias:devicePixelRatio<1.5,alpha:true})}catch{return}
const s=new T.Scene(),cam=new T.PerspectiveCamera(50,1,.1,200),g=new T.Group();cam.position.set(0,0,18);s.add(g);const tick=build(T,g,s,cam);
const size=()=>{r.setPixelRatio(Math.min(devicePixelRatio,1.25));r.setSize(c.clientWidth,c.clientHeight,false);cam.aspect=c.clientWidth/c.clientHeight;cam.updateProjectionMatrix();g.position.x=cam.aspect>1?5:0};addEventListener('resize',size);size();
let mx=0,my=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
r.setAnimationLoop(ms=>{if(scrollY>c.clientHeight||window.busy)return;tick(still?0:ms/1000,mx,my);r.render(s,cam)})}
