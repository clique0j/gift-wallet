/* Applies the saved color look before the page is drawn. */
(()=>{const L={teal:['Teal','#0f4c5c'],blue:['Blue','#1d4e89'],green:['Green','#24573c'],purple:['Purple','#4a3a7a'],gray:['Gray','#33383f'],light:['Light','#eef0f2'],berry:['Berry','#a8123e']};
const K='giftwallet.look',set=k=>{if(!Object.hasOwn(L,k))k='teal';document.documentElement.dataset.look=k;const m=document.querySelector('meta[name=theme-color]');if(m)m.content=L[k][1];return k};
let now='teal';try{now=localStorage.getItem(K)||now}catch{}now=set(now);
window.looks={list:L,get:()=>now,set:k=>{now=set(k);try{localStorage.setItem(K,now)}catch{}}}})();
/* iPhone launch screen: drawn here so that it fits every iPhone size. iOS reads it when the app is added to the Home Screen. */
if(/iPhone|iPod/.test(navigator.userAgent)&&!navigator.standalone){const im=new Image();im.onload=()=>{try{
  const r=devicePixelRatio||3,w=Math.min(screen.width,screen.height),h=Math.max(screen.width,screen.height),c=document.createElement('canvas'),g=c.getContext('2d');c.width=w*r;c.height=h*r;
  g.fillStyle='#0f4c5c';g.fillRect(0,0,c.width,c.height);const s=120*r,x=(c.width-s)/2,y=(c.height-s)/2;
  g.beginPath();g.roundRect(x,y,s,s,27*r);g.clip();g.drawImage(im,x,y,s,s);
  const l=document.createElement('link');l.rel='apple-touch-startup-image';l.media=`(device-width:${w}px) and (device-height:${h}px) and (-webkit-device-pixel-ratio:${r}) and (orientation:portrait)`;l.href=c.toDataURL('image/png');document.head.append(l)}catch{}};
  im.src=new URL('icons/icon-512.png',document.baseURI).href}
