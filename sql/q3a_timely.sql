SELECT company,COUNT(*) AS complaints,ROUND(100.0*AVG(timely_response='Yes'),2) AS pct_timely
FROM complaints_clean WHERE company IN (SELECT company FROM top_issuers)
GROUP BY company ORDER BY complaints DESC,company;
