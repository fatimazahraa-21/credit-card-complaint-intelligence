SELECT company,COUNT(*) AS closed_complaints,
 ROUND(100.0*AVG(company_response='Closed with monetary relief'),2) AS pct_monetary_relief,
 ROUND(100.0*AVG(company_response='Closed with non-monetary relief'),2) AS pct_nonmonetary_relief,
 ROUND(100.0*AVG(company_response='Closed with explanation'),2) AS pct_explanation_only
FROM closed_top_issuers GROUP BY company ORDER BY closed_complaints DESC,company;
