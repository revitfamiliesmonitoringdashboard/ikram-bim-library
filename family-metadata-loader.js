(function(){
  const normalize=function(value){
    return String(value||'').replace(/\.rfa$/i,'').trim().toLowerCase().replace(/[^a-z0-9]/g,'');
  };
  const catalogue=window.IKRAM_CATALOGUE;
  const existing=window.IKRAM_FAMILY_PROPERTIES&&Array.isArray(window.IKRAM_FAMILY_PROPERTIES.families)
    ?window.IKRAM_FAMILY_PROPERTIES.families.slice():[];
  const merged=existing.slice();
  function upsert(record){
    const key=normalize(record.sourceFile||record.name||record.familyName);
    if(!key)return;
    const index=merged.findIndex(function(old){
      return normalize(old.sourceFile||old.file_name||old.name||old.family_name)===key
        ||normalize(old.name||old.family_name)===normalize(record.name||record.familyName);
    });
    if(index>=0)merged[index]=Object.assign({},merged[index],record);
    else merged.push(record);
  }
  function fromProperties(data,family){
    return {
      name:data.familyName||data.name||String(family.name||'').replace(/\.rfa$/i,''),
      sourceFile:data.sourceFile||family.name||'',
      category:data.category||family.originalRevitCategory||'',
      familyParameters:data.familyParameters||[],
      types:(Array.isArray(data.types)&&data.types.length)?data.types:(Array.isArray(data.typeParameters)&&data.typeParameters.length?[{name:'Default Type',parameters:data.typeParameters.map(function(parameter){return {name:parameter.name||'Parameter',value:parameter.displayValue!==undefined&&parameter.displayValue!==null&&parameter.displayValue!==''?String(parameter.displayValue):(parameter.value===undefined||parameter.value===null?'':String(parameter.value)),dataType:parameter.dataType||'',storageType:parameter.storageType||'',isInstance:parameter.isInstance===true,readStatus:parameter.empty?'EMPTY_OR_NOT_SET':'OK'};})}]:[]),
      typeParameters:data.typeParameters||[],
      materials:data.materials||[]
    };
  }
  async function load(){
    const propertyFamilies=(catalogue&&Array.isArray(catalogue.families)?catalogue.families:[])
      .filter(function(family){return family&&family.propertiesFile;});
    const results=await Promise.allSettled(propertyFamilies.map(async function(family){
      const response=await fetch(family.propertiesFile,{cache:'no-store'});
      if(!response.ok)throw new Error('HTTP '+response.status+' '+family.propertiesFile);
      return {family:family,data:await response.json()};
    }));
    let loaded=0;
    results.forEach(function(result){
      if(result.status==='fulfilled'){
        upsert(fromProperties(result.value.data,result.value.family));
        loaded++;
      }else{
        console.warn('IKRAM property file could not load:',result.reason);
      }
    });
    try{
      const response=await fetch('/ikram-bim-library/family-metadata-batch-20261230.json',{cache:'no-store'});
      if(response.ok){
        const records=await response.json();
        (records||[]).filter(function(item){return item&&item.status==='SUCCESS';}).forEach(function(item){
          const sourcePath=item.source_path||'';
          const fileName=item.file_name||(sourcePath?sourcePath.split(/[\\\\/]/).pop():'');
          const familyName=item.family_name||fileName.replace(/\.rfa$/i,'');
          upsert({
            name:familyName,sourceFile:fileName,category:item.category||'',
            familyParameters:item.family_parameters||[],
            types:(item.types||[]).map(function(type){
              return {name:type.type_name||'Default Type',parameters:Object.entries(type.parameters||{}).map(function(entry){const raw=entry[1]||{};const resolved=raw.resolved_element&&raw.resolved_element.name?raw.resolved_element.name:'';const value=raw.display_value!==undefined&&raw.display_value!==null&&raw.display_value!==''?raw.display_value:(resolved||raw.value);return {name:entry[0],value:value===undefined||value===null?'':String(value),storageType:raw.storage_type||'',valueScope:raw.value_scope||''};})};
            }),
            materials:item.materials||[]
          });
        });
      }
    }catch(error){console.warn('IKRAM metadata batch could not load:',error);}
    window.IKRAM_FAMILY_PROPERTIES={families:merged};
    console.info('IKRAM properties ready:',{total:merged.length,propertyFilesLoaded:loaded,propertyFilesFound:propertyFamilies.length});
  }
  window.IKRAM_FAMILY_PROPERTIES_READY=load().catch(function(error){console.error('IKRAM properties loader failed:',error);window.IKRAM_FAMILY_PROPERTIES={families:merged};});
})();