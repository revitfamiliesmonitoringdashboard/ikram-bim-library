(function(){
  const catalogue = window.IKRAM_CATALOGUE;
  if (!catalogue) return;
  const families = 
[
  {
    "name": "Cascade Drain.rfa",
    "category": "DRAINAGE",
    "format": "RFA",
    "originalRevitCategory": "Furniture",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/cascade-drain__4d559ffe13.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/cascade-drain__4d559ffe13.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/Cascade%20Drain.rfa",
    "sourceSha256": "FE5A700B6F3F3EF20E30D3266FD5285D93480F80E55906F7ABB84349D9A319A9",
    "websiteRecord": "NEW_CATALOGUE_CARD"
  },
  {
    "name": "Crib Wall.rfa",
    "category": "RETAINING WALL",
    "format": "RFA",
    "originalRevitCategory": "Curtain Panels",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/crib-wall__5aaa3f54c0.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/crib-wall__5aaa3f54c0.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/Crib%20Wall.rfa",
    "sourceSha256": "80303E7C22F3018D174F8B98C66E78F2CF8D249E3BCA7B7BDDD4A3764E9511BF",
    "websiteRecord": "NEW_CATALOGUE_CARD"
  },
  {
    "name": "GABION MATRESS.rfa",
    "category": "OTHER",
    "format": "RFA",
    "originalRevitCategory": "Curtain Panels",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/gabion-matress__67a43201a0.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/gabion-matress__67a43201a0.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/GABION%20MATRESS.rfa",
    "sourceSha256": "B93728C120511842C141200928733BBE0B2ED08F6B9D2FF49B9ED4F04295D692",
    "websiteRecord": "NEW_CATALOGUE_CARD"
  },
  {
    "name": "Grid Beam.rfa",
    "category": "SLOPE STABILIZER",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/grid-beam__7b98734e90.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/grid-beam__7b98734e90.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/Grid%20Beam.rfa",
    "sourceSha256": "AC18AE1C4F804DAE7D3B416B498D225A43907A38BB41CFEAFD54325E90974BFE",
    "websiteRecord": "NEW_CATALOGUE_CARD"
  },
  {
    "name": "Half Round Drain 195mm x 420mm.rfa",
    "category": "DRAINAGE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/half-round-drain-195mm-x-420mm__b6fd065244.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/half-round-drain-195mm-x-420mm__b6fd065244.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/Half%20Round%20Drain%20195mm%20x%20420mm.rfa",
    "sourceSha256": "BD82CF6806346264F5F5B07DDB9CAC1EF41C765CC3F2E105D09B824125FEC9C6",
    "websiteRecord": "NEW_CATALOGUE_CARD"
  },
  {
    "name": "Half Round Drain 280mm x 580mm.rfa",
    "category": "DRAINAGE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/half-round-drain-280mm-x-580mm__05a0a37b4c.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/half-round-drain-280mm-x-580mm__05a0a37b4c.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/Half%20Round%20Drain%20280mm%20x%20580mm.rfa",
    "sourceSha256": "CADAB8260FCBDB05E6E24C48E9D529670F06138391622EA3769FA66B0610EC97",
    "websiteRecord": "NEW_CATALOGUE_CARD"
  },
  {
    "name": "Horizontal Drain.rfa",
    "category": "SLOPE STABILIZER",
    "format": "RFA",
    "originalRevitCategory": "Pipe Fittings",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/horizontal-drain__06311748d0.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/horizontal-drain__06311748d0.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/Horizontal%20Drain.rfa",
    "sourceSha256": "0BEF12FCDB26C9E45B17F47D113661AC21A6B798A9715463A6DDBDF4F43C7868",
    "websiteRecord": "NEW_CATALOGUE_CARD"
  },
  {
    "name": "Interceptor Drain.rfa",
    "category": "DRAINAGE",
    "format": "RFA",
    "originalRevitCategory": "Structural Connections",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/interceptor-drain__8a0ecc83d9.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/interceptor-drain__8a0ecc83d9.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/Interceptor%20Drain.rfa",
    "sourceSha256": "C45B7A9E510BCF4EDBB891A188BD993342A7B5A2C3381ADE6F9961B616A756D1",
    "websiteRecord": "NEW_CATALOGUE_CARD"
  },
  {
    "name": "Roadside Drain.rfa",
    "category": "DRAINAGE",
    "format": "RFA",
    "originalRevitCategory": "Structural Connections",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/roadside-drain__94df6438fb.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/roadside-drain__94df6438fb.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/Roadside%20Drain.rfa",
    "sourceSha256": "04A2B7AD256DED9B0F531226DE1AB64C014B307AC12080B4D25B09741A2A2584",
    "websiteRecord": "NEW_CATALOGUE_CARD"
  },
  {
    "name": "SG 1.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-1__5f467aeadc.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-1__5f467aeadc.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%201.rfa",
    "sourceSha256": "D14733C7D64BADFEBECE1B2D2340751EC2252E7BBB65296368F8D2F7ED35CF50",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 10.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-10__b84c9beb31.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-10__b84c9beb31.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%2010.rfa",
    "sourceSha256": "17E79BD8431332ED1C52694ADE0940773F9F34A623AE6F770EADE432A40FBE1F",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 11.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-11__a4c4e71c59.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-11__a4c4e71c59.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%2011.rfa",
    "sourceSha256": "A162658D95F2B2C3C76A1529520C9A2F2ED3753BB853358A941C57D4B8AA8916",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 12.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-12__2fa66305cb.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-12__2fa66305cb.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%2012.rfa",
    "sourceSha256": "8E0A46E34FA66B624207122AB0F125A366D384E1674BABD8DFDB727A35152D56",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 13.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-13__6530c390f7.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-13__6530c390f7.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%2013.rfa",
    "sourceSha256": "BA22DAF5D84F6744938A5A78034DE38DAE22CACD2E1256F44484ED3938574C10",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 14.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-14__96dbe2b215.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-14__96dbe2b215.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%2014.rfa",
    "sourceSha256": "15306C225909ED43219DFD2D11E908E57E966C6B8114338EF6F53DFF25E5EE66",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 15.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-15__2047c87397.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-15__2047c87397.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%2015.rfa",
    "sourceSha256": "2C06B8B8BB0ACE147918214E89474A5C39B7F66D391741A24C8496A7E9195CBE",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 16.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-16__b68b4089bd.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-16__b68b4089bd.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%2016.rfa",
    "sourceSha256": "E4BF4CD808736D9B4DE801D6497E2E89B7525ADB05DFE61803CF87366FE70F1F",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 17.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-17__756e2ad4d9.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-17__756e2ad4d9.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%2017.rfa",
    "sourceSha256": "E0E07198DD902E9D0541F7EAD8E08CCE666F4CD213559644EBCF1A74A03C72C5",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 18.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-18__81dc718757.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-18__81dc718757.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%2018.rfa",
    "sourceSha256": "169EE63BAB226545C2F1D30CEBFFBBC999284F58A57B278D3F72132166C739CA",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 19.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-19__d686a6b9cd.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-19__d686a6b9cd.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%2019.rfa",
    "sourceSha256": "72FA9AB4CAA55F376F3E45394031247C19087D5EF009960C95DC5D8464CB33A4",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 2.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-2__bdd58832e2.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-2__bdd58832e2.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%202.rfa",
    "sourceSha256": "3A73CBA9F8BD946EFE10B3F3C39E4E788790635F86BF9C5A258B4FC9FBB55DDC",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 20.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-20__19156ca43e.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-20__19156ca43e.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%2020.rfa",
    "sourceSha256": "62BC91B5B21FD1F4AC02CE858B4509201EDF97B5CBAF605C5154040E78C9D5BF",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 21.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-21__e6205c0b4d.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-21__e6205c0b4d.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%2021.rfa",
    "sourceSha256": "83C4E60E671733EE3E58BC3B968C781A8D6CADE9FF71DE4FDC2F1290F8EB46E1",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 22.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-22__15a0f1b2a2.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-22__15a0f1b2a2.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%2022.rfa",
    "sourceSha256": "92EE46A5F8A02BCDE85DCE823CFB14DFD0F2DAB99F4C1E57E67891D60F095283",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 23.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-23__c1fa743b2e.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-23__c1fa743b2e.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%2023.rfa",
    "sourceSha256": "7D77EFF912B1793EA7BBE6767F7653E1EC085099137912B57B0458171280D143",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 24.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-24__bd6f8495d4.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-24__bd6f8495d4.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%2024.rfa",
    "sourceSha256": "A84EC2ADBF6E22DD85600864F89BE0000411F3BA1C44DE83C4EA607CE3A9C84B",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 25.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-25__490f83bae4.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-25__490f83bae4.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%2025.rfa",
    "sourceSha256": "20639CAB136F6229AFF630AA2AEDF4758659CCE2FDA8113EE09853424D3F3D79",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 26.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-26__f663162651.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-26__f663162651.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%2026.rfa",
    "sourceSha256": "3E8CFC8365244C6799D44E0D9F83C815B0EC628F66D5ECB6775FA3ECC51AA1FC",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 27.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-27__30764b1212.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-27__30764b1212.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%2027.rfa",
    "sourceSha256": "6FC9F173D213BAF161E234970AE6BBDDD1953AE89780DEC24F57971949784FDF",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 28.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-28__760ecc428e.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-28__760ecc428e.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%2028.rfa",
    "sourceSha256": "3036DAF54F114848904A6F3F64FB2BEE23A01BCCDE6EF064D8C2C5C0605C091C",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 29.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-29__a88f5c0278.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-29__a88f5c0278.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%2029.rfa",
    "sourceSha256": "1C1C7FBAA6E18543386BA311D908BD44E5B81D95143A65A917757C45DB2A067F",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 3.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-3__8a971c383a.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-3__8a971c383a.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%203.rfa",
    "sourceSha256": "4F276920C07EB7AA8F6EF097931EFC890B06998911FE7D990C83B169B2DDE576",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 30.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-30__5f5b2007f2.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-30__5f5b2007f2.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%2030.rfa",
    "sourceSha256": "F02DE8D203B2DC0D5EE2BF78CF83D2C6126262CA921434DCDA72F12EBEE42ED3",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 31.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-31__1484b22c94.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-31__1484b22c94.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%2031.rfa",
    "sourceSha256": "A1E909EFB51A74145A19E88BCD744CD8C2FAF42349802BD884EB04BD19873352",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 32.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-32__3aeb48efe6.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-32__3aeb48efe6.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%2032.rfa",
    "sourceSha256": "D34E752E9219F284DD62C515438B1EBD277F3A0A3AEE4370E2C7572841BCAE0D",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 33.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-33__73e9195277.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-33__73e9195277.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%2033.rfa",
    "sourceSha256": "3D41D40A4515B9A6207166A6FC1CC5FD8CE196F6D24C5F8AF11FB383CA878693",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 34.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-34__55ab7709ff.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-34__55ab7709ff.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%2034.rfa",
    "sourceSha256": "099965285D202E9822FF261DB48A297AE9ABE054CC2DBB88AC97C345E628E667",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 35.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-35__0708d473b7.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-35__0708d473b7.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%2035.rfa",
    "sourceSha256": "A2E77F1A2B14D32D4B31CECDF821211069430C65399C182380C16BA1E131831A",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 36.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-36__d31f9beeec.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-36__d31f9beeec.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%2036.rfa",
    "sourceSha256": "FDB20174EE9330843ABCACB8A2F99759E9A73CA7351575DC6E9E40616BD538F0",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 37.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-37__02ba493a85.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-37__02ba493a85.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%2037.rfa",
    "sourceSha256": "BAC76CA37483A7D57974CD23B7BC065822E12AD76D1BB14DB3C7D7BB092A7FE4",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 38.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-38__61a0af00c1.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-38__61a0af00c1.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%2038.rfa",
    "sourceSha256": "75F44D2C8B0B5547039D58290B3F0C0EA5541897C1C5F07464056D02CE06E3A5",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 39.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-39__6bfd2ea341.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-39__6bfd2ea341.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%2039.rfa",
    "sourceSha256": "42527C767B364E8B054DCDA80CC21D9EDD77F354FA0FED62C3FFDE507792C1AA",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 4.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-4__60f13f6538.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-4__60f13f6538.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%204.rfa",
    "sourceSha256": "12B7BD56CE82505407830E7B751DE7D65AC01884C2C4C57CD84872A3FDCF5D75",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 5.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-5__f55b04ed69.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-5__f55b04ed69.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%205.rfa",
    "sourceSha256": "CF5E11B08CF6C3499C5A2E7A86FD4179A1CA309F97EE9490C3F34CA96B6A4D99",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 6.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-6__449318b70d.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-6__449318b70d.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%206.rfa",
    "sourceSha256": "B82546261AAD6C74CC696F5153842CD4DB1A55EE3E41CAB9DA486C396C4D426A",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 7.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-7__84e9696a0b.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-7__84e9696a0b.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%207.rfa",
    "sourceSha256": "87742C288C9A7BE4BC1A6B77F4AC6B66590E71223DC3B35F4E8C72D7C32F3821",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 8.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-8__50d36d4b51.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-8__50d36d4b51.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%208.rfa",
    "sourceSha256": "C545EF12CA85C8AC566D263D5536893EA5783ED7C412D3A417B9A43DDB054515",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "SG 9.rfa",
    "category": "ROAD FURNITURE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/sg-9__e2c5fca6c3.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/sg-9__e2c5fca6c3.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/SG%209.rfa",
    "sourceSha256": "8FCC17A8A8119A88B1DC6E8880276C69EDA9352E6806B6160ED009A0E52F57DA",
    "websiteRecord": "ENRICH_EXISTING_EXACT_HASH_MASTER_FAMILY"
  },
  {
    "name": "Stone Column.rfa",
    "category": "GROUND IMPROVEMENT",
    "format": "RFA",
    "originalRevitCategory": "Structural Foundations",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/stone-column__e5a623bb9c.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/stone-column__e5a623bb9c.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/Stone%20Column.rfa",
    "sourceSha256": "AF85FABC8E0D87188546C4F5941205BB25AAFE17A44BB29470ECCFED806F8A25",
    "websiteRecord": "NEW_CATALOGUE_CARD"
  },
  {
    "name": "Toe Drain.rfa",
    "category": "DRAINAGE",
    "format": "RFA",
    "originalRevitCategory": "Generic Models",
    "modelFile": "/ikram-bim-library/models/ikram-new-families/toe-drain__baa5087be0.glb",
    "propertiesFile": "/ikram-bim-library/properties/new-families/toe-drain__baa5087be0.properties.json",
    "downloadFile": "/ikram-bim-library/downloads/rfa/Toe%20Drain.rfa",
    "sourceSha256": "0775F1385C17BA3BC52132F88B0A13EFE133EFEEA2C0055FB1A7A535201FBB2E",
    "websiteRecord": "NEW_CATALOGUE_CARD"
  }
]
  families.forEach(function(family){
    if (!catalogue.categories.includes(family.category)) catalogue.categories.push(family.category);
    const existing = catalogue.families.find(function(item){ return item.name.toLowerCase() === family.name.toLowerCase(); });
    if (existing) Object.assign(existing, family);
    else catalogue.families.push(family);
  });
})();
