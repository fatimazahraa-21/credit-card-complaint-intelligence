WITH counts AS (
 SELECT company,issue,COUNT(*) AS complaints FROM complaints_clean
 WHERE company IN (SELECT company FROM top_issuers) GROUP BY company,issue
), ranks AS (
 SELECT *,RANK() OVER(PARTITION BY company ORDER BY complaints DESC) AS issue_rank FROM counts
)
SELECT * FROM ranks WHERE issue_rank<=3 ORDER BY company,issue_rank,issue;
