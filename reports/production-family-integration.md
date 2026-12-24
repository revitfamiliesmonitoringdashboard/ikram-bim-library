# Production Revit family integration

- Exact Dashboard families integrated: 50
- Existing catalog cards enriched after identical SHA-256 match to RFA MASTER: 39
- New catalogue cards: 11
- All integrated cards show a REVIEW badge until per-family scale, orientation and material appearance checks pass.
- Category-unknown assets held for review: 156
- Profile families held without GLB: 4
- All staged GLB, Properties JSON and RFA download copies for the 50 integrated records were hash checked before copying.
- Final integrity check matched SHA-256 for all 150 production copies against `Pilot Staging/RFA Batch 20261224` (50 GLB, 50 Properties JSON, 50 RFA).
- The final batch report records 206 OBJ/MTL exports, 206 GLB conversions, 206 structural GLB validation passes, 210 Properties JSON files, and 4 files with no geometry.
- No existing file path was overwritten.
- Website candidates by Dashboard category: ROAD FURNITURE 39, DRAINAGE 6, SLOPE STABILIZER 2, GROUND IMPROVEMENT 1, RETAINING WALL 1, OTHER 1.
- Per-family Revit-to-GLB appearance, orientation, and scale approval is incomplete. All 50 integrated candidates remain visibly marked `REVIEW`.

The main catalogue contains only families with exact Dashboard category mapping and usable extracted Properties and structurally valid GLB. Unknown categories remain out of public browse categories and are listed in the CSV. Existing identical RFA entries were enriched instead of duplicated.
