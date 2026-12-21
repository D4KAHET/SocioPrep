import random,math
random.seed(13)
a=['''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 290" preserveAspectRatio="xMaxYMid slice">
<defs><radialGradient id="sky" cx=".73" cy=".64" r=".65"><stop stop-color="#e7a4ff"/><stop offset=".36" stop-color="#9164ef"/><stop offset=".73" stop-color="#50359c"/><stop offset="1" stop-color="#261d4a"/></radialGradient>
<linearGradient id="sun" x2="0" y2="1"><stop stop-color="#fff6e6"/><stop offset="1" stop-color="#ffc3ef"/></linearGradient>
<linearGradient id="front" x2=".2" y2="1"><stop stop-color="#39236c"/><stop offset="1" stop-color="#130e2e"/></linearGradient>
<filter id="grain"><feTurbulence baseFrequency=".74" numOctaves="3" stitchTiles="stitch"/></filter></defs>
<path fill="url(#sky)" d="M0 0H780V290H0Z"/>''']
for i in range(152):
 x=random.randrange(150,780);y=random.randrange(0,170)
 a.append(f'<circle fill="white" cx="{x}" cy="{y}" r="{random.random()*.97:.2f}" opacity="{random.random():.2f}"/>')
a.append('''<circle cx="539" cy="140" r="71" fill="url(#sun)"/>
<path fill="#f8ccff" opacity=".5" d="M286 124l130-4 84 3-188 3M537 96l72-4 81 2-103 3M365 104l38-3 35 2M600 128l96-7 84 4Z"/>
<path fill="#ae82f2" d="M0 210L260 160 334 175 402 136 425 144 450 134 528 170 593 132 620 139 701 87 780 130V290H0"/>
<path fill="#8259d9" d="M0 222L235 161 297 175 345 151 388 170 431 162 515 187 588 155 621 163 695 129 750 145 780 123V290H0"/>
<path fill="#5637ad" d="M0 265L239 174 324 196 380 179 431 199 509 207 579 178 668 154 704 130 739 125 780 99V290H0"/>
<path fill="#3b257c" d="M0 220L226 199 282 166 359 196 390 194 479 228 615 195 707 171 780 154V290H0"/>
<path fill="url(#front)" d="M0 290V228L255 195Q358 230 434 230C524 229 559 178 607 168L644 141 674 136 703 146 725 166 780 189V290"/>
<path fill="#bc91ff" d="M665 139Q599 162 625 167C705 180 606 196 566 207Q498 226 598 237T698 290H590Q620 267 537 250C414 222 550 203 597 191Q671 173 612 171Q578 166 665 139Z"/>
<path d="M664 140V65" stroke="#251849" stroke-width="3"/><path fill="#faf4ff" d="M665 65C682 54 701 80 724 65L724 94C702 110 688 85 665 95Z"/>
<path fill="#191337" d="M0 270Q240 203 410 254L532 290H0M695 290L780 216V290"/>''')
for x in list(range(240,436,6))+list(range(714,790,5)):
 y=231+(x-270)*.22 if x<500 else 290-(x-695)*.73
 h=random.randrange(10,72)
 a.append(f'<path fill="#191337" transform="translate({x} {y}) scale({h/60})" d="M0-60L-7-32H-4L-11-14H-7L-14 4H14L7-14H11L4-32H7Z"/>')
a.append('<path d="M0 0H780V290H0Z" filter="url(#grain)" opacity=".095"/></svg>')
open('public/peak.svg','w').write(''.join(a))
