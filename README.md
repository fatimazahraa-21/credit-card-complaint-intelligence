# Credit Card Complaint Intelligence

**Fatima Zahra** | Business & Economics, Drexel University

An end-to-end analytics project using public credit card complaint data to identify customer pain points, compare issuer complaint outcomes, and assess the feasibility of a proposed product improvement.

**Tools:** SQLite (SQL), Excel, Power Query, Power BI and DAX

**Reporting period:** December 2025 – October 2026 | **Source:** [CFPB Consumer Complaint Database](https://www.consumerfinance.gov/data-research/consumer-complaints/)

| Raw records | Analyzed records | Largest issue share | Base-case modeled ROI |
|---:|---:|---:|---:|
| 97,317 | 91,722 | 33.67% | 36.10% |

## 1. Power BI report

### Complaint overview

[![Complaint overview](dashboard/01-complaint-overview.png)](dashboard/power-bi-report-original.pdf)

The first dashboard tracks monthly volume, the three-month rolling average, leading complaint issues, and submission channels. It includes filters for reporting month, card sub-product and submission channel.

### Issuer comparison

[![Issuer comparison](dashboard/02-issuer-comparison.png)](dashboard/power-bi-report-original.pdf)

The second page compares timely responses and monetary relief among the ten issuers with the most complaints, using outcome rates rather than raw complaint counts.

### Financial business case

![Scenario analysis based on the Excel financial model](assets/financial-case.png)

The third page evaluates the proposed improvement through low, base and high scenarios. The chart above summarizes the original Excel model with the correct ROI percentage.

**[Download the original three-page Power BI report (PDF)](dashboard/power-bi-report-original.pdf)** · [Metric definitions](docs/dashboard.md)

The PDF is a static export. The original report's financial page has a currency-formatting error on the ROI card; the correct value is **36.10%**.

## 2. Findings

- Purchase-related statement problems were the largest issue: 30,879 complaints, or 33.67% of analyzed records.
- The three most common issues accounted for 56.86% of complaints.
- Purchase-related complaint share rose from 31.20% in December 2025 to 35.45% in October 2026.
- 91.48% of purchase-related complaints were submitted online to the CFPB.
- Capital One's closed-case monetary relief rate was 13.36%, compared with 21.06% across nine other major issuers (pooled), a difference of 7.70 percentage points.

These findings suggest that transaction clarification and dispute status tracking are worth investigating. They do not establish which issuer provides better overall customer service.

### Statistical analysis

| Test | Result |
|---|---|
| Linear regression: monthly complaint volume | +73.44 complaints per month; p = 0.3286 |
| Linear regression: purchase issue share | +0.355 percentage points per month; p = 0.0056 |
| Two-proportion z-test: monetary relief | z = −20.10; p < 0.001 |
| Chi-square test: issuer and closed outcome | χ² = 4,617.54; df = 18; p < 0.001 |

Overall complaint volume did not have a statistically significant linear trend. The purchase-issue share result is exploratory and based on 11 observations. The issuer tests use closed cases and do not establish causality.

[Statistics workbook (reconstructed)](excel/statistics_reconstructed.xlsx) · [Methodology and denominators](docs/methodology.md)

## 3. Financial analysis and experiment

I modeled the potential impact of improving the digital purchase and dispute experience. The model annualizes 4,436 Capital One purchase-related complaints across 11 complete months to 4,839, using an illustrative $75 handling cost, $50,000 implementation cost and $10,000 annual running cost.

| Scenario | Complaint reduction | Annual net benefit | 3-year net benefit | 3-year ROI |
|---|---:|---:|---:|---:|
| Low | 5% | $8,146.25 | −$25,561.25 | −31.95% |
| Base | 10% | $26,292.50 | $28,877.50 | 36.10% |
| High | 20% | $62,585.00 | $137,755.00 | 172.19% |

Base-case payback is 1.90 years. The three-year break-even reduction is 7.35%. Sensitivity analysis evaluates 25 combinations of handling cost and complaint reduction.

The proposed A/B test compares a current and enhanced digital experience over 30 days, targeting a 10% to 9% purchase-related support contact rate. The original approximate sample-size model calls for 13,493 customers per arm. Customer satisfaction, repeat contacts, dispute completion and regulatory compliance are guardrails.

**Important:** these financial results are illustrative projections, not achieved savings. The A/B test is a proposal, with simulated results. Public CFPB complaints are a proxy; internal contact volumes and costs must be validated before investing.

[Original Excel financial model](excel/business_case.xlsx) · [Executive memo](docs/executive-memo.md) · [A/B test design](docs/experiment-design.md)

## 4. Technical approach

| Phase | Work completed |
|---|---|
| Data acquisition and cleaning | Filtered CFPB export; profiled missing values and duplicates; converted timestamps and excluded incomplete boundary months |
| SQL analysis | CTEs, CASE statements, conditional aggregation, LAG, rolling averages, RANK, issuer cohorts and grouped shares |
| Excel | Statistical tests, financial scenarios, ROI, payback, break-even, sensitivity and experiment sizing |
| Power Query and Power BI | Data imports, data types, Calendar dimension, DAX measures, trend analysis, issuer comparisons and financial reporting |
| Business recommendation | Prioritized purchase friction; evaluated financial feasibility and designed a controlled experiment |

The original dataset contains 97,317 records between November 23, 2025 and November 23, 2026. Excluding 5,595 records from the two incomplete boundary months yielded 91,722 analyzed complaints across 11 full months.

## 5. Repository contents

| Folder | Contents |
|---|---|
| [sql/](sql/) | Reconstructed SQLite cleaning and analysis scripts |
| [data/processed/](data/processed/) | 11 original aggregate query exports |
| [excel/](excel/) | Original financial model and reconstructed statistics workbook |
| [dashboard/](dashboard/) | Original Power BI report and screenshots |
| [docs/](docs/) | Methodology, metric definitions, memo and experiment plan |
| [tools/](tools/) | Local reproduction helper |

### Reproduce the analysis

The [CFPB database](https://www.consumerfinance.gov/data-research/consumer-complaints/) provides the underlying public data. Download credit card complaints for November 23, 2025 through November 23, 2026 and keep the raw CSV local. The database is updated regularly, so a new download may differ from the original snapshot.

Import the CSV in DB Browser for SQLite as `complaints_raw`, run the profile and cleaning scripts, then run each query. An optional local helper runs the same steps:

```bash
python tools/reproduce.py /path/to/datarawcomplaints.csv --out build
```

With the original CSV, add `--check-snapshot` to compare outputs against the archived aggregate exports. The reconstructed queries reproduced all 11 original exports and matched the original cleaned data. The SQL reconstruction and statistics companion were added during portfolio preparation because the saved database was empty and the original separate statistical workbook was missing. The Python helper was added for reproducibility and was not part of my initial analysis.

### Limitations

CFPB complaints are self-selected and are not representative of all cardholders. Issuer account counts, market share and internal operational costs are unavailable. Closed complaint comparisons can be influenced by differences in case mix and timing; conclusions are observational. No confidential employer data was used.

This is an independent educational project, not affiliated with the CFPB or any issuer.
