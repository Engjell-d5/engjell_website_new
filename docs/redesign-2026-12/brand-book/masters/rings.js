// Ring generator: three treatments. Returns SVG markup strings.
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;}}
const YEARS=[];for(let y=2013;y<=2026;y++)YEARS.push(y);
function widths(seed){const r=rng(seed);return YEARS.map(()=>0.45+r()*1.1);}
function pathFrom(pts){return 'M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')+' Z';}
// returns array of {year, d} for a treatment, in a unit system where outer radius ~ R, centre (cx,cy)
function ringSet(kind,cx,cy,R,seed){
  const w=widths(seed);const tot=w.reduce((a,b)=>a+b,0);
  const pith=R*0.06; let acc=pith; const out=[];
  const r=rng(seed*7+3);
  // shared harmonics for refined organic
  const H=[[2,0.045,r()*6.28],[3,0.03,r()*6.28],[5,0.009,r()*6.28]];
  const HA=[[2,0.05,r()*6.28],[3,0.03,r()*6.28],[5,0.012,r()*6.28]];
  for(let i=0;i<YEARS.length;i++){
    acc+= (R-pith)*w[i]/tot; const rad=acc; const t=(i+1)/YEARS.length;
    const pts=[];
    if(kind==='B'){ // eccentric perfect circles: centre drifts toward lower-left as rings grow
      const ox=cx - R*0.16*t, oy=cy + R*0.10*t;
      for(let k=0;k<=360;k+=2){const a=k*Math.PI/180;pts.push([ox+rad*Math.cos(a),oy+rad*Math.sin(a)]);}
    } else if(kind==='A'){ // organic: per-ring harmonics, more amplitude
      const hs=[[4,0.010*r(),r()*6.28],[6,0.007*r(),r()*6.28],[9,0.004*r(),r()*6.28]];
      const ox=cx - R*0.10*t, oy=cy + R*0.07*t; const g=0.4+0.6*t;
      for(let k=0;k<=360;k+=1){const a=k*Math.PI/180;let f=1;for(const [n,amp,ph] of HA)f+=amp*g*Math.sin(n*a+ph);for(const [n,amp,ph] of hs)f+=amp*Math.sin(n*a+ph);pts.push([ox+rad*f*Math.cos(a),oy+rad*f*Math.sin(a)]);}
    } else { // C refined organic: one shared shape that grows outward, slight eccentric pith
      const ox=cx - R*0.12*t, oy=cy + R*0.08*t; const g=0.35+0.65*t;
      const pr=[[4,0.007*r(),r()*6.28],[6,0.004*r(),r()*6.28]];
      for(let k=0;k<=360;k+=1){const a=k*Math.PI/180;let f=1;for(const [n,amp,ph] of H)f+=amp*g*Math.sin(n*a+ph);for(const [n,amp,ph] of pr)f+=amp*Math.sin(n*a+ph);pts.push([ox+rad*f*Math.cos(a),oy+rad*f*Math.sin(a)]);}
    }
    out.push({year:YEARS[i],d:pathFrom(pts)});
  }
  return {rings:out,pith:[cx - (kind==='A'?0:0), cy]};
}
// draw: opts {stroke, width, outerWidth, highlight:{year,color,width}, earlyLate(bool)}
function drawRings(kind,cx,cy,R,seed,o){
  const s=ringSet(kind,cx,cy,R,seed);let g='';
  s.rings.forEach((rg,i)=>{
    let sw=o.width, col=o.stroke, op=o.opacity??1;
    if(kind==='A'&&o.earlyLate) sw = (i%3===1)? o.width*2.1 : o.width;
    if(i===s.rings.length-1&&o.outerWidth) sw=o.outerWidth, op=(o.outerOpacity??op);
    if(o.highlight&&rg.year===o.highlight.year){col=o.highlight.color;sw=o.highlight.width;op=1;}
    g+=`<path d="${rg.d}" fill="none" stroke="${col}" stroke-opacity="${op}" stroke-width="${sw}" stroke-linejoin="round"/>`;
  });
  g+=`<circle cx="${cx}" cy="${cy}" r="${o.width*2.2}" fill="${o.pith||o.stroke}"/>`;
  return g;
}
