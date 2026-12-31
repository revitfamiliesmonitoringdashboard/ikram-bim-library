# IKRAM BIM Library — Properties Audit Report
Audit date: 2026-12-31
Branch: main

## Scope and result
- Batch metadata records reviewed: 160
- Extraction status SUCCESS: 160
- Extraction failures: 0
- Family Types recorded: 394
- Family parameter definitions recorded: 4,024
- Type parameter entries recorded: 9,383
- Families with zero recorded family + type parameter entries: 0

## Separate property JSON set
- Individual property JSON files present in `properties/new-families/`: 50
- These files include separate arrays for `familyParameters`, `typeParameters`, `types`, `dimensions`, and `materials`.
- The website loader has been updated to preserve these arrays when batch metadata is merged.
- The website renderer now displays additional type parameters and dimension parameters, as well as family parameters, type properties, and materials.
- `Type Image` is excluded from the displayed property list, as requested.

## Families confirmed to have no parameters
None in the 160-record batch metadata audit. This is based on recorded metadata only.

## Important limitation
This report verifies the metadata files committed to the repository. It does not independently reopen every source RFA in Revit. Therefore it cannot certify that every possible parameter in every RFA was extracted. Empty values are retained as empty / Not set and must not be interpreted as missing extraction unless the source RFA is checked.

## Audit interpretation
- A Family Type count of zero is not automatically a defect.
- A parameter with an empty value is still a parameter and must remain listed as Not set.
- Materials and dimension metadata are kept distinct from ordinary parameter values.
