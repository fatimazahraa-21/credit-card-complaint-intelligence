SELECT CASE WHEN company='CAPITAL ONE FINANCIAL CORPORATION' THEN 'Capital One' ELSE 'Other top 9' END AS grp,
 COUNT(*) AS total_closed,SUM(company_response='Closed with monetary relief') AS relief
FROM closed_top_issuers GROUP BY grp ORDER BY grp;
