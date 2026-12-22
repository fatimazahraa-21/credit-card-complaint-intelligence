DROP TABLE IF EXISTS complaints_clean;
CREATE TABLE complaints_clean AS
WITH base AS (
 SELECT TRIM([Complaint ID]) AS complaint_id,
        date(substr([Date received],1,10)) AS date_received,
        TRIM([Sub-product]) AS sub_product, TRIM([Issue]) AS issue,
        TRIM([Company]) AS company, TRIM([Submitted via]) AS submitted_via,
        TRIM([Company response to consumer]) AS company_response,
        TRIM([Timely response?]) AS timely_response
 FROM complaints_raw
 WHERE [Product]='Credit card'
)
SELECT DISTINCT complaint_id,date_received,strftime('%Y-%m',date_received) AS month,
       sub_product,issue,company,submitted_via,company_response,timely_response
FROM base
WHERE date_received >= '2025-12-01' AND date_received < '2026-11-01'
  AND COALESCE(issue,'')<>'' AND COALESCE(company,'')<>''
  AND COALESCE(complaint_id,'')<>'';
CREATE INDEX idx_clean_month ON complaints_clean(month);
CREATE INDEX idx_clean_company ON complaints_clean(company);
CREATE INDEX idx_clean_issue ON complaints_clean(issue);
DROP VIEW IF EXISTS top_issuers;
CREATE VIEW top_issuers AS
SELECT company FROM complaints_clean GROUP BY company ORDER BY COUNT(*) DESC,company LIMIT 10;
DROP VIEW IF EXISTS closed_top_issuers;
CREATE VIEW closed_top_issuers AS
SELECT * FROM complaints_clean WHERE company IN (SELECT company FROM top_issuers)
AND company_response IN ('Closed with explanation','Closed with monetary relief','Closed with non-monetary relief');
