const L=new Function(await readFile('_gen/lib.js'))();
const head=await readFile('_gen/head.html');
const ev=async(n)=>new Function('L',await readFile('_gen/'+n+'.js'))(L);
const a=await ev('s1');L.today=a.today;
const b=await ev('s2'),c=await ev('s3'),d=await ev('s4');
const files=[['Kun Fuel - 1 Today',[d.intro,a.s1,a.s9]],['Kun Fuel - 2 Logging',[b.s2,b.s3,b.s4,b.s5]],['Kun Fuel - 3 Week and Weight',[c.s6,c.s7]],['Kun Fuel - 4 Setup and Settings',[c.s8,c.s10,c.s11]],['Kun Fuel - 5 Design System',[d.s12]]];
const nav=(cur)=>'<div style="display:flex;gap:8px;align-items:center;padding:20px 52px 0;width:2000px;box-sizing:border-box"><span style="font:600 12px ui-monospace,Menlo,monospace;letter-spacing:.12em;color:rgba(255,255,255,.5);margin-right:8px">KUN FUEL</span>'+files.map(([n],i)=>'<a href="'+n.replace(/ /g,'%20')+'.dc.html" style="font:600 12px system-ui,sans-serif;text-decoration:none;padding:7px 14px;border-radius:9999px;'+(i===cur?'background:#fff;color:#111':'color:#fff;border:1px solid rgba(255,255,255,.22)')+'">'+n.replace('Kun Fuel - ','')+'</a>').join('')+'</div>';
let i=0;
for(const [name,parts] of files){
let body=(i===0?'':nav(i))+parts.join('\n');body=body.replace(/(-webkit-)?backdrop-filter:[^;"]*;?/g,'').replace(/var\(--g2\) (6|7)\d%/g,'var(--g2) 90%');
const out='<!DOCTYPE html>\n<html>\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<script src="./support.js"></script>\n</head>\n<body>\n<x-dc>\n'+head+'\n<div data-theme="{{ theme }}">\n'+body+'\n</div>\n</x-dc>\n<script type="text/x-dc" data-dc-script data-props=\'{"accent":{"editor":"enum","options":["lagoon","dusk"],"default":"lagoon","tsType":"string","section":"Accent"}}\'>\nclass Component extends DCLogic { renderVals(){ return { theme: this.props.accent ?? \'lagoon\' }; } }\n<\/script>\n</body>\n</html>';
await saveFile(name+'.dc.html',out);log(name,out.length);i++;}

for(const [id,ph] of Object.entries(L.FR)){const h=ph.replace(/(-webkit-)?backdrop-filter:[^;"]*;?/g,'').replace(/var\(--g2\) (6|7)\d%/g,'var(--g2) 90%');await saveFile('frames/kf-'+id+'.dc.html','<!DOCTYPE html>\n<html>\n<head>\n<meta charset="utf-8">\n<script src="./support.js"></script>\n</head>\n<body>\n<x-dc>\n'+h+'\n</x-dc>\n<script type="text/x-dc" data-dc-script>\nclass Component extends DCLogic { renderVals(){ return {}; } }\n<\/script>\n</body>\n</html>');}
log(Object.keys(L.FR).length+' frames');