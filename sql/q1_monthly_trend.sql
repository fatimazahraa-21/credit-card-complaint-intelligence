WITH monthly AS (SELECT month,COUNT(*) AS complaints FROM complaints_clean GROUP BY month)
SELECT month,complaints,complaints-LAG(complaints) OVER(ORDER BY month) AS mom_change,
 ROUND(AVG(complaints) OVER(ORDER BY month ROWS BETWEEN 2 PRECEDING AND CURRENT ROW),1) AS rolling_3m_avg
FROM monthly ORDER BY month;
