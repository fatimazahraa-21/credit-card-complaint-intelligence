-- Raw import expects the column headers from the original CFPB export.
SELECT COUNT(*) AS total_rows, COUNT(DISTINCT [Complaint ID]) AS distinct_ids,
       MIN([Date received]) AS first_received, MAX([Date received]) AS last_received,
       SUM(CASE WHEN TRIM(COALESCE([Issue],''))='' THEN 1 ELSE 0 END) AS missing_issue,
       SUM(CASE WHEN TRIM(COALESCE([Company],''))='' THEN 1 ELSE 0 END) AS missing_company
FROM complaints_raw;
