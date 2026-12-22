WITH base AS (
 SELECT company,COUNT(*) AS observed_complaints,
 (SELECT COUNT(DISTINCT month) FROM complaints_clean) AS observation_months
 FROM complaints_clean WHERE company='CAPITAL ONE FINANCIAL CORPORATION'
 AND issue='Problem with a purchase shown on your statement' GROUP BY company
)
SELECT company,observed_complaints,observation_months,
 ROUND(12.0*observed_complaints/observation_months,0) AS annualized_complaints FROM base;
