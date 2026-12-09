'use strict';
function wrapText(ctx,text,width){
  const lines=[];
  let line='';
  for(const word of text.trim().split(/\s+/)){
    const next=line?line+' '+word:word;
    if(ctx.measureText(next).width<=width){line=next;continue;}
    if(line)lines.push(line);
    line='';
    for(const glyph of word){
      if(line && ctx.measureText(line+glyph).width>width){lines.push(line);line='';}
      line+=glyph;
    }
  }
  if(line)lines.push(line);
  return lines;
}
async function loaded(src){
  const img=new Image();img.src=src;await img.decode();return img;
}
async function weatherCard(report,hat){
  const family='"Uncial Antiqua", Georgia, serif';
  const [bg]=await Promise.all([
    loaded(hat.worn[report.pose]),
    document.fonts.load('36px '+family,'Bonnet Weer')
  ]);
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
  const width=900, edge=40, pictureTop=84;
  const pictureHeight=Math.round(width*bg.naturalHeight/bg.naturalWidth);
  const gold='#d8b576', ivory='#f4ecd8';
  const blocks=[
    {text:'Bonnetweer? Ja!',size:60,leading:76,gap:12,color:gold},
    {text:report.label,size:26,leading:37,gap:9,color:ivory},
    {text:report.line,size:31,leading:43,gap:17,color:ivory},
    {text:report.measure,size:23,leading:34,gap:9,color:ivory},
    {text:hat.name+'   ·   tijdvoorbonnet.nl',size:22,leading:32,gap:0,color:gold}
  ];
  let top=pictureTop+pictureHeight+26;
  for(const block of blocks){
    ctx.font=block.size+'px '+family;
    block.lines=wrapText(ctx,block.text,width-2*edge);
    block.baseline=top+block.size;
    top+=block.lines.length*block.leading+block.gap;
  }
  canvas.width=width;canvas.height=top+25;
  ctx.fillStyle='#10221e';ctx.fillRect(0,0,width,canvas.height);
  ctx.fillStyle=ivory;ctx.font='36px '+family;ctx.fillText('Bonnet Weer',edge,56);
  ctx.textAlign='right';ctx.font='21px '+family;ctx.fillText('Camerons-Duinzwervers',width-edge,55);ctx.textAlign='left';
  ctx.drawImage(bg,0,pictureTop,width,pictureHeight);
  ctx.fillStyle=gold;ctx.fillRect(0,pictureTop+pictureHeight,width,3);
  for(const block of blocks){
    ctx.font=block.size+'px '+family;ctx.fillStyle=block.color;
    block.lines.forEach((s,i)=>ctx.fillText(s,edge,block.baseline+i*block.leading));
  }
  return new Promise((resolve,reject)=>canvas.toBlob(f=>f?resolve(f):reject(Error('Geen afbeelding')),'image/png'));
}
byId('share').onclick=async()=>{
  const snapshot=result, hat=hats[selected];if(!snapshot)return;
  const text=[snapshot.label,'Bonnetweer? Ja!',snapshot.line,snapshot.measure,hat.name+' · tijdvoorbonnet.nl'].join('\n');
  try{
    let file;
    try{file=new File([await weatherCard(snapshot,hat)],'bonnetweer.png',{type:'image/png'});}catch{}
    if(result!==snapshot)return;
    if(file && navigator.canShare?.({files:[file]})){await navigator.share({files:[file],title:'Bonnet Weer'});return;}
    if(file){
      const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);byId('shareStatus').textContent='Weerkaart klaargezet om te bewaren.';return;
    }
    if(navigator.share){await navigator.share({title:'Bonnet Weer',text});return;}
    await navigator.clipboard.writeText(text);byId('shareStatus').textContent='Weerbericht gekopieerd.';
  }catch(err){if(err.name!=='AbortError')byId('shareStatus').textContent=text;}
};
