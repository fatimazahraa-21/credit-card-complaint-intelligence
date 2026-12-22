SELECT month,COUNT(*) AS total_complaints,
 SUM(issue='Problem with a purchase shown on your statement') AS purchase_complaints,
 AVG(issue='Problem with a purchase shown on your statement') AS issue_share
FROM complaints_clean GROUP BY month ORDER BY month;
