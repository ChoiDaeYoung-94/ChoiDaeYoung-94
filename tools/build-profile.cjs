// Code-native title cards and an explanation of the existing vector mark.
const fs=require('fs'),path=require('path'),sharp=require('sharp');
const root=path.resolve(__dirname,'..'),brand=path.join(root,'brand');
const d='M0 0H42C98 0 98 84 42 84H0Z M22 22V62H42C68 62 68 22 42 22Z';
if(!fs.readFileSync(path.join(__dirname,'build-brand.cjs'),'utf8').includes(d))throw Error('Diagram must match the master D path.');
const font='font-family="Segoe UI,Arial,sans-serif"';
const svg=(w,h,b)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${b}</svg>`;
const glyph=(a,x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s}) translate(42 42) rotate(${a}) translate(-42 -42)"><path fill="#FF8A4C" fill-rule="evenodd" d="${d}"/></g>`;
async function write(name,s){fs.writeFileSync(path.join(brand,name+'.svg'),s);await sharp(Buffer.from(s)).png().toFile(path.join(brand,name+'.png'));}
(async()=>{
fs.mkdirSync(path.join(brand,'games'),{recursive:true});
const cards=[
 ['pawblossom-puzzle','#92D8B0','MATCH-3 PUZZLE','Pawblossom','Puzzle','<g transform="translate(575 114) rotate(8 80 80)"><rect width="72" height="72" rx="20" fill="#92D8B0"/><rect x="84" width="72" height="72" rx="20" fill="#FF8A4C"/><rect y="84" width="72" height="72" rx="20" fill="#F5F2EB"/><rect x="84" y="84" width="72" height="72" rx="20" fill="#D7BBF2"/><path d="M36 18L42 30L54 36L42 42L36 54L30 42L18 36L30 30Z" fill="#173B30"/></g>'],
 ['sudden-force','#91B9F7','MULTIPLAYER FPS','Sudden Force','FPS','<g transform="translate(655 198)" fill="none" stroke="#91B9F7" stroke-width="6"><circle r="76"/><circle r="36"/><path d="M0-105V-53M0 53V105M-105 0H-53M53 0H105"/><circle r="5" fill="#91B9F7" stroke="none"/></g>'],
 ['monster-tamer','#D7BBF2','MONSTER ACTION','Monster','Tamer','<g transform="translate(574 118)"><path d="M12 49L12 0L51 27Q80 10 109 27L148 0V49Q171 80 147 119Q130 153 80 153Q30 153 13 119Q-11 80 12 49Z" fill="#D7BBF2"/><ellipse cx="51" cy="80" rx="9" ry="14" fill="#10151C"/><ellipse cx="109" cy="80" rx="9" ry="14" fill="#10151C"/><path d="M69 108Q80 119 91 108" fill="none" stroke="#10151C" stroke-width="6" stroke-linecap="round"/></g>']
];
for(const [id,color,label,a,b,art]of cards)await write('games/'+id,svg(840,400,`<rect width="840" height="400" rx="24" fill="#151D27"/><path d="M520 0V400M0 320H840" stroke="#2A3543"/><text x="46" y="61" ${font} font-size="15" letter-spacing="3" fill="${color}">${label}</text><text x="42" y="190" ${font} font-size="57" font-weight="700" letter-spacing="-2" fill="#F5F2EB">${a}</text><text x="42" y="253" ${font} font-size="57" font-weight="700" letter-spacing="-2" fill="#F5F2EB">${b}</text>${art}<text x="46" y="366" ${font} font-size="15" letter-spacing="4" fill="#A7AFBA">QUAD D / IN DEVELOPMENT</text>`));
let drawing='';for(let i=0;i<4;i++){const x=54+i*212;drawing+=glyph(i*90,x+42,156,1.1)+`<text x="${x+88}" y="312" text-anchor="middle" ${font} font-size="20" fill="#F5F2EB">D / ${i*90}°</text>`;}
drawing+='<path d="M920 220H975M959 205L975 220L959 235" stroke="#A7AFBA" stroke-width="3" fill="none"/>';
for(const[x,y,a]of [[0,0,0],[100,0,90],[100,100,180],[0,100,270]])drawing+=glyph(a,1012+x*.85,140+y*.85,.85);
await write('quad-d-construction',svg(1280,430,`<rect width="1280" height="430" rx="22" fill="#10151C"/><text x="54" y="66" ${font} font-size="18" letter-spacing="4" fill="#FF8A4C">ONE CAPITAL D. FOUR DIRECTIONS.</text>${drawing}<text x="54" y="385" ${font} font-size="18" fill="#A7AFBA">D + D + D + D = Quad D</text>`));
console.log('Game title cards and D construction diagram exported.');
})().catch(e=>{console.error(e);process.exit(1)});
