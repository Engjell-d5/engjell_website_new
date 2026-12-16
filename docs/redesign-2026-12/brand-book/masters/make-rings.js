const fs=require('fs');
eval(fs.readFileSync(require('path').join(__dirname,'rings.js'),'utf8')+';globalThis.ringSet=ringSet;globalThis.YEARS=YEARS;');
const out=process.argv[2]; fs.mkdirSync(out,{recursive:true});
const R=470, SEED=11;
const set=ringSet('C',0,0,R,SEED);
// bounds from path coordinates
let xs=[],ys=[];for(const r of set.rings){const n=r.d.match(/-?\d+\.?\d*/g).map(Number);for(let i=0;i+1<n.length;i+=2){xs.push(n[i]);ys.push(n[i+1]);}}
const pad=8, x0=Math.min(...xs)-pad, y0=Math.min(...ys)-pad, w=Math.max(...xs)-Math.min(...xs)+2*pad, h=Math.max(...ys)-Math.min(...ys)+2*pad;
console.log('viewBox',x0.toFixed(1),y0.toFixed(1),w.toFixed(1),h.toFixed(1));
function svg(o,title){
  let g='';
  set.rings.forEach((rg,i)=>{let sw=o.width,col=o.stroke;
    if(i===set.rings.length-1&&o.outer){sw=o.outer.width;col=o.outer.color;}
    if(o.hl&&rg.year===o.hl.year){sw=o.hl.width;col=o.hl.color;}
    g+=`<path data-year="${rg.year}" d="${rg.d}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linejoin="round"/>`;});
  g+=`<circle cx="0" cy="0" r="${(o.width*2.2).toFixed(2)}" fill="${o.pith}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0.toFixed(1)} ${y0.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" role="img" aria-label="${title}"><title>${title}</title>${g}</svg>\n`;
}
const T='#FF924F';
const V={
 'rings-signature-on-pine':{stroke:'#8EAFA7',width:1.6,outer:{color:'#CBD9D5',width:2.6},hl:{year:2015,color:T,width:5},pith:'#CBD9D5',t:'Growth rings, signature, for pine #075143'},
 'rings-understated-on-light':{stroke:'#D5E0DC',width:1.6,pith:'#D5E0DC',t:'Growth rings, understated, for warm white #FCFBF9'},
 'rings-understated-on-pine':{stroke:'#0E5E4F',width:1.6,pith:'#0E5E4F',t:'Growth rings, understated, for pine #075143'},
};
for(const [k,o] of Object.entries(V)) fs.writeFileSync(`${out}/${k}.svg`,svg(o,o.t));
console.log(set.rings.map(r=>r.year).join(','));
