// Deterministic, editable SVG masters and derivative assets. No generated-image edits.
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const sharp = require('sharp');
const root = path.resolve(__dirname, '..');
const out = path.join(root, 'brand');
fs.mkdirSync(out, { recursive: true });
const orange = '#FF8A4C', ink = '#10151C', white = '#F5F2EB';
const d = 'M0 0H42C98 0 98 84 42 84H0Z M22 22V62H42C68 62 68 22 42 22Z';
const tiles = [[0,0,0], [100,0,90], [100,100,180], [0,100,270]];
const clamp = x => Math.max(0, Math.min(1,x));
function mark(color=orange, time=null) {
  return tiles.map(([x,y,angle],i) => {
    const p = time===null ? 1 : clamp((time-0.24-i*0.22)/0.36);
    const ease = 1-Math.pow(1-p,3);
    const move = (1-ease)*70;
    const a = angle-(1-ease)*35;
    return `<g opacity="${clamp(p*3)}" transform="translate(${x+(x?move:-move)} ${y+(y?move:-move)}) translate(42 42) rotate(${a}) scale(${0.76+0.24*ease}) translate(-42 -42)"><path d="${d}" fill="${color}" fill-rule="evenodd"/></g>`;
  }).join('');
}
function svg(w,h,body) { return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`; }
const textStyle = 'font-family="Segoe UI,Arial,sans-serif"';
function frame(time) {
  const opacity=1-clamp((time-2.95)/0.45);
  const word=clamp((time-1.23)/0.35);
  return svg(1920,1080,`<rect width="1920" height="1080" fill="${ink}"/><g opacity="${opacity}"><g transform="translate(822 268) scale(1.5)">${mark(orange,time)}</g><g opacity="${word}" transform="translate(0 ${14*(1-word)})"><text x="960" y="685" text-anchor="middle" ${textStyle} font-size="105" font-weight="700" letter-spacing="-4" fill="${white}">Quad D</text><text x="960" y="745" text-anchor="middle" ${textStyle} font-size="20" letter-spacing="8" fill="#A7AFBA">GAMES &amp; DEVELOPMENT</text></g></g>`);
}
async function main() {
  for(const [name,color] of [['orange',orange],['light',white],['dark',ink]]) {
    const source=svg(240,240,`<g transform="translate(28 28)">${mark(color)}</g>`);
    fs.writeFileSync(path.join(out,`quad-d-mark-${name}.svg`),source);
    await sharp(Buffer.from(source)).resize(1024,1024).png().toFile(path.join(out,`quad-d-mark-${name}.png`));
  }
  const lockup=svg(720,240,`<g transform="translate(28 28)">${mark()}</g><text x="265" y="155" ${textStyle} font-size="100" font-weight="700" letter-spacing="-4" fill="${white}">Quad D</text>`);
  fs.writeFileSync(path.join(out,'quad-d-lockup.svg'),lockup);
  await sharp(Buffer.from(lockup)).resize(1800,600).png().toFile(path.join(out,'quad-d-lockup.png'));
  const avatar=svg(512,512,`<rect width="512" height="512" rx="108" fill="${ink}"/><g transform="translate(100 100) scale(1.696)">${mark()}</g>`);
  fs.writeFileSync(path.join(out,'quad-d-avatar.svg'),avatar);
  await sharp(Buffer.from(avatar)).png().toFile(path.join(out,'quad-d-avatar.png'));
  const hero=svg(1280,400,`<rect width="1280" height="400" rx="24" fill="${ink}"/><path d="M920 0V400M1040 0V400M1160 0V400M840 80H1280M840 200H1280M840 320H1280" stroke="#27303B" stroke-width="1"/><g transform="translate(67 105) scale(1.03)">${mark()}</g><text x="318" y="203" ${textStyle} font-size="91" font-weight="700" letter-spacing="-4" fill="${white}">Quad D</text><text x="322" y="249" ${textStyle} font-size="16" letter-spacing="5" fill="${orange}">GAMES &amp; DEVELOPMENT</text><text x="68" y="352" ${textStyle} font-size="15" fill="#A7AFBA">FOUR Ds. ONE PLAYFUL BEGINNING.</text><g transform="translate(1004 155) scale(.47)">${mark('#394451')}</g>`);
  fs.writeFileSync(path.join(out,'quad-d-banner.svg'),hero);
  await sharp(Buffer.from(hero)).png().toFile(path.join(out,'quad-d-banner.png'));
  await sharp(Buffer.from(frame(2))).resize(1280,720).png().toFile(path.join(out,'quad-d-intro-poster.png'));
  const board=svg(1280,900,`<rect width="1280" height="900" fill="#EDE9E1"/><rect x="32" y="32" width="1216" height="540" rx="22" fill="${ink}"/><text x="76" y="87" ${textStyle} font-size="15" letter-spacing="4" fill="#A7AFBA">QUAD D / STUDIO IDENTITY / 01</text><g transform="translate(240 180) scale(1.3)">${mark()}</g><text x="550" y="337" ${textStyle} font-size="110" font-weight="700" letter-spacing="-5" fill="${white}">Quad D</text><text x="558" y="384" ${textStyle} font-size="16" letter-spacing="5" fill="${orange}">GAMES &amp; DEVELOPMENT</text><text x="76" y="528" ${textStyle} font-size="16" fill="#A7AFBA">Four Ds. One playful beginning.</text><rect x="32" y="596" width="380" height="272" rx="20" fill="${ink}"/><g transform="translate(145 637) scale(.84)">${mark()}</g><rect x="436" y="596" width="380" height="272" rx="20" fill="${orange}"/><g transform="translate(549 637) scale(.84)">${mark(ink)}</g><rect x="840" y="596" width="408" height="272" rx="20" fill="${white}"/><rect x="875" y="642" width="84" height="84" rx="18" fill="${orange}"/><rect x="975" y="642" width="84" height="84" rx="18" fill="${ink}"/><rect x="1075" y="642" width="84" height="84" rx="18" fill="#DDD8CF"/><text x="875" y="778" ${textStyle} font-size="18" font-weight="600" fill="${ink}">Warm / Playful / Constructive</text><text x="875" y="818" ${textStyle} font-size="15" fill="#59616A">#FF8A4C   #10151C   #F5F2EB</text>`);
  await sharp(Buffer.from(board)).png().toFile(path.join(out,'quad-d-brand-board.png'));
  if (!process.env.QUADD_FFMPEG) return;
  const target=path.join(root,'unity','com.quadd.intro','Runtime','Resources','QuadD','QuadDIntro.mp4');
  fs.mkdirSync(path.dirname(target),{recursive:true});
  const ff=spawn(process.env.QUADD_FFMPEG,['-y','-f','rawvideo','-pixel_format','rgb24','-video_size','1920x1080','-framerate','30','-i','pipe:0','-i',path.join(out,'quad-d-intro.wav'),'-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart','-shortest',target],{stdio:['pipe','ignore','pipe']});
  let err=''; ff.stderr.on('data',b=>err+=b);
  const done=new Promise((resolve,reject)=>{ff.on('error',reject);ff.on('close',c=>c===0?resolve():reject(new Error(err)));});
  ff.stdin.on('error',()=>{});
  for(let f=0;f<102;f++) {
    const pixels=await sharp(Buffer.from(frame(f/30))).removeAlpha().raw().toBuffer();
    if(!ff.stdin.write(pixels)) await new Promise(r=>ff.stdin.once('drain',r));
  }
  ff.stdin.end(); await done;
  console.log('Brand assets and 1920x1080 intro exported.');
}
main().catch(e=>{console.error(e);process.exit(1)});
