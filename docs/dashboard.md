# Power BI dashboard & model

The original report contains three pages: Complaint Overview, Issuer Comparison, Financial Business Case. Screenshots and a static PDF export are preserved.

| Model table visible in report metadata | Purpose |
|---|---|
| Complaints | Clean complaint-level fact data |
| Calendar | Reporting date/month and time-intelligence calculations |
| FinancialScenarios | Low, base and high financial measures from Excel |
| BreakEvenData | Required reduction and expected reduction |
| SensitivityData | Cost/reduction combinations and financial outcomes |

Report measures and business definitions:
- Total Complaints: count of included complaint rows.
- Timely Response Rate: Yes / all included rows.
- Purchase Complaints: rows categorized as Problem with a purchase shown on your statement.
- Purchase Complaint Share: purchase complaints / all complaints in current context.
- MoM Change and MoM Change %: current calendar-month total compared with previous month.
- Rolling 3M Average: prior/current month volume smoothed over up to three months in the exported view.
- Closed Complaints: count across the three specified closed categories.
- Monetary Relief Rate: monetary relief / closed complaints. Comparison benchmark pools nine peers and uses the established top-ten cohort.
- Relief Rate Gap: percentage-point difference in full-period rates.
- Financial metrics follow Excel Model, Break Even and Sensitivity sheets; report filters and scenario visuals communicate those results.

Original finance page displays the base-case ROI (0.36096875) using currency formatting. Correct percentage is 36.10%. The supplemental finance visual fixes presentation using verified workbook values. Native PBIX is not included in the proposed public repository because its embedded source metadata and refresh behavior have not been independently verified in Power BI Desktop. The owner has the original PBIX in the review-only handoff.

If preparing the native file for public release: use a copy in Power BI Desktop, review data source credentials and local paths, confirm only authorized public fields are embedded, correct ROI format to Percentage / two decimals, retest all filters and navigation, refresh from local source files as needed, and re-export PDF/screenshots. A static PDF is not an interactive hosted report.
