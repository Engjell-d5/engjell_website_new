import sys, os
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
FONT=sys.argv[2] if len(sys.argv)>2 else 'SchibstedGrotesk-SemiBold.ttf'
ER='M0 0H47V20H22V40H47V60H22V80H59V100H0Z M56 0H71C91 0 104 11 104 30Q104 46 90 53Q99 57 103 70L113 100H89L80 72Q76 60 65 60H56V40H70C86 40 86 20 70 20H56Z'
tt=TTFont(FONT); gs=tt.getGlyphSet(); upem=tt['head'].unitsPerEm; CAP=tt['OS/2'].sCapHeight
blob=hb.Blob.from_file_path(FONT); face=hb.Face(blob); font=hb.Font(face)
def text_path(txt, cap_h, x0, baseline, track_em=-0.01):
    """outline txt so that cap height = cap_h units, starting at x0, baseline y; returns (d, advance, bounds)"""
    buf=hb.Buffer(); buf.add_str(txt); buf.guess_segment_properties()
    hb.shape(font, buf, {"kern":True,"liga":True})
    s=cap_h/CAP; x=0; pen=SVGPathPen(gs); bp=BoundsPen(gs)
    order=tt.getGlyphOrder(); n=len(buf.glyph_infos)
    for k,(info,pos) in enumerate(zip(buf.glyph_infos,buf.glyph_positions)):
        g=order[info.codepoint]
        # map font units -> output: x' = x0 + s*(x+dx+u), y' = baseline - s*(dy+v)
        T=(s,0,0,-s,x0+s*(x+pos.x_offset),baseline-s*pos.y_offset)
        gs[g].draw(TransformPen(pen,T)); gs[g].draw(TransformPen(bp,T))
        x+=pos.x_advance + (track_em*upem if k!=n-1 else 0)
    return pen.getCommands(), s*x, bp.bounds
def fmt(d):  # shorten numbers
    import re
    return re.sub(r'-?\d+\.\d+', lambda m: ('%.2f'%float(m.group())).rstrip('0').rstrip('.'), d)
def svg(w,h,body,title):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.2f} {h:.2f}" width="{w:.2f}" height="{h:.2f}" role="img" aria-label="{title}"><title>{title}</title>{body}</svg>\n'
out=sys.argv[1]; os.makedirs(out,exist_ok=True)
COL={'pine':'#075143','white':'#FCFBF9','ink':'#111110'}
# horizontal: mark 100 high, name cap 44, gap 40, name cap centred on mark
cap=44; gap=40; base=50+cap/2
d1,adv1,b1=text_path('Engjell Rraklli',cap,113+gap,base)
W=b1[2]; H=max(100,b1[3])  # descender of g/j may go below 100?
print('horizontal bounds',b1,'W',W,'H',H)
# stacked: two lines, cap 38, baseline1 = 38, baseline2 = 100
cap2=38; g2=36
dA,advA,bA=text_path('Engjell',cap2,113+g2,cap2)
dB,advB,bB=text_path('Rraklli',cap2,113+g2,100)
W2=max(bA[2],bB[2]); print('stacked bounds',bA,bB,'W',W2)
for name,c in COL.items():
    body=f'<path fill="{c}" d="{ER}"/><path fill="{c}" d="{fmt(d1)}"/>'
    open(f'{out}/er-lockup-horizontal-{name}.svg','w').write(svg(W,H,body,'Engjell Rraklli'))
    body2=f'<path fill="{c}" d="{ER}"/><path fill="{c}" d="{fmt(dA)}"/><path fill="{c}" d="{fmt(dB)}"/>'
    top=min(0,bA[1]); bot=max(100,bB[3])
    open(f'{out}/er-lockup-stacked-{name}.svg','w').write(svg(W2,bot-top,body2,'Engjell Rraklli').replace('viewBox="0 0','viewBox="0 %.2f'%top,1))
    # name only (outlined), for places the mark already appears
    dn,an,bn=text_path('Engjell Rraklli',cap,0,cap)
    open(f'{out}/er-name-{name}.svg','w').write(svg(bn[2],bn[3],f'<path fill="{c}" d="{fmt(dn)}"/>','Engjell Rraklli'))
