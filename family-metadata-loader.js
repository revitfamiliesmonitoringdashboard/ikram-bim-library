(function(){
  fetch('./family-metadata-batch-20261230.json')
    .then(function(response){
      if(!response.ok)throw new Error('Metadata batch unavailable');
      return response.json();
    })
    .then(function(records){
      const existing=window.IKRAM_FAMILY_PROPERTIES&&Array.isArray(window.IKRAM_FAMILY_PROPERTIES.families)
        ?window.IKRAM_FAMILY_PROPERTIES.families:[];
      const normalize=function(value){
        return String(value||'').replace(/\\.rfa$/i,'').trim().toLowerCase();
      };
      const merged=existing.slice();
      (records||[]).filter(function(item){
        return item&&item.status==='SUCCESS';
      }).forEach(function(item){
        const sourcePath=item.source_path||'';
        const fileName=item.file_name||(sourcePath?sourcePath.split(/[\\\\/]/).pop():'');
        const familyName=item.family_name||fileName.replace(/\\.rfa$/i,'');
        const key=normalize(fileName||familyName);
        const transformed={
          name:familyName,
          sourceFile:fileName,
          category:item.category||'',
          familyParameters:item.family_parameters||[],
          types:(item.types||[]).map(function(type){
            return {
              name:type.type_name||'Default Type',
              parameters:Object.entries(type.parameters||{}).map(function(entry){
                return {name:entry[0],value:entry[1]};
              })
            };
          }),
          materials:item.materials||[]
        };
        const index=merged.findIndex(function(old){
          return normalize(old.sourceFile||old.file_name||old.name||old.family_name)===key
            ||normalize(old.name||old.family_name)===normalize(familyName);
        });
        if(index>=0)merged[index]=Object.assign({},merged[index],transformed);
        else merged.push(transformed);
      });
      window.IKRAM_FAMILY_PROPERTIES={families:merged};
      console.info('IKRAM Revit properties loaded:',merged.length,'families; merged metadata records:',(records||[]).length);
    })
    .catch(function(error){
      console.warn('IKRAM Revit metadata batch:',error);
    });
})();