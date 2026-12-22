SELECT sub_product,submitted_via,COUNT(*) AS complaints,
 ROUND(100.0*COUNT(*)/SUM(COUNT(*)) OVER(),2) AS pct_of_issue
FROM complaints_clean WHERE issue='Problem with a purchase shown on your statement'
GROUP BY sub_product,submitted_via ORDER BY complaints DESC;
