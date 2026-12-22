WITH top_issues AS (
 SELECT issue FROM complaints_clean GROUP BY issue ORDER BY COUNT(*) DESC,issue LIMIT 5
), mix AS (
 SELECT month,issue,COUNT(*) AS complaints FROM complaints_clean GROUP BY month,issue
), totals AS (
 SELECT month,COUNT(*) AS total FROM complaints_clean GROUP BY month
)
SELECT mix.month,issue,complaints,ROUND(100.0*complaints/total,2) AS pct_of_month
FROM mix JOIN totals USING(month) WHERE issue IN (SELECT issue FROM top_issues)
ORDER BY issue,month;
