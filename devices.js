// Les illustrations sont des écrans de verrouillage reconstitués, dessinés à l'échelle.
const Devices = (() => {
const versions = [
 [1,'(2007)'],[2,'3G'],[3,'3GS'],[4,'4'],[5,'4s'],[6,'5'],[7,'5c|5s'],[8,'6|6 Plus'],[9,'6s|6s Plus|SE (2016)'],[10,'7|7 Plus'],[11,'8|8 Plus|X'],[12,'XS|XS Max|XR'],[13,'11|11 Pro|11 Pro Max|SE (2020)'],[14,'12 mini|12|12 Pro|12 Pro Max'],[15,'13 mini|13|13 Pro|13 Pro Max|SE (2022)'],[16,'14|14 Plus|14 Pro|14 Pro Max'],[17,'15|15 Plus|15 Pro|15 Pro Max'],[18,'16|16 Plus|16 Pro|16 Pro Max|16e'],[26,'17|17 Pro|17 Pro Max|Air|17e'],[27,'18 Pro|18 Pro Max|Duo']
];
const ios = new Map(versions.flatMap(([n,group])=>group.split('|').map(m=>['iPhone '+m,n])));
const caption = name => ios.has(name) ? (ios.get(name)<4?'iPhone OS ':'iOS ')+ios.get(name) : '';
let uid=0;
function phone(name,isApple,variant=''){
 const hero=variant==='cover', v=ios.get(name)||(isApple?18:0), ident='device'+(++uid)+'-';
 const home=isApple && (v<11||/iPhone (8|SE)/.test(name)), old=home&&v<=6, short=home&&v<=5;
 const compact=home&&(v<8||name.includes('2016')), white=home&&!old&&(v<10||/Plus/.test(name)), duo=name.includes('Duo');
 const notch=isApple&&!home&&!duo&&(v<=15||v===16&&!name.includes('Pro')||/1[67]e/.test(name));
 const island=isApple&&!home&&!notch, android=!isApple;
 const fold=android&&/fold|magic v|oneplus open|find n/i.test(name), flip=android&&/flip|razr/i.test(name);
 const ultra=android&&/Galaxy S\d+ Ultra/.test(name), pixel=android&&/Pixel [45]/.test(name);
 const w=fold?322:duo?236:200, c=w/2, h=fold?366:duo?343:short?365:home?402:flip?466:android?431:416;
 const x=home?15:ultra?6:notch&&v<=13?10:7.5, y=home?(short?55:50):x;
 const sw=w-x*2,sh=h-y*2,r=home?(compact?22:30):ultra?14:fold?19:android?30:44;
 let defs='';
 const url=k=>'url(#'+ident+k+')';
 function grad(k,arr,dir='y'){
   let rad=dir==='r',type=rad?'radialGradient':'linearGradient';
   defs+='<'+type+' id="'+ident+k+'" '+(rad?'':dir==='x'?'x2="1" y2="0"':dir==='d'?'x2="1" y2="1"':'x2="0" y2="1"')+'>'+arr.map((col,i)=>'<stop offset="'+i/(arr.length-1)+'" stop-color="'+col+'"/>').join('')+'</'+type+'>';
   return url(k)
 }
 const rect=(a,b,l,t,rr,f,more='')=>`<rect x="${a}" y="${b}" width="${l}" height="${t}" rx="${rr}" fill="${f}" ${more}/>`;
 const circ=(a,b,l,f,more='')=>`<circle cx="${a}" cy="${b}" r="${l}" fill="${f}" ${more}/>`;
 const path=(d,f,more='')=>`<path d="${d}" fill="${f}" ${more}/>`;
 const line=(d,col,width)=>path(d,'none',`stroke="${col}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"`);
 const txt=(a,b,size,str,weight=500,extra='')=>`<text x="${a}" y="${b}" fill="white" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, Helvetica Neue, Arial, sans-serif" font-size="${size}" font-weight="${weight}" ${extra}>${str}</text>`;
 const metal=grad('metal',['#51515b','#ecedf2','#848794','#484851','#e6e9f1','#787984','#34333a','#a7a9af','#f9faff','#53525b'],'d');
 const edge=grad('edge',['#262830','#c5cad6','#656971','#25262f','#8c8f97','#e5e6ef','#1b1b1f'],'x');
 const lens=grad('glass',['#4862a0','#0e1932','#090b14','#222735','#060608'],'r');
 const cam=(a,b,size)=>circ(a,b,size,'#050506')+circ(a,b,size*.83,lens)+circ(a-size*.2,b-size*.25,size*.17,'#8095d4','opacity=".6"');
 const ebony='#070709';
 let rim=rect(0,0,w,h,r,metal,'stroke="#464650" stroke-width=".7"')+rect(1.6,1.6,w-3.2,h-3.2,r-1.6,edge)+rect(2.9,2.9,w-5.8,h-5.8,r-2.9,white?'#f8f8f8':ebony,'stroke="#ffffff55" stroke-width=".65"');
 function key(side,top,len){return rect(side?w-.35:-2.15,top,2.5,len,1.2,metal,'stroke="#434551" stroke-width=".45"')}
 rim+=android?key(1,82,57)+key(1,155,32):key(0,75,16)+key(0,109,31)+key(0,149,31)+(compact?rect(140,-2,31,2,1,edge):key(1,123,48));
 if(isApple&&v>=18&&!/16e/.test(name))rim+=rect(w-.6,h-117,1.6,43,.8,'#393b45');
 if(duo)rim+=rect(-2,10,5,h-20,2,edge);
 if(home){
  rim+=rect(c-16,y*.52-2,32,4,2,'#26262a')+line('M88 '+(y*.52)+'h24','#55565c',.75);
  if(v>=4)rim+=cam(c-30,y*.52,3.8)+circ(c,y*.28,1.9,'#17171b');
  rim+=circ(c,h-y/2,18,old?'#242427':edge)+circ(c,h-y/2,16.3,white?'#fafafa':'#0e0e10');
  if(old||name.includes('5c'))rim+=rect(c-6,h-y/2-6,12,12,2.3,'none','stroke="#aaa" stroke-width="1.3"');
 }else if(island||notch&&v>=15)rim+=rect(c-18,3.2,36,1.4,.7,'#333339');
 // Chaque fond est tracé dans un repère de 200 × 420.
 const bg=(...colors)=>rect(0,0,200,420,0,grad('back',colors));
 let art='';
 if(android){
   const palette=hero?0:name.split('').reduce((n,s)=>n+s.charCodeAt(0),0)%4;
   const [deep,main,light,ice]=[['#071f80','#2375fb','#64d8ff','#ecffff'],['#211068','#885cf6','#f093ea','#ffe3cc'],['#003e46','#008e9b','#5af2cf','#eaffe7'],['#58163f','#eb6172','#ffb382','#fff0e3']][palette];
   art=bg(deep,main,light,deep);
   art+=path('M-20 312C35 143 122 210 203 32V425H-20Z',grad('flow',[deep,main,light,ice],'d'));
   art+=path('M-12 326C62 129 136 277 211 93V420H-12Z',grad('satin',[ice,light,main,deep,main],'d'));
   art+=path('M-8 384C19 209 146 341 218 151V426H-8Z',grad('silk',[ice,light,main,deep]));
   for(let i=0;i<16;i++)art+=line(`M-8 ${352+i*3}C32 ${169+i*5} 143 ${338+i*2} 218 ${114+i*5}`,'#ffffff25',.55);
 }else if(v===16&&island||hero){
   art=bg('#451082','#a343ee','#f89dea','#fee8fe','#100833');
   art+=circ(100,-10,239,grad('orb',['#15063c','#330462','#670d95','#ed75e4','#fff0fc']));
   art+=circ(100,386,222,grad('night',['#000009','#020108','#030108','#141339','#524bc2','#dda4ff'],'r'));
   art+=circ(100,386,217,grad('shadow',['#2d126e','#07021a','#010007','#120621']));
 }else if(v>=26){
   const p=duo||name.includes('Air')?['#033993','#379bed','#caf8fc']:v===27?name.includes('Max')?['#39071f','#b83f67','#ffb7af']:['#122050','#598dd5','#d0f7ff']:name.includes('Pro')?name.includes('Max')?['#0a1a33','#3258ac','#86cdff']:['#6d1d06','#f86507','#ffe8a4']:['#2b114e','#a782e9','#ffdaff'];
   art=bg(p[0],p[1],p[2],p[0]);
   for(let i=0;i<5;i++)art+=path(`M-5 ${136+44*i} Q90 ${219+55*i} 205 ${46+59*i}V430H-5Z`,grad('l'+i,[p[2],p[1],p[0],p[1]],i%2?'d':'y'),'stroke="#ffffff55"');
 }else if(v===18){
   let p=name.includes('Pro')?name.includes('Max')?['#714227','#ebbe98','#ffefdd']:['#363341','#b7ab9c','#ffead6']:name.includes('Plus')?['#165655','#29bcc3','#8ffff8']:['#1b2392','#676aff','#abdfff'];
   art=bg(p[0],'#00000b','#050410',p[0]);
   let stroke=grad('ring',[p[2],p[1],p[0],'#05030a',p[0],p[1],p[2]],'d');
   for(let i=0;i<2;i++)art+=rect(i?36:-74,i?201:-87,238,306,117,'none',`stroke="${stroke}" stroke-width="35" transform="rotate(29 100 210)"`)+rect(i?53:-57,i?218:-70,204,272,99,'none','stroke="#fff9" transform="rotate(29 100 210)"');
 }else if(v===17){
   let pro=name.includes('Pro');art=bg(pro?'#141418':'#254a6c',pro?'#817269':'#a7cdd7','#121924');
   for(let i=0;i<3;i++)art+=path(`M-5 ${157+i*69}Q105 ${285+i*47} 205 ${130+i*43}V430H-5Z`,grad('sand'+i,pro?['#dccbbc','#726961','#332c29','#0c0a08']:['#f5fff0','#9ccee3','#5487a2','#918acc'],'d'));
   for(let i=1;i<110;i++)art+=circ(i*137%201,i*i%263+145,i%3*.38,'#fff4');
 }else if(v===14||v===15||v===16){
   let p=name.includes('Pro')?['#09104b','#145fd4','#4dedff']:v===14?['#50063c','#fc533d','#ffcd57']:v===15?['#250953','#8125cc','#ffb2ea']:['#02377e','#279ff5','#bdfcff'];
   art=bg(p[0],p[1],p[2]);
   if(v===14||v===16)for(let i=0;i<4;i++) art+=circ(100,i*110+44,132,grad('o'+i,[p[i%2],p[1],p[2],p[0]],i%2?'d':'y'),'opacity=".88"');
   else for(let i=0;i<4;i++)art+=rect(-115,96+i*71,420,112,54,grad('b'+i,[p[0],p[1],p[2],p[1]],'d'),'transform="rotate(-38 100 210)"');
 }else if(v===13||v===11){
   art=bg('#062664','#16bdf4','#fa475d','#840328');
   art+=path('M0 94Q69 278 200 106V420H0Z',grad('reef',['#fffdeb','#ffc483','#ff4555','#bf004b'],'d'))+path('M0 166C61 382 139 96 200 229V420H0Z',grad('reef2',['#4814bf','#4bdfff','#ff508e','#8b0a42']));
   if(v===13&&!name.includes('SE'))art+=circ(11,264,92,grad('bubble',['#ff7e5a','#ffe2ae','#ff174f'],'r'))+circ(189,319,111,grad('bubble2',['#3520b6','#00ddfe','#a8f4fd'],'r'));
 }else if(v===12||v===10){
   art=bg('#08081b','#000','#020311');
   art+=circ(119,262,129,grad('planet',name.includes('Max')?['#100916','#eb9d5a','#f7eed2','#795128','#171016']:['#051527','#138bd5','#ff8a87','#eae5ff','#1a29a8'],'d'));
   for(let i=0;i<18;i++)art+=path(`M-1 ${271+i*5}Q41 ${217+i*7} 115 ${262+i*4}T211 ${186+i*5}`,'none','stroke="#fff3" stroke-width="2"');
 }else if(v===9){
   art=bg('#000','#000')+'<image href="combattant.webp" x="0" y="23" width="200" height="420" preserveAspectRatio="xMidYMid meet"/>';
 }else{
   art=bg(old?'#071723':'#051e56','#076b99','#32abc9','#1261a3');
   for(let i=1;i<=38;i++){let a=i*67%199,b=(i*i*31)%420,l=(i*17%11+2)*(v===7?2:1);art+=circ(a,b,l,old?'#03294a45':'#bafffc38','stroke="#dfffff66"')+circ(a-l*.32,b-l*.5,l*.18,'#fff9')}
 }
 const clip=ident+'screen';
 defs+=`<clipPath id="${clip}">${rect(0,0,sw,sh,home?1:r-x,'white')}</clipPath>`;
 let screen=`<g transform="scale(${sw/200} ${sh/420})">${art}</g>`;
 const mid=sw/2;
 const statusTop=home?9:android?13:16;
 const right=sw-(home?4:android?11:15);
 let signal='';
 for(let i=0;i<4;i++)signal+=rect(i*2.7,1-i*1.35,2,2+i*1.35,.55,'white');
 signal+=path('M12 -1.6 Q17 -5.6 22 -1.6L17 3Z','white')+rect(24,-3,11,6,1.6,'none','stroke="white" stroke-width=".65"')+rect(25,-2,8,4,.9,'white')+rect(35.6,-1,1,2,.4,'white');
 screen+=`<g transform="translate(${right-30} ${statusTop}) scale(.8)">${signal}</g>`;
 if(home||android||notch||island)screen+=txt(home?25:28,statusTop+2,6.2,android?'Orange F':'Orange',600);
 if(old)screen+=rect(0,15,sw,66,0,'#0006')+line('M0 81h170','#fff6',.7);
 const lock=(a,b)=>line(`M${a-2.5} ${b}v-2a2.5 2.5 0 0 1 5 0v2`,'#fff',1.25)+rect(a-4,b,8,6,1.4,'white');
 const date='Lundi 9 juin';
 if(android){
    screen+=lock(mid,34)+txt(mid,102,45,'12:45',400,'letter-spacing="-2"')+txt(mid,119,9,'lun. 9 juin',500);
    for(let i of [17,sw-17])screen+=circ(i,sh-27,10,'#0004');
    screen+=line(`M14 ${sh-30}q0 6 6 6`,'#fff',3)+rect(sw-22,sh-30,10,7,2,'white')+circ(sw-17,sh-26.5,2.4,'#526394');
    screen+=rect(mid-25,sh-6,50,2,1,'white');
    if(fold||flip)screen+=fold?rect(mid-3,0,6,sh,0,'#0002'):rect(0,sh/2-2,sw,4,0,'#0002');
 }else{
    if(!home&&!island)screen+=lock(mid,35);
    if(v>=16){
      const glass=v>=26;
      screen+=txt(mid,glass?55:53,10,date,550);
      screen+=txt(mid,glass?91:101,glass?49:53,'9:41',650,`letter-spacing="-2.6" ${glass?'transform="translate(0 -29) scale(1 1.53)" fill-opacity=".72" stroke="white" stroke-width=".6"':''}`);
    }else{
      const baseline=old?59:home?70:93;
      screen+=txt(mid,baseline,old?41:46,'9:41',old?400:300,'letter-spacing="-2"')+txt(mid,baseline+15,9.3,'Lundi 9 juin');
    }
    if(old){
      screen+=rect(0,sh-50,sw,50,0,'#0008')+rect(8,sh-39,sw-16,29,6,'#0007','stroke="#fff7"')+rect(10,sh-37,33,25,5,grad('slider',['white','#aaa']))+line(`M18 ${sh-24}h15m-6 -5l6 5-6 5`,'#737373',2)+txt(102,sh-21,10,'Déverrouiller');
    }else if(home)screen+=txt(mid,sh-18,7.3,v<10?'Faire glisser pour déverrouiller':'Appuyez sur le bouton principal',400);
    else {
      const by=sh-35;
      screen+=circ(25,by,12,'#10092766','stroke="#fff4" stroke-width=".5"')+circ(sw-25,by,12,'#10092766','stroke="#fff4" stroke-width=".5"');
      screen+=path(`M21 ${by-5}h8l-2 4v6h-4v-6Z`,'white')+line(`M21 ${by-7}h8`,'white',1)+circ(25,by+1,1,'#777');
      screen+=rect(sw-31,by-4,12,9,2,'white')+rect(sw-28,by-6,6,4,1,'white')+circ(sw-25,by+.5,3.3,'#45404b')+circ(sw-25,by+.5,2.5,'#fff');
      if(v<26)screen+=rect(mid-32,sh-6,64,2.3,1.15,'white');
    }
 }
 if(notch){
    const len=v>=15?79:99;
    screen+=path(`M${mid-len/2-6} -1q6 0 6 6v2q0 12 12 12h${len-24}q12 0 12-12V5q0-6 6-6Z`,ebony)+cam(mid+(v>=15?-26:28),8,4.2);
    if(v<15)screen+=rect(mid-15,7,30,3,1.5,'#25272a');
 }else if(island){
    const len=v>=27?51:62;
    screen+=rect(mid-len/2,6,len,18,9,'#020203')+cam(mid+len/2-9,15,5.25)+circ(mid-len/2+9,15,3.1,'#0e0e12');
 }else if(android)screen+=cam(pixel?17:mid,12.5,hero?5.8:5.25);
 const out=`<g transform="translate(${x} ${y})" clip-path="url(#${clip})">${screen}</g>`;
 return `<svg class="device" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="-4 -4 ${w+8} ${h+8}"><defs>${defs}</defs>${rim}${out}</svg>`;
}
return {phone,caption,models:[...ios.keys()]};
})();
