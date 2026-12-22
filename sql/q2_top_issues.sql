SELECT issue,COUNT(*) AS complaints,ROUND(100.0*COUNT(*)/SUM(COUNT(*)) OVER(),2) AS pct_of_total
FROM complaints_clean GROUP BY issue ORDER BY complaints DESC,issue LIMIT 10;
