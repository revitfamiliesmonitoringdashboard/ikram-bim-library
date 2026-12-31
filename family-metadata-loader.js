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
    const propertyPaths=["/ikram-bim-library/properties/new-families/cascade-drain__4d559ffe13.properties.json","/ikram-bim-library/properties/new-families/crib-wall__5aaa3f54c0.properties.json","/ikram-bim-library/properties/new-families/gabion-matress__67a43201a0.properties.json","/ikram-bim-library/properties/new-families/grid-beam__7b98734e90.properties.json","/ikram-bim-library/properties/new-families/half-round-drain-195mm-x-420mm__b6fd065244.properties.json","/ikram-bim-library/properties/new-families/half-round-drain-280mm-x-580mm__05a0a37b4c.properties.json","/ikram-bim-library/properties/new-families/horizontal-drain__06311748d0.properties.json","/ikram-bim-library/properties/new-families/interceptor-drain__8a0ecc83d9.properties.json","/ikram-bim-library/properties/new-families/roadside-drain__94df6438fb.properties.json","/ikram-bim-library/properties/new-families/sg-10__b84c9beb31.properties.json","/ikram-bim-library/properties/new-families/sg-11__a4c4e71c59.properties.json","/ikram-bim-library/properties/new-families/sg-12__2fa66305cb.properties.json","/ikram-bim-library/properties/new-families/sg-13__6530c390f7.properties.json","/ikram-bim-library/properties/new-families/sg-14__96dbe2b215.properties.json","/ikram-bim-library/properties/new-families/sg-15__2047c87397.properties.json","/ikram-bim-library/properties/new-families/sg-16__b68b4089bd.properties.json","/ikram-bim-library/properties/new-families/sg-17__756e2ad4d9.properties.json","/ikram-bim-library/properties/new-families/sg-18__81dc718757.properties.json","/ikram-bim-library/properties/new-families/sg-19__d686a6b9cd.properties.json","/ikram-bim-library/properties/new-families/sg-1__5f467aeadc.properties.json","/ikram-bim-library/properties/new-families/sg-20__19156ca43e.properties.json","/ikram-bim-library/properties/new-families/sg-21__e6205c0b4d.properties.json","/ikram-bim-library/properties/new-families/sg-22__15a0f1b2a2.properties.json","/ikram-bim-library/properties/new-families/sg-23__c1fa743b2e.properties.json","/ikram-bim-library/properties/new-families/sg-24__bd6f8495d4.properties.json","/ikram-bim-library/properties/new-families/sg-25__490f83bae4.properties.json","/ikram-bim-library/properties/new-families/sg-26__f663162651.properties.json","/ikram-bim-library/properties/new-families/sg-27__30764b1212.properties.json","/ikram-bim-library/properties/new-families/sg-28__760ecc428e.properties.json","/ikram-bim-library/properties/new-families/sg-29__a88f5c0278.properties.json","/ikram-bim-library/properties/new-families/sg-2__bdd58832e2.properties.json","/ikram-bim-library/properties/new-families/sg-30__5f5b2007f2.properties.json","/ikram-bim-library/properties/new-families/sg-31__1484b22c94.properties.json","/ikram-bim-library/properties/new-families/sg-32__3aeb48efe6.properties.json","/ikram-bim-library/properties/new-families/sg-33__73e9195277.properties.json","/ikram-bim-library/properties/new-families/sg-34__55ab7709ff.properties.json","/ikram-bim-library/properties/new-families/sg-35__0708d473b7.properties.json","/ikram-bim-library/properties/new-families/sg-36__d31f9beeec.properties.json","/ikram-bim-library/properties/new-families/sg-37__02ba493a85.properties.json","/ikram-bim-library/properties/new-families/sg-38__61a0af00c1.properties.json","/ikram-bim-library/properties/new-families/sg-39__6bfd2ea341.properties.json","/ikram-bim-library/properties/new-families/sg-3__8a971c383a.properties.json","/ikram-bim-library/properties/new-families/sg-4__60f13f6538.properties.json","/ikram-bim-library/properties/new-families/sg-5__f55b04ed69.properties.json","/ikram-bim-library/properties/new-families/sg-6__449318b70d.properties.json","/ikram-bim-library/properties/new-families/sg-7__84e9696a0b.properties.json","/ikram-bim-library/properties/new-families/sg-8__50d36d4b51.properties.json","/ikram-bim-library/properties/new-families/sg-9__e2c5fca6c3.properties.json","/ikram-bim-library/properties/new-families/stone-column__e5a623bb9c.properties.json","/ikram-bim-library/properties/new-families/toe-drain__baa5087be0.properties.json"];
    const results=[];
    // Limit concurrent downloads to avoid freezing the browser on category pages.
    for(let start=0;start<propertyPaths.length;start+=4){
      const chunk=propertyPaths.slice(start,start+4);
      const chunkResults=await Promise.allSettled(chunk.map(async function(propertyPath){
        const response=await fetch(propertyPath,{cache:'no-store'});
        if(!response.ok)throw new Error('HTTP '+response.status+' '+propertyPath);
        const data=await response.json();
        return {family:{name:data.sourceFile||data.familyName||propertyPath.split('/').pop()},data:data};
      }));
      results.push.apply(results,chunkResults);
    }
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
    console.info('IKRAM properties ready:',{total:merged.length,propertyFilesLoaded:loaded,propertyFilesFound:propertyPaths.length});
  }
  window.IKRAM_FAMILY_PROPERTIES_READY=load().catch(function(error){console.error('IKRAM properties loader failed:',error);window.IKRAM_FAMILY_PROPERTIES={families:merged};});
})();