# IKRAM BIM Library — JKR Standard Display Matrix
Version: 1.0
Date: 2026-12-31
Decision: JKR Standard display only; no JKR parameter suffixes/codes shown.

## Rules
1. Display only parameters mapped to the applicable JKR discipline/scope and the family function.
2. Preserve the original RFA and source metadata. This matrix controls website visibility only.
3. Do not invent or auto-fill values. Missing/blank values remain "Not set".
4. Do not treat every parameter as required at every project stage. Apply the JKR Level of Information (LOI) appropriate to the project.
5. Type-level values belong to Type; unique asset/installation values belong to Instance.
6. Do not display Revit internal parameters such as Type Image.
7. A parameter marked conditional is shown only when it applies to the actual component.
8. The display labels below are human-readable labels. JKR suffixes/codes are intentionally omitted from the website UI; this does not change the underlying shared-parameter definition.

## Common JKR civil asset information
These are selected from the JKR civil property sets and are not all mandatory at every LOI:
- Component name (Nama Komponen)
- System (Sistem)
- Sub-system (Sub Sistem)
- Material (Bahan)
- Engineering discipline (Bidang Kejuruteraan)
- Component type (Jenis)
- Physical size (Saiz Fizikal)
- Installation method (Kaedah Pemasangan)
- Manufacturer (Pengilang)
- Supplier (Pembekal)
- Contractor (Kontraktor)
- Asset status (Status)
- Asset tag number (No Teg Label)
- Serial number (No Siri)
- Acquisition cost (Kos Perolehan)
- Installation date (Tarikh Dipasang)
- DLP end date (Tarikh Tamat DLP)
- Warranty expiry (Tarikh Waranti Tamat)
- Service life (Jangka Hayat)
- Model
- Location code (Kod Lokasi)
- Premises name (Nama Premis)
- Premises asset number (No DPA)
- GPS X / GPS Y (only when asset-location LOI requires it)
- Relevant document references (only when required)

## Category mapping

### Drainage
JKR scope: Civil — Drainage (Drain / Sump / OSD).
Display:
- Component name
- System
- Sub-system
- Material
- Engineering discipline
- Component type
- Physical size
- Installation method
- Manufacturer
- Supplier
- Contractor
- Asset status
- Asset tag number
- Serial number
- Model
- Location code
- Service life
- Installation date
- DLP end date
- Warranty expiry
- Acquisition cost
- Premises / asset location fields at applicable LOI
Conditional: inlet/outlet connection, flow direction, hydraulic capacity, invert level only if present in source family or specified by the project. These are not to be fabricated.

### Road Furniture
JKR scope mapping: Civil — Internal Road (Signage) for sign families; Internal Road for road/kerb/marking components.
Display:
- Component name
- System
- Sub-system
- Material
- Engineering discipline
- Component type
- Physical size
- Installation method
- Manufacturer
- Supplier
- Contractor
- Asset status
- Asset tag number
- Serial number
- Model
- Location code
- Service life
- Installation date
- DLP end date
- Warranty expiry
- Acquisition cost
- Premises / asset location fields at applicable LOI
Conditional: sign face, sign legend, post configuration, reflectivity/class, mounting details only when the family actually represents signage and those fields exist in source/project requirements.

### Retaining Wall
JKR scope: Civil — Earthworks (Retaining Wall).
Display:
- Component name
- System
- Sub-system
- Material
- Engineering discipline
- Component type
- Physical size
- Installation method
- Manufacturer
- Supplier
- Contractor
- Asset status
- Asset tag number
- Serial number
- Model
- Location code
- Service life
- Installation date
- DLP end date
- Warranty expiry
- Acquisition cost
- Premises / asset location fields at applicable LOI
Conditional: wall height, thickness, reinforcement, drainage provisions, design capacity and foundation data only when represented in the source family and applicable to the wall type.

### Slope Stabilizer
JKR scope mapping: Civil — Earthworks (Slope).
Display:
- Component name
- System
- Sub-system
- Material
- Engineering discipline
- Component type
- Physical size
- Installation method
- Manufacturer
- Supplier
- Contractor
- Asset status
- Asset tag number
- Serial number
- Model
- Location code
- Service life
- Installation date
- DLP end date
- Warranty expiry
- Acquisition cost
- Premises / asset location fields at applicable LOI
Conditional: treatment/protection type, length, spacing, capacity, anchorage or reinforcement details only where applicable to the actual stabilization family.

### Slope Surface Protection
JKR scope mapping: Civil — Earthworks (Slope).
Use the same JKR slope asset/component property set as Slope Stabilizer.
Conditional: protection type, material grade, coverage area, thickness and installation details only where applicable and available in the source.

### Foundation
JKR mapping: Structural — Structural Pile, Structural Pile Cap, Structural Pad Footing. Select the exact object scope per family.
Display common identity/asset information where applicable, plus:
- Structural material
- Component type
- Physical size
Conditional: pile diameter/length/capacity; pile-cap length/width/thickness; footing length/width/thickness; concrete grade; reinforcement details only when present in source and relevant to the family. Do not apply one foundation parameter list to every foundation family.

### Ground Improvement
No direct dedicated Ground Improvement scope was identified in the JKR civil scope list reviewed. Do not label a custom parameter set as an exact JKR mandatory set.
Display applicable common civil asset/component information only.
Conditional technical data (treatment type, column diameter/depth/spacing, material, design capacity) may be displayed only if already present in source and should be identified as project/technical information, not asserted as a JKR-mandated field.

### Instrumentation
No dedicated geotechnical instrumentation scope was identified in the JKR civil scope list reviewed. Use the applicable JKR generic/asset information only where the project template requires it.
Display applicable common asset information.
Conditional: instrument type, manufacturer, model, serial number, measurement range, accuracy, calibration and installation depth only if present in source/project requirements. Do not represent these as a specific JKR-mandated schedule without a matching project specification.

### Other
Map each family individually to the closest applicable JKR discipline/category. Do not apply a blanket parameter set to all items.
If no defensible JKR category mapping exists, display only the generic identity and asset fields applicable to the project; flag the family for manual classification.

## Status and audit labels
- JKR Standard: exact JKR property-set field/scope identified.
- Conditional: only relevant to a specific component subtype or project requirement.
- Not applicable: not relevant to the family; hide from JKR Standard view.
- Not set: parameter is applicable/present but source value is blank.
- Unverified mapping: source family has not yet been classified to an exact JKR object scope.

## Source references
- JKR, BIM: Spesifikasi Parameter JKR, First Edition (2022): Civil scopes — Earthworks (Slope), Earthworks (Retaining Wall), Internal Road, Signage, Drainage; Structural scopes — Structural Pile, Structural Pile Cap, Structural Pad Footing.
- JKR, Piawaian BIM JKR: Type vs Instance parameter distinction and template/asset maintenance information.
- This matrix is a website display mapping. It is not a claim that every field is mandatory for every LOI or every project.
