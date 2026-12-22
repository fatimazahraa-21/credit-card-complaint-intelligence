# Methodology and reproducibility

## Source and scope
Source: [CFPB Consumer Complaint Database](https://www.consumerfinance.gov/data-research/consumer-complaints/), Credit card product. Original export contains 97,317 rows, timestamps Nov 23, 2025–Nov 23, 2026. Analysis uses complete calendar months only: Dec 1, 2025 inclusive through Nov 1, 2026 exclusive. 1,540 November 2025 and 4,055 November 2026 rows are excluded, leaving 91,722 rows. No duplicate complaint IDs, no missing issue/company/response/timely fields were found. The historical CSV had 16 columns including an unnamed trailing field; the analysis retains nine.

## Clean data dictionary

| Field | Definition |
|---|---|
| complaint_id | Original public complaint identifier, text; not distributed in this package |
| date_received | Date derived from the first 10 characters of source timestamp |
| month | YYYY-MM from date_received |
| sub_product | General-purpose credit card or charge card; store credit card |
| issue | Source complaint category, whitespace trimmed |
| company | Issuer name as reported, whitespace trimmed |
| submitted_via | Channel of submission to CFPB, not issuer support |
| company_response | Company response to consumer classification |
| timely_response | Yes/No timely response indicator |

## Analytical design

- Industry metrics cover all included complaints (542 company labels). Timely response numerator: 90,527 Yes; denominator: 91,722.
- Top issuers selected by observed complaint count over the whole period (66425 combined). This cohort is for benchmarking, not a claim about market size.
- Monetary relief and outcome distribution: only closed with explanation, monetary relief, or non-monetary relief; exclude in-progress and untimely-response categories. The closed top-ten sample comprises 64,524 cases. Capital One: 1,808 of 13,528. Other nine pooled: 10,740 of 50,996. The peer metric is a weighted pooled proportion rather than an average of issuer rates.
- Issue share: count in issue divided by total analyzed complaint count; monthly issue share uses the month-specific total. The top-three concentration is 52,150 / 91,722 = 56.8566%, rounded to 56.86%; adding rounded original percentages yields 56.86% as well. The original memo's 56.85% is a minor rounding difference.
- Monthly rolling average uses up to three available months, including the current month. Month-to-month change is null for the first month.
- Annualization: Capital One 4,436 purchase-related complaints / 11 × 12 = 4,839.27, rounded to 4,839 in original business case.

## Statistical tests

The reconstructed statistics workbook derives tests from the original q1, q7, q8 and q9 exports. Values were independently recomputed; the workbook is a companion, not the historical missing file.

1. Ordinary least squares regression of total volume against month index 1–11. Slope 73.4364, R² 0.1060, p 0.32856. No statistically significant linear trend at 5%.
2. OLS regression of purchase complaint share against month index. Slope +0.003547 in share units, or +0.3547 pp/month, R² 0.5920, p 0.00563. Exploratory evidence; 11 observations are limited and residual autocorrelation is not modeled.
3. Two-sided pooled two-proportion z-test: p1=1808/13528; p2=10740/50996. Difference −0.076956; z −20.1048; p ≈ 6.70×10^-90. Assumes independent cases under the test model; compositional differences and selection can explain part of the gap.
4. Pearson chi-square independence test on 10 issuers × 3 closed outcomes. χ² 4617.54, 18 df, minimum expected count 231.20, p < 0.001 (numerical underflow for direct tail computation); Cramér's V ≈ 0.189 (supplementary effect size). Significant association does not establish differences in overall customer service or causation.

## Queries and inputs

| Query | Output |
|---|---|
| q1 | Monthly volume, lag, rolling average |
| q2 | Top 10 issue counts and shares |
| q3a | Timely response among top ten issuers |
| q3b | Closed outcome rates among top ten |
| q4 | Top three issues by issuer |
| q5 | Monthly mix of five most frequent issues |
| q6 | Purchase issue channels by sub-product |
| q7 | Closed monetary-relief numerator and denominator for z-test |
| q8 | Issuer × closed outcome frequency for chi-square |
| q9 | Monthly purchase issue share |
| q10 | Annualized baseline for the financial model |

## Reproduction

Run the local helper shown in the README with a downloaded CFPB CSV or import into DB Browser for SQLite manually. All queries are deterministic on the original snapshot. The loader uses only required raw fields and excludes unrelated public fields such as ZIP codes and responses. The helper is a packaging aid, not the original analysis method.

The original database artifact was empty. It was not copied here; the SQL now rebuilds it and exports results. Build outputs are local and ignored by Git. Aggregate snapshot CSVs are original and unchanged. The original complaint-level clean export matched the reconstructed clean table row-for-row as a set (91,722 unique rows), and all eleven query result files matched. The CFPB continuously updates publication statuses and reports; future filtered snapshots may differ.

## Data ethics and source notes

Public reported complaint counts are not rates per account, transaction or customer. Case mix, different product populations, publication lags, and closing status can affect results. No causal claims are made. Data has no detailed complaint narrative in this extract. Costs and experiment rates are illustrative. Use internal operational data and qualitative discovery to validate the recommendation.
