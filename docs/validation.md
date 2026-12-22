# Portfolio build validation

- Original archive inspected: raw complaint CSV, clean CSV, all aggregate exports, six-sheet Excel business model, three-page Power BI PDF, native PBIX, original project and executive notes.
- Raw rows: 97,317; clean rows: 91,722; unique IDs: 97,317 raw; 91,722 clean.
- Reconstructed clean output compared with original clean CSV: same nine columns and matching set of 91,722 records.
- Reconstructed SQLite query outputs matched every original CSV's header, row count, ordering and values (numeric roundoff tolerance 1e-8).
- Statistical results recalculated from original aggregates; reconstructed statistics workbook contains Excel formulas and cached calculated values.
- Finance outputs cross-checked against original Excel cached results; labels use correct percentage for ROI.
- Original PDFs and workbook are preserved; Power BI refresh and workbook recalculation in Microsoft desktop apps were not tested in this environment.
- Source snapshot is historical. New CFPB downloads may legitimately differ.
