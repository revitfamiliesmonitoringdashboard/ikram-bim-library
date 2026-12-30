(function(){
  fetch('./family-metadata-batch-20261230.json')
    .then(function(response){if(!response.ok)throw new Error('Metadata batch unavailable');return response.json();})
    .then(function(records){
      window.IKRAM_FAMILY_PROPERTIES={families:(records||[]).filter(function(item){return item&&item.status==='SUCCESS';}).map(function(item){
        return {name:item.family_name||item.file_name||'',sourceFile:item.file_name||'',category:item.category||'',familyParameters:item.family_parameters||[],types:(item.types||[]).map(function(type){
          return {name:type.type_name||'Default Type',parameters:Object.entries(type.parameters||{}).map(function(entry){return {name:entry[0],value:entry[1]};})};
        }),materials:item.materials||[]};
      })};
    })
    .catch(function(error){console.warn('IKRAM Revit metadata batch:',error);});
})();
