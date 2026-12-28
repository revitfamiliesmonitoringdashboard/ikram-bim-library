(function(){
  const catalogue = window.IKRAM_CATALOGUE;
  const style = document.createElement('style');
  style.textContent = '.family-modal-view{background:radial-gradient(ellipse 62% 72% at 50% 43%,#1b3557 0%,#142c4b 48%,#0d203b 100%)!important;border-right:1px solid rgba(133,169,199,.34)!important}.family-modal-view model-viewer{background:transparent!important;--poster-color:transparent!important}.family-view-hint{background:rgba(10,29,52,.78)!important;border-color:rgba(185,211,232,.35)!important;color:#e4edf6!important}.family-review-badge{display:inline-flex;align-items:center;border:1px solid #c98216;background:#fff4d8;color:#77500a;border-radius:999px;padding:2px 8px;font-size:10px;font-weight:800;letter-spacing:.04em}.family-review-notice{border:1px solid #e6c786;background:#fff8e7;color:#6d4b0b;border-radius:10px;padding:10px 12px;margin:0 0 12px;font-size:12px;line-height:1.5}';
  document.head.appendChild(style);
  if(!catalogue)return;
  const grid=document.getElementById('familyGrid');
  function dataFor(card){return catalogue.families.find(function(f){return f.name===card.dataset.familyName;});}
  function updateCards(){
    if(!grid)return;
    grid.querySelectorAll('.family-card').forEach(function(card){
      const family=dataFor(card);if(!family||!family.modelFile)return;
      const thumb=card.querySelector('.family-thumb');
      if(thumb&&!thumb.querySelector('model-viewer')){thumb.innerHTML='';thumb.classList.add('has-3d-preview');const viewer=document.createElement('model-viewer');viewer.src=family.modelFile;viewer.alt='3D preview of '+family.name;viewer.setAttribute('camera-controls','');viewer.setAttribute('auto-rotate','');viewer.setAttribute('rotation-per-second','18deg');viewer.setAttribute('interaction-prompt','none');viewer.setAttribute('shadow-intensity','0.7');viewer.setAttribute('exposure','1');thumb.appendChild(viewer);}
      const meta=card.querySelector('.family-meta');if(meta&&!meta.querySelector('.family-review-badge')){const badge=document.createElement('span');badge.className='family-review-badge';badge.textContent=family.reviewStatus||'REVIEW';meta.appendChild(badge);}
    });
  }
  if(grid){new MutationObserver(updateCards).observe(grid,{childList:true,subtree:true});updateCards();grid.addEventListener('click',function(event){const card=event.target.closest('.family-card');if(!card)return;const family=dataFor(card);if(!family||!family.propertiesFile)return;setTimeout(function(){
    const modal=document.getElementById('familyModal'),view=document.getElementById('familyModalView'),props=document.getElementById('familyProperties'),title=document.getElementById('familyModalTitle');if(!modal||!view||!props)return;
    title.textContent=family.name.replace(/\.rfa$/i,'');view.querySelector('model-viewer')?.remove();view.querySelector('.family-model-placeholder')?.remove();const viewer=document.createElement('model-viewer');viewer.src=family.modelFile;viewer.alt='3D preview of '+family.name;viewer.setAttribute('camera-controls','');viewer.setAttribute('auto-rotate','');viewer.setAttribute('rotation-per-second','18deg');viewer.setAttribute('shadow-intensity','1');viewer.setAttribute('environment-image','neutral');viewer.setAttribute('exposure','1');view.prepend(viewer);
    props.innerHTML='';const notice=document.createElement('div');notice.className='family-review-notice';notice.textContent='REVIEW REQUIRED: scale, orientation and Revit-to-GLB appearance have not yet been approved for this family.';props.appendChild(notice);
    function group(label,rows){if(!rows||!rows.length)return;const section=document.createElement('section');section.className='property-group';const heading=document.createElement('h3');heading.textContent=label;section.appendChild(heading);rows.forEach(function(row){const line=document.createElement('div');line.className='property-row';const key=document.createElement('span');key.textContent=row[0];const value=document.createElement('strong');value.textContent=row[1]||'Not set';line.append(key,value);section.appendChild(line);});props.appendChild(section);}
    const download=modal.querySelector('.family-download');if(download){download.disabled=false;download.textContent='Download RFA';download.style.cursor='pointer';download.style.opacity='1';download.onclick=function(){location.href=family.downloadFile;};}
    fetch(family.propertiesFile).then(function(response){if(!response.ok)throw new Error('Extracted Revit Properties file could not be loaded.');return response.json();}).then(function(data){if(!modal.classList.contains('open'))return;props.innerHTML='';props.appendChild(notice);group('Identity Data',[['Family Name',data.familyName||''],['Website Category',family.category||''],['Original Revit Category',data.category||''],['File Format',family.format||''],['Source File',data.sourceFile||'']]);
      const materialById=new Map((data.materials||[]).map(function(m){return[String(m.id),m.name||'Material'];}));
      const rows=function(items){return(items||[]).map(function(item){let value=item.displayValue;if((value===undefined||value===null||value==='')&&item.storageType==='ElementId'&&item.value!==null&&item.value!==undefined)value=materialById.get(String(item.value))||'Assigned material (ID '+item.value+')';if(value===undefined||value===null||value==='')value=(item.empty||item.value===null||item.value===undefined||item.value==='')?'Not set':String(item.value);return[item.name||'Parameter',String(value)];});};
      group('Family Parameters',rows(data.familyParameters));
      (data.types||[]).forEach(function(type){group('Family Type: '+(type.name&&type.name.trim()?type.name:'Default Type'),rows(type.parameters));});
      if(!data.types?.length)group('Type Parameters',rows(data.typeParameters));
      const usedIds=new Set();(data.familyParameters||[]).concat(data.typeParameters||[]).concat(...(data.types||[]).map(function(t){return t.parameters||[];})).forEach(function(item){if(item.storageType==='ElementId'&&item.value!==null&&item.value!==undefined)usedIds.add(String(item.value));});
      group('Materials',(data.materials||[]).filter(function(m){return usedIds.has(String(m.id));}).map(function(material){return[material.name||'Material','RGB '+(material.graphicsRgb||[]).join(', ')+' · Transparency '+material.transparency+'%'+(material.useRenderAppearanceForShading?' · Render appearance enabled':'')];}));
      const foot=modal.querySelector('.family-dialog-foot p');if(foot)foot.textContent='Revit family parameters and assigned materials are shown below. Blank Revit values are labelled Not set.';}).catch(function(error){props.appendChild(document.createTextNode(error.message));});
  },0);});}
})();
