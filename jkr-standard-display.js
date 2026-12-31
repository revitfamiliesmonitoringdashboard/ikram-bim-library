/* IKRAM BIM Library — JKR Standard display mapping
 * Display-only mapping. Does not modify source RFA or source metadata.
 * Human-readable labels only; no JKR suffix/code is shown.
 * Blank source values remain Not set. Only source-backed values are displayed.
 */
(function(){
 const common={
  "Component Name":["component name","family name","name"],
  "System":["system"],
  "Sub-system":["sub-system","sub system","subsystem"],
  "Material":["material","bahan"],
  "Discipline":["engineering discipline","discipline","bidang kejuruteraan"],
  "Component Type":["component type","type","jenis"],
  "Physical Size":["physical size","size","saiz fizikal"],
  "Installation Method":["installation method","kaedah pemasangan"],
  "Manufacturer":["manufacturer","pengilang"],
  "Supplier":["supplier","pembekal"],
  "Contractor":["contractor","kontraktor"],
  "Asset Status":["asset status","status"],
  "Asset Tag Number":["asset tag number","asset tag","no teg label"],
  "Serial Number":["serial number","no siri"],
  "Model":["model"],
  "Location Code":["location code","kod lokasi"],
  "Service Life":["service life","jangka hayat"],
  "Installation Date":["installation date","tarikh dipasang"],
  "DLP End Date":["dlp end date","tarikh tamat dlp"],
  "Warranty Expiry":["warranty expiry","warranty expiry date","tarikh waranti tamat"],
  "Acquisition Cost":["acquisition cost","cost","kos perolehan"]
 };
 const category={
  "DRAINAGE":Object.assign({},common,{
   "Length":["length","lenght","overall length"],
   "Width":["width","overall width"],
   "Depth":["depth","height"],
   "Inlet Connection":["inlet connection"],
   "Outlet Connection":["outlet connection"],
   "Flow Direction":["flow direction"],
   "Invert Level":["invert level"],
   "Hydraulic Capacity":["hydraulic capacity","flow capacity"]
  }),
  "ROAD FURNITURE":Object.assign({},common,{
   "Length":["length","overall length"],
   "Width":["width","overall width"],
   "Height":["height","overall height"],
   "Sign Face":["sign face"],
   "Sign Legend":["sign legend"],
   "Reflective Type":["reflective type","reflectivity","reflective sheeting"],
   "Mounting Details":["mounting details","mounting type","post type"]
  }),
  "RETAINING WALL":Object.assign({},common,{
   "Length":["length","overall length"],
   "Height":["height","wall height"],
   "Thickness":["thickness","wall thickness"],
   "Foundation Type":["foundation type"],
   "Drainage Provision":["drainage provision","weep hole"]
  }),
  "SLOPE STABILIZER":Object.assign({},common,{
   "Stabilization Type":["stabilization type","stabiliser type","stabilizer type"],
   "Length":["length"],
   "Width":["width"],
   "Spacing":["spacing","centre spacing","center spacing"],
   "Design Capacity":["design capacity","capacity"],
   "Anchorage Details":["anchorage details","anchor length","anchor diameter"]
  }),
  "SLOPE SURFACE PROTECTION":Object.assign({},common,{
   "Protection Type":["protection type"],
   "Length":["length"],
   "Width":["width"],
   "Thickness":["thickness"],
   "Material Grade":["material grade"],
   "Surface Coverage":["surface coverage","coverage area","area"]
  }),
  "FOUNDATION":Object.assign({},common,{
   "Foundation Type":["foundation type"],
   "Length":["length"],
   "Width":["width"],
   "Thickness":["thickness"],
   "Diameter":["diameter","pile diameter"],
   "Pile Length":["pile length"],
   "Concrete Grade":["concrete grade"],
   "Reinforcement Grade":["reinforcement grade"],
   "Rebar Cover":["rebar cover","reinforcement cover"]
  }),
  "GROUND IMPROVEMENT":Object.assign({},common,{
   "Improvement Type":["improvement type","treatment type"],
   "Diameter":["diameter","column diameter"],
   "Depth":["depth","treatment depth"],
   "Spacing":["spacing"],
   "Design Capacity":["design capacity"]
  }),
  "INSTRUMENTATION":Object.assign({},common,{
   "Instrument Type":["instrument type"],
   "Measurement Range":["measurement range","range"],
   "Accuracy":["accuracy"],
   "Installation Depth":["installation depth"],
   "Monitoring Frequency":["monitoring frequency"],
   "Calibration Date":["calibration date"]
  }),
  "OTHER":Object.assign({},common)
 };
 function norm(s){return String(s||"").trim().toLowerCase().replace(/[^a-z0-9]/g,"");}
 function map(categoryName,parameterName){
  const fields=category[String(categoryName||"").toUpperCase()]||common;
  const n=norm(parameterName);
  for(const [label,aliases] of Object.entries(fields)){
   if(aliases.some(a=>norm(a)===n))return label;
  }
  return null;
 }
 window.IKRAM_JKR_STANDARD={map:map,categories:Object.keys(category)};
})();