(function(){
  const catalogue = window.IKRAM_CATALOGUE;
  const style = document.createElement('style');
  style.textContent = '.family-modal-view{background:radial-gradient(ellipse 62% 72% at 50% 43%,#1b3557 0%,#142c4b 48%,#0d203b 100%)!important;border-right:1px solid rgba(133,169,199,.34)!important}.family-modal-view model-viewer{background:transparent!important;--poster-color:transparent!important}.family-view-hint{background:rgba(10,29,52,.78)!important;border-color:rgba(185,211,232,.35)!important;color:#e4edf6!important}';
  document.head.appendChild(style);
  if(!catalogue)return;
  const grid=document.getElementById('familyGrid');
  function dataFor(card){return catalogue.families.find(function(f){return f.name===card.dataset.familyName;});}
  function extractedFor(family){
    const list=window.IKRAM_FAMILY_PROPERTIES&&window.IKRAM_FAMILY_PROPERTIES.families;
    if(!Array.isArray(list)||!family)return null;
    const normal=function(value){return String(value||'').replace(/\\.rfa$/i,'').trim().toLowerCase();};
    const key=normal(family.name);
    return list.find(function(item){return normal(item.sourceFile||item.file_name||item.name||item.family_name)===key||normal(item.name||item.family_name)===key;})||null;
  }
  function updateCards(){
    if(!grid)return;
    grid.querySelectorAll('.family-card').forEach(function(card){
      const family=dataFor(card);if(!family||!family.modelFile)return;
      const thumb=card.querySelector('.family-thumb');
      if(thumb&&!thumb.querySelector('model-viewer')){thumb.innerHTML='';thumb.classList.add('has-3d-preview');const viewer=document.createElement('model-viewer');viewer.src=family.modelFile;viewer.alt='3D preview of '+family.name;viewer.setAttribute('camera-controls','');viewer.setAttribute('auto-rotate','');viewer.setAttribute('rotation-per-second','18deg');viewer.setAttribute('interaction-prompt','none');viewer.setAttribute('shadow-intensity','0.7');viewer.setAttribute('exposure','1');thumb.appendChild(viewer);}
    });
  }
  if(grid){new MutationObserver(updateCards).observe(grid,{childList:true,subtree:true});updateCards();grid.addEventListener('click',function(event){const card=event.target.closest('.family-card');if(!card)return;const family=dataFor(card);if(!family)return;setTimeout(function(){
    const modal=document.getElementById('familyModal'),view=document.getElementById('familyModalView'),props=document.getElementById('familyProperties'),title=document.getElementById('familyModalTitle');if(!modal||!view||!props)return;
    title.textContent=family.name.replace(/\.rfa$/i,'');view.querySelector('model-viewer')?.remove();view.querySelector('.family-model-placeholder')?.remove();const viewer=document.createElement('model-viewer');viewer.src=family.modelFile;viewer.alt='3D preview of '+family.name;viewer.setAttribute('camera-controls','');viewer.setAttribute('auto-rotate','');viewer.setAttribute('rotation-per-second','18deg');viewer.setAttribute('shadow-intensity','1');viewer.setAttribute('environment-image','neutral');viewer.setAttribute('exposure','1');view.prepend(viewer);
    props.innerHTML='';
    function group(label,rows){if(!rows||!rows.length)return;const section=document.createElement('section');section.className='property-group';const heading=document.createElement('h3');heading.textContent=label;section.appendChild(heading);rows.forEach(function(row){const line=document.createElement('div');line.className='property-row';const key=document.createElement('span');key.textContent=row[0];const value=document.createElement('strong');value.textContent=row[1]||'Not set';line.append(key,value);section.appendChild(line);});props.appendChild(section);}
    const download=modal.querySelector('.family-download');if(download){const hasRfa=!!(family.downloadFile&&String(family.downloadFile).trim());download.disabled=!hasRfa;download.textContent=hasRfa?'Download RFA':'RFA file unavailable';download.style.cursor=hasRfa?'pointer':'not-allowed';download.style.opacity=hasRfa?'1':'.55';download.onclick=hasRfa?function(){location.href=family.downloadFile;}:null;}
    const extracted=extractedFor(family);
    if(extracted){
      props.innerHTML='';
      const familyName=extracted.name||extracted.family_name||family.name||'';
      const sourceFile=extracted.sourceFile||extracted.file_name||family.name||'';
      group('Identity Data',[['Family Name',familyName],['Website Category',family.category||''],['Original Revit Category',extracted.category||'Not extracted'],['File Format',family.format||'RFA'],['Source File',sourceFile]]);
      const materialById=new Map((extracted.materials||[]).map(function(material){return[String(material.id),material.name||'Material'];}));
      const familyRows=(extracted.familyParameters||extracted.family_parameters||[]).map(function(item){
        let value=item.displayValue!==undefined?item.displayValue:item.value;
        if(value&&typeof value==='object'&&value.element_id!==undefined)value=materialById.get(String(value.element_id))||('Assigned material (ID '+value.element_id+')');
        return[item.name||'Parameter',value===undefined||value===null||value===''?'Not set':String(value)];
      });
      group('Family Parameters',familyRows);
      (extracted.types||[]).forEach(function(type){
        const parameters=Array.isArray(type.parameters)?type.parameters:Object.entries(type.parameters||{}).map(function(entry){return{name:entry[0],value:entry[1]};});
        group('Family Type: '+(type.name&&type.name.trim()?type.name:(type.type_name&&type.type_name.trim()?type.type_name:'Default Type')),parameters.map(function(item){
          let value=item.displayValue!==undefined?item.displayValue:item.value;
          if(value&&typeof value==='object'&&value.element_id!==undefined)value='Element ID '+value.element_id;
          return[item.name||'Parameter',value===undefined||value===null||value===''?'Not set':String(value)];
        }));
      });
      const materials=extracted.materials||[];
      if(materials.length)group('Available Materials',materials.map(function(material){return[material.name||'Material','RGB '+(material.rgb||material.graphicsRgb||[]).join(', ')+' · Transparency '+(material.transparency??0)+'%'];}));
      const foot=modal.querySelector('.family-dialog-foot p');
      if(foot)foot.textContent='Extracted Revit family and type parameters are shown below. Material definitions and dimensional values are included where available.';
      return;
    }
    if(!family.propertiesFile){props.innerHTML='';group('Identity Data',[['Family Name',family.name||''],['Website Category',family.category||''],['Original Revit Category',family.originalRevitCategory||'Not extracted'],['File Format',family.format||'RFA'],['Source File',family.name||'']]);group('Revit Parameters',[['Extraction Status','Detailed Revit parameter data has not been extracted for this family yet.']]);const foot=modal.querySelector('.family-dialog-foot p');if(foot)foot.textContent='Catalogue information is shown. Detailed parameters will appear after extraction from the original RFA.';return;}fetch(family.propertiesFile).then(function(response){if(!response.ok)throw new Error('Extracted Revit Properties file could not be loaded.');return response.json();}).then(function(data){if(!modal.classList.contains('open'))return;props.innerHTML='';group('Identity Data',[['Family Name',data.familyName||''],['Website Category',family.category||''],['Original Revit Category',data.category||''],['File Format',family.format||''],['Source File',data.sourceFile||'']]);
      const materialById=new Map((data.materials||[]).map(function(m){return[String(m.id),m.name||'Material'];}));
      const rows=function(items){return(items||[]).map(function(item){let value=item.displayValue;if((value===undefined||value===null||value==='')&&item.storageType==='ElementId'&&item.value!==null&&item.value!==undefined)value=materialById.get(String(item.value))||'Assigned material (ID '+item.value+')';if(value===undefined||value===null||value==='')value=(item.empty||item.value===null||item.value===undefined||item.value==='')?'Not set':String(item.value);return[item.name||'Parameter',String(value)];});};
      group('Family Parameters',rows(data.familyParameters));
      (data.types||[]).forEach(function(type){group('Family Type: '+(type.name&&type.name.trim()?type.name:'Default Type'),rows(type.parameters));});
      if(!data.types?.length)group('Type Parameters',rows(data.typeParameters));
      const usedIds=new Set();(data.familyParameters||[]).concat(data.typeParameters||[]).concat(...(data.types||[]).map(function(t){return t.parameters||[];})).forEach(function(item){if(item.storageType==='ElementId'&&item.value!==null&&item.value!==undefined)usedIds.add(String(item.value));});
      group('Materials',(data.materials||[]).filter(function(m){return usedIds.has(String(m.id));}).map(function(material){return[material.name||'Material','RGB '+(material.graphicsRgb||[]).join(', ')+' · Transparency '+material.transparency+'%'+(material.useRenderAppearanceForShading?' · Render appearance enabled':'')];}));
      const foot=modal.querySelector('.family-dialog-foot p');if(foot)foot.textContent='Revit family parameters and assigned materials are shown below. Blank Revit values are labelled Not set.';}).catch(function(error){props.innerHTML='';group('Identity Data',[['Family Name',family.name||''],['Website Category',family.category||''],['File Format',family.format||'RFA']]);group('Revit Parameters',[['Extraction Status','Detailed parameter data could not be loaded: '+error.message]]);});
  },0);});}
})();
