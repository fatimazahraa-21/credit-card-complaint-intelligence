SELECT company,company_response,COUNT(*) AS n FROM closed_top_issuers
GROUP BY company,company_response ORDER BY company,company_response;
