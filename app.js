/* PDF Compressor Web: client-side PDF rasterization and recompression. */
'use strict';
const $=id=>document.getElementById(id);
pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
let files=[];let lang='ar';
const words={
 ar:{eyebrow:'أداة مجانية • تعمل داخل متصفحك',title:'قلّل حجم ملفات PDF<br><span>بسهولة وبدون تعقيد</span>',subtitle:'ارفع ملفًا أو عدة ملفات، اختر الحجم المستهدف، وحمّل النسخ المضغوطة.',dropTitle:'اسحب ملفات PDF وأفلتها هنا',dropSub:'أو اضغط لاختيار الملفات من جهازك',fileNote:'يمكنك اختيار أكثر من ملف • PDF فقط',targetLabel:'الحجم المستهدف لكل ملف',targetHint:'سيحاول البرنامج الوصول إلى هذا الحجم مع الحفاظ على أفضل جودة ممكنة.',qualityLabel:'مستوى الضغط',balanced:'متوازن — جودة جيدة وحجم أقل',high:'جودة أعلى — حجم أكبر',strong:'ضغط قوي — حجم أصغر',qualityHint:'الضغط يحوّل الصفحات إلى صور؛ قد لا تبقى النصوص قابلة للتحديد أو البحث.',compress:'ضغط الملفات',privateTitle:'خصوصيتك أولًا',privateText:'تتم المعالجة على جهازك داخل المتصفح، ولا يتم رفع ملفاتك إلى خادم.',multiTitle:'ملفات متعددة',multiText:'اضغط عدة ملفات في عملية واحدة وحمّل كل نتيجة بشكل منفصل.',controlTitle:'تحكم في الضغط',controlText:'اختر مستوى الضغط والحجم المستهدف حسب احتياجك.',footer:'أداة مجانية لضغط ملفات PDF — تتم المعالجة محليًا في متصفحك.',working:'جاري ضغط الملفات…',done:'اكتملت المعالجة.',none:'اختر ملف PDF واحدًا على الأقل.',badTarget:'أدخل حجمًا مستهدفًا صحيحًا أكبر من 0.',failed:'تعذرت معالجة هذا الملف: ',original:'الأصلي',compressed:'بعد الضغط',saved:'التوفير',over:'لم نصل إلى الحجم المستهدف؛ هذه أصغر نتيجة أمكن إنتاجها.',success:'تم الوصول إلى الحجم المستهدف.',remove:'حذف',download:'تحميل',pages:'صفحة',processing:'معالجة',invalid:'تعذر قراءة الملف كـ PDF.'},
 en:{eyebrow:'Free tool • Runs in your browser',title:'Make your PDF files<br><span>smaller, simply</span>',subtitle:'Upload one or more PDFs, set a target size, and download compressed copies.',dropTitle:'Drag and drop PDF files here',dropSub:'or click to browse your device',fileNote:'Multiple files supported • PDF only',targetLabel:'Target size per file',targetHint:'The tool aims for this size while preserving the best possible quality.',qualityLabel:'Compression level',balanced:'Balanced — good quality, smaller size',high:'Higher quality — larger size',strong:'Strong compression — smaller size',qualityHint:'Pages are converted to images; text may no longer be selectable or searchable.',compress:'Compress files',privateTitle:'Privacy first',privateText:'Files are processed locally in your browser and are not uploaded to a server.',multiTitle:'Multiple files',multiText:'Process several PDFs in one batch and download each result separately.',controlTitle:'Compression control',controlText:'Choose a compression level and target size for your needs.',footer:'Free PDF compressor — files are processed locally in your browser.',working:'Compressing files…',done:'Processing complete.',none:'Select at least one PDF file.',badTarget:'Enter a valid target size greater than 0.',failed:'Could not process this file: ',original:'Original',compressed:'Compressed',saved:'Saved',over:'Target not reached; this is the smallest result produced.',success:'Target size reached.',remove:'Remove',download:'Download',pages:'pages',processing:'Processing',invalid:'Could not read this PDF.'}
};
function t(k){return words[lang][k]||k}
function fmt(bytes){if(!Number.isFinite(bytes)||bytes<0)return '—';if(bytes<1024*1024)return (bytes/1024).toFixed(1)+' KB';return (bytes/1048576).toFixed(2)+' MB'}
function renderFiles(){$('fileList').innerHTML='';files.forEach((f,i)=>{let row=document.createElement('div');row.className='file-item';row.innerHTML=`<span class="file-icon">PDF</span><div class="file-meta"><b></b><small>${fmt(f.size)}</small></div><button class="remove" aria-label="${t('remove')}">×</button>`;row.querySelector('b').textContent=f.name;row.querySelector('button').onclick=()=>{files.splice(i,1);renderFiles()};$('fileList').append(row)});$('compressBtn').disabled=!files.length}
function addFiles(list){for(const f of list){if(f.type==='application/pdf'||f.name.toLowerCase().endsWith('.pdf')){if(!files.some(x=>x.name===f.name&&x.size===f.size))files.push(f)}}renderFiles()}
$('fileInput').addEventListener('change',e=>{addFiles(e.target.files);e.target.value=''});
const dz=$('dropzone');['dragenter','dragover'].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.add('drag')}));['dragleave','drop'].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.remove('drag')}));dz.addEventListener('drop',e=>addFiles(e.dataTransfer.files));
$('langBtn').onclick=()=>{lang=lang==='ar'?'en':'ar';document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';$('langBtn').textContent=lang==='ar'?'English':'العربية';document.querySelectorAll('[data-i18n]').forEach(el=>{let k=el.dataset.i18n;el.innerHTML=t(k)});renderFiles()};
function compressionProfile(level){
 // Preserve the three existing UI choices while using the original Python
 // compressor's DPI -> JPEG quality -> grayscale fallback strategy.
 if(level==='high')return {dpiMax:300,qualityMax:85,grayscale:true};
 if(level==='strong')return {dpiMax:150,qualityMax:65,grayscale:true};
 return {dpiMax:220,qualityMax:78,grayscale:true};
}
async function buildAt(pdf,opts){
 const {jsPDF}=window.jspdf;let out=null;
 for(let i=1;i<=pdf.numPages;i++){
  const page=await pdf.getPage(i),canvas=document.createElement('canvas');
  try{
   const unit=page.getViewport({scale:1}),vp=page.getViewport({scale:opts.d/72});
   canvas.width=Math.max(1,Math.floor(vp.width));canvas.height=Math.max(1,Math.floor(vp.height));
   const ctx=canvas.getContext('2d',{alpha:false});if(!ctx)throw new Error('Canvas is unavailable');
   await page.render({canvasContext:ctx,viewport:vp,background:'rgb(255,255,255)'}).promise;
   if(opts.gray){
    const im=ctx.getImageData(0,0,canvas.width,canvas.height);
    for(let p=0;p<im.data.length;p+=4){const y=.299*im.data[p]+.587*im.data[p+1]+.114*im.data[p+2];im.data[p]=im.data[p+1]=im.data[p+2]=y}
    ctx.putImageData(im,0,0);
   }
   const img=canvas.toDataURL('image/jpeg',opts.q),w=unit.width,h=unit.height;
   if(!out)out=new jsPDF({unit:'pt',format:[w,h],compress:true});
   else out.addPage([w,h]);
   out.addImage(img,'JPEG',0,0,w,h,undefined,'FAST');
  }finally{canvas.width=0;canvas.height=0;page.cleanup?.()}
 }
 return out.output('blob');
}
async function compressOne(file,target,level,index,total){
 $('status').textContent=`${t('processing')} ${index}/${total}: ${file.name}`;
 const bytes=await file.arrayBuffer();let pdf;
 try{pdf=await pdfjsLib.getDocument({data:bytes}).promise}catch(e){throw new Error(t('invalid'))}
 try{
  const pageCount=pdf.numPages,profile=compressionProfile(level),dpiMin=10,qMin=1,maxIterations=10;
  let best=null,bestSize=Infinity,success=null,trial=0;
  async function attempt(dpi,quality,gray){
   const blob=await buildAt(pdf,{d:dpi,q:quality/100,gray});
   trial++;if(blob.size<bestSize){best=blob;bestSize=blob.size}
   if(blob.size<=target*1024)success=blob;
   return blob.size;
  }
  async function search(low,high,quality,gray,kind){
   let lo=low,hi=high,found=null,foundValue=null,iterations=0;
   while(lo<=hi&&iterations<maxIterations){
    iterations++;const mid=Math.floor((lo+hi)/2);
    const size=await attempt(kind==='dpi'?mid:dpiMin,kind==='quality'?mid:quality,gray);
    $('status').textContent=`${t('processing')} ${index}/${total}: ${file.name} • ${trial} ${lang==='ar'?'محاولات':'trials'}`;
    if(size<=target*1024){found=success;foundValue=mid;lo=mid+1}
    else hi=mid-1;
   }
   return {blob:found,value:foundValue};
  }
  // Stage 1: maximize resolution while retaining the profile's best JPEG quality.
  await search(dpiMin,profile.dpiMax,profile.qualityMax,false,'dpi');
  if(success)return {blob:success,success:true,pages:pageCount,original:file.size,name:file.name.replace(/\.pdf$/i,'')+'_compressed.pdf'};
  // Stage 2: reduce JPEG quality at the minimum resolution.
  await search(qMin,profile.qualityMax,null,false,'quality');
  if(success)return {blob:success,success:true,pages:pageCount,original:file.size,name:file.name.replace(/\.pdf$/i,'')+'_compressed.pdf'};
  // Stage 3: grayscale is the final fallback, as in the original Python tool.
  if(profile.grayscale){
   await search(qMin,profile.qualityMax,null,true,'quality');
   if(success)return {blob:success,success:true,pages:pageCount,original:file.size,name:file.name.replace(/\.pdf$/i,'')+'_compressed.pdf'};
  }
  if(!best)throw new Error(t('invalid'));
  return {blob:best,success:false,pages:pageCount,original:file.size,name:file.name.replace(/\.pdf$/i,'')+'_compressed.pdf'};
 }finally{await pdf.destroy()}
}
$('compressBtn').onclick=async()=>{if(!files.length){$('status').textContent=t('none');return}const target=Number($('target').value);if(!Number.isFinite(target)||target<=0){$('status').textContent=t('badTarget');return}$('compressBtn').disabled=true;$('results').innerHTML='';$('status').textContent=t('working');const level=$('quality').value;for(let i=0;i<files.length;i++){const f=files[i];try{const r=await compressOne(f,target,level,i+1,files.length);const url=URL.createObjectURL(r.blob);const saved=Math.max(0,(1-r.blob.size/f.size)*100);const row=document.createElement('div');row.className='result-item';const info=document.createElement('div');info.className='result-info';const title=document.createElement('b');title.textContent=r.name;const detail=document.createElement('small');detail.textContent=`${t('original')}: ${fmt(r.original)} → ${t('compressed')}: ${fmt(r.blob.size)} (${t('saved')}: ${saved.toFixed(1)}%) • ${r.pages} ${t('pages')} • ${r.success?t('success'):t('over')}`;info.append(title,detail);const a=document.createElement('a');a.className='download';a.href=url;a.download=r.name;a.textContent=t('download');row.append(info,a);$('results').append(row)}catch(err){const row=document.createElement('div');row.className='result-item';row.textContent=t('failed')+err.message;$('results').append(row)}}$('status').textContent=t('done');$('compressBtn').disabled=!files.length};

// Release generated download URLs when the page is closed or refreshed.
window.addEventListener('pagehide',()=>{document.querySelectorAll('#results a.download').forEach(link=>{if(link.href.startsWith('blob:'))URL.revokeObjectURL(link.href)})});
