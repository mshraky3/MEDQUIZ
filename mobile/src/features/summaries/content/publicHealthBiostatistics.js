// AUTO-COPIED from my-react-app/src/components/summaries/content/publicHealthBiostatistics.js. Do not edit here:
// change the website's file, then run `npm run sync:summaries` in mobile/.
// Biostatistics — public health (SPHLE) section of the summaries catalog.
// After editing, run `node scripts/buildSummaryMirror.mjs` (my-react-app/) and `npm run sync:summaries` (mobile/).
// Inline questions are copied from the SQB bank.
const publicHealthBiostatistics = {
    id: "ph-biostatistics",
    specialty: "biostatistics",
    title: "Biostatistics",
    title_en: "SPHLE Review — 5 Topics",
    icon: "bar-chart",
    accent: "#a78bfa",
    intro: "Biostatistics for the SPHLE: Data and Sampling · Summaries and Graphs · Normal Distribution and Confidence Intervals · Hypothesis Testing · Choosing the Test.",
    subtopics: [
        {
            id: "ph-stat-data",
            title: "01 — Data, Measurement Scales and Sampling",
            title_en: "Variable types · probability and non-probability samples",
            why: "Naming the data type and the sampling method is the first step of nearly every statistics question.",
            summaryHtml: `
<ul>
<li><b>Descriptive statistics</b> organise and summarise the data in hand. <b>Inferential statistics</b> draw conclusions about a population from a sample</li>
<li>A <b>parameter</b> describes a population; a <b>statistic</b> describes a sample. A <b>census</b> measures everyone</li>
<li>Steps of an investigation: collect, organise, present, analyse, interpret</li>
</ul>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Scale</th><th>Property</th><th>Examples</th></tr></thead>
<tbody>
<tr><td><b>Nominal</b></td><td>Names only</td><td>Sex, blood group, positive or negative</td></tr>
<tr><td><b>Ordinal</b></td><td>Order, unequal gaps</td><td>Mild, moderate, severe; cancer stage</td></tr>
<tr><td><b>Interval</b></td><td>Equal gaps, no true zero</td><td>Temperature in °C</td></tr>
<tr><td><b>Ratio</b></td><td>Equal gaps and true zero</td><td>Weight, height, age, survival time</td></tr>
</tbody></table></div>
<p>Numbers are <b>discrete</b> (counts: number of children) or <b>continuous</b> (any value in a range: blood pressure, enzyme level).</p>
<h4 class="deck-topic">Probability sampling</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Method</th><th>How</th><th>Use it when</th></tr></thead>
<tbody>
<tr><td>Simple random</td><td>Lottery or random numbers</td><td>Small, similar population with a full list</td></tr>
<tr><td>Systematic</td><td>Every kth unit, k = N / n, random start</td><td>An ordered list or a queue</td></tr>
<tr><td><b>Stratified</b></td><td>Random sample from each subgroup</td><td>Subgroups must all be represented in proportion</td></tr>
<tr><td><b>Cluster</b></td><td>Natural groups are chosen at random</td><td>Spread-out population; WHO immunisation survey of 30 clusters × 7 children</td></tr>
<tr><td>Multistage</td><td>Region, then district, then household</td><td>National surveys</td></tr>
<tr><td>Multiphase</td><td>Whole sample gets test 1, a subset gets test 2</td><td>Stepwise screening surveys</td></tr>
</tbody></table></div>
<h4 class="deck-topic">Non-probability sampling</h4>
<ul>
<li><b>Convenience</b>: whoever is available. <b>Quota</b>: fixed numbers per group, chosen non-randomly</li>
<li><b>Snowball</b>: participants recruit others (hidden groups). <b>Purposive or judgemental</b>: the researcher picks</li>
</ul>
<h4 class="deck-topic">Quality of a measurement</h4>
<ul>
<li><b>Validity</b>: measures what it claims to measure. <b>Reliability</b>: gives the same result on repetition</li>
<li><b>Cronbach's alpha</b>: internal consistency of a questionnaire; about 0.7 or more is acceptable</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Strata are alike inside and different from each other; clusters are mixed inside and alike as groups.</li>
<li>A larger probability sample gives a more precise estimate.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "A patient is instructed to undergo a laboratory test with results reported as either “Positive” or “Negative” for HIV. What type of data is being generated?",
                    "options": [
                        "Quantitative continuous",
                        "Nominal (qualitative)",
                        "Ordinal",
                        "Ratio"
                    ],
                    "answer": 1,
                    "explanation": "Positive/Negative is a nominal (categorical) variable with no inherent order.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A study conducted in Saudi Arabia classified participants into depression categories (sad, moderate depression, severe depression). What is the type of this variable?",
                    "options": [
                        "Quantitative (continuous)",
                        "Discrete",
                        "Ordinal",
                        "Nominal"
                    ],
                    "answer": 2,
                    "explanation": "The categories possess a natural, meaningful order (sad < moderate < severe) but the intervals between them are not numerically equal — the hallmark of ordinal data. Nominal categories have no order; quantitative/discrete variables are numeric counts or measurements.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A study population consists of 200 men and 180 women. What is the best sampling method to ensure that both sexes are represented in the sample in correct proportion?",
                    "options": [
                        "Simple random sampling",
                        "Stratified random sampling",
                        "Cluster sampling",
                        "Convenience sampling"
                    ],
                    "answer": 1,
                    "explanation": "Stratified random sampling divides the population into homogeneous subgroups (strata — here, men and women) and then draws a random sample from each stratum in proportion to its size. This guarantees representation of both sexes, reduces sampling error for subgroup estimates, and is the method of choice when a characteristic (sex) is known to affect the outcome.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "In a village of 300 population, 60% constitute Hindus, 20% Muslims, 10% Sikhs and 10% Christians. We want to take a sample of 10% of the population to study the eating habits of this population. The best method would be:",
                    "options": [
                        "Simple random sampling",
                        "Stratified random sampling",
                        "Systematic random sampling",
                        "Non-random sampling"
                    ],
                    "answer": 1,
                    "explanation": "Stratified sampling keeps each religious group represented in proportion.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Serum aspartate aminotransferase (AST) and alanine aminotransferase (ALT) values are recorded for 300 patients, and every value within the physiological range is retained in the dataset. These laboratory results are best classified as which type of data?",
                    "options": [
                        "Nominal data",
                        "Ordinal data",
                        "Continuous (interval) data",
                        "Binary data"
                    ],
                    "answer": 2,
                    "explanation": "Enzyme levels are measured on a numerical scale with meaningful intervals between values, so they are continuous quantitative data.",
                    "source": "SPHLE bank"
                }
            ],
        },
        {
            id: "ph-stat-describe",
            title: "02 — Summarising Data and Choosing a Graph",
            title_en: "Centre · spread · skew · charts",
            why: "Mean or median, and which chart: two decisions that cover a large share of the statistics items.",
            summaryHtml: `
<h4 class="deck-topic">Centre and spread</h4>
<ul>
<li><b>Mean</b>: sum / number; pulled by outliers. <b>Median</b>: middle value; resistant. <b>Mode</b>: most frequent</li>
<li><b>Range</b>: maximum minus minimum. <b>IQR</b>: third minus first quartile (middle 50%)</li>
<li><b>Variance</b>: average squared distance from the mean (divide by N for a population, n − 1 for a sample). <b>SD</b> is its square root</li>
<li>No variation means SD = 0</li>
<li>Skewed data: report <b>median and IQR</b>. Symmetrical data: mean and SD</li>
</ul>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Shape</th><th>Order</th></tr></thead>
<tbody>
<tr><td>Symmetrical</td><td>Mean = median = mode</td></tr>
<tr><td>Right (positive) skew, long right tail</td><td>Mean &gt; median &gt; mode</td></tr>
<tr><td>Left (negative) skew, long left tail</td><td>Mean &lt; median &lt; mode</td></tr>
</tbody></table></div>
<h4 class="deck-topic">Graphs</h4>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>To show</th><th>Use</th></tr></thead>
<tbody>
<tr><td>Counts of categories</td><td>Bar chart (clustered for two variables)</td></tr>
<tr><td>Parts of one whole</td><td>Pie chart</td></tr>
<tr><td>Distribution of a continuous variable</td><td>Histogram (bars touch) or frequency polygon</td></tr>
<tr><td>Trend over time</td><td>Line graph</td></tr>
<tr><td>Two continuous variables</td><td>Scatter plot</td></tr>
<tr><td>Median, quartiles, outliers</td><td>Box plot</td></tr>
<tr><td>Cumulative frequency</td><td>Ogive</td></tr>
<tr><td>Problems ranked by frequency</td><td>Pareto chart</td></tr>
<tr><td>Causes of one problem</td><td>Fishbone (Ishikawa) diagram</td></tr>
<tr><td>Results of pooled studies</td><td>Forest plot</td></tr>
</tbody></table></div>
<p><b>Box plot</b>: the box runs from the 25th to the 75th percentile, the line inside is the median, separate points are outliers. A table that crosses two variables is a <b>bivariate</b> (contingency) table.</p>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>The mean follows the tail.</li>
<li>Histogram for continuous data, bar chart for categories.</li>
<li>Outliers are best seen on a box plot.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "In a right-skewed (positively skewed) distribution, how does the value of the mean typically compare to the median and mode?",
                    "options": [
                        "Mean > Median > Mode",
                        "Mode > Median > Mean",
                        "Median > Mode > Mean",
                        "Mean = Median = Mode"
                    ],
                    "answer": 0,
                    "explanation": "Right skew gives mean > median > mode.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "The standard deviation of a dataset is 12. What is the variance of the dataset?",
                    "options": [
                        "6",
                        "12",
                        "36",
                        "144"
                    ],
                    "answer": 3,
                    "explanation": "Variance is the square of the standard deviation: 12² = 144.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "The distribution of hospital length-of-stay data is markedly skewed to the right. Which descriptive statistics should the researcher report?",
                    "options": [
                        "Mean and standard error",
                        "Mean and standard deviation",
                        "Median and interquartile range",
                        "Mode and range"
                    ],
                    "answer": 2,
                    "explanation": "For skewed (non-normal) distributions, the median and interquartile range are robust: the mean and SD are pulled by the extreme tail values and give a misleading picture. Nonparametric tests accompany median-based reporting.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A researcher asked which graphical tool is best for identifying an outlier in a data set. Which tool should be used?",
                    "options": [
                        "Box plot",
                        "Pictogram",
                        "Pie chart",
                        "Frequency polygon"
                    ],
                    "answer": 0,
                    "explanation": "A box plot marks values far beyond the quartiles as separate points, so outliers are seen directly.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A presenter wants to display how different screening outcomes share one total population. Which chart best shows each category as a proportion of the whole?",
                    "options": [
                        "Histogram",
                        "Pie chart",
                        "Line chart",
                        "Box plot"
                    ],
                    "answer": 1,
                    "explanation": "Pie charts display proportions of a single total; each slice represents a category's share.",
                    "source": "SPHLE bank"
                }
            ],
        },
        {
            id: "ph-stat-normal",
            title: "03 — Normal Distribution, Z Score and Confidence Intervals",
            title_en: "68-95-99.7 · standard error · probability",
            why: "A handful of rules answers almost every calculation in the section.",
            summaryHtml: `
<p>The normal (Gaussian) curve is symmetrical and bell-shaped, fully described by its <b>mean and SD</b>.</p>
<figure class="deck-fig"><div class="deck-fig-title"><span class="deck-tag tag-fig">Diagram</span> The 68-95-99.7 rule</div>
<svg viewBox="0 0 680 290" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Normal curve with 68 percent within one SD, 95 percent within two and 99.7 percent within three">
<rect width="680" height="290" rx="12" fill="#ffffff"/>
<path d="M40 188 C150 186 205 170 250 115 C285 65 305 30 340 30 C375 30 395 65 430 115 C475 170 530 186 640 188" fill="none" stroke="#1d4ed8" stroke-width="3"/>
<line x1="30" y1="190" x2="650" y2="190" stroke="#475569" stroke-width="1.5"/>
<g stroke="#94a3b8" stroke-dasharray="4 4"><line x1="340" y1="30" x2="340" y2="190"/><line x1="250" y1="115" x2="250" y2="190"/><line x1="430" y1="115" x2="430" y2="190"/><line x1="160" y1="180" x2="160" y2="190"/><line x1="520" y1="180" x2="520" y2="190"/></g>
<g fill="#0f172a" font-size="14" text-anchor="middle"><text x="70" y="208">-3 SD</text><text x="160" y="208">-2 SD</text><text x="250" y="208">-1 SD</text><text x="340" y="208">Mean</text><text x="430" y="208">+1 SD</text><text x="520" y="208">+2 SD</text><text x="610" y="208">+3 SD</text></g>
<g stroke="#0f172a" stroke-width="1.5"><line x1="250" y1="226" x2="430" y2="226"/><line x1="160" y1="250" x2="520" y2="250"/><line x1="70" y1="274" x2="610" y2="274"/></g>
<g fill="#ffffff"><rect x="312" y="217" width="56" height="18"/><rect x="312" y="241" width="56" height="18"/><rect x="306" y="265" width="68" height="18"/></g>
<g fill="#0f172a" font-size="14" font-weight="700" text-anchor="middle"><text x="340" y="231">68%</text><text x="340" y="255">95%</text><text x="340" y="279">99.7%</text></g>
</svg>
<figcaption>The values outside are split between two tails: about 2.5% lie above mean + 2 SD.</figcaption></figure>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Quantity</th><th>Formula</th></tr></thead>
<tbody>
<tr><td>Z score</td><td>(value − mean) / SD</td></tr>
<tr><td>Standard error of the mean</td><td>SD / √n</td></tr>
<tr><td>95% CI of a mean</td><td>mean ± 1.96 × SE (99%: 2.58)</td></tr>
<tr><td>Sample size for a proportion</td><td>Z² × p × (1 − p) / d²</td></tr>
</tbody></table></div>
<p><b>Worked example</b>: mean 110, SD 23, n = 100. SE = 2.3, so the 95% CI is 110 ± 4.5, or 105.5 to 114.5.</p>
<ul>
<li>A bigger sample gives a smaller SE and a narrower interval; higher confidence gives a wider one</li>
<li>For a ratio (RR, OR), a 95% CI that includes <b>1</b> is not significant. For a difference, the value to watch is <b>0</b></li>
<li><b>Independent events</b>: P(A and B) = P(A) × P(B). <b>Mutually exclusive</b>: P(A or B) = P(A) + P(B)</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>SD describes the spread of individuals; SE describes the precision of the mean.</li>
<li>Chi-square distribution: its mean equals its degrees of freedom.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "For a normally distributed variable, what proportion of observations falls within one standard deviation of the mean, and what proportion falls within two standard deviations?",
                    "options": [
                        "68 percent within 1 SD and 100 percent within 2 SD",
                        "Approximately 95 percent within 1 SD and 99 percent within 2 SD",
                        "Approximately 68 percent within 1 SD and 95 percent within 2 SD",
                        "50 percent within 1 SD and 68 percent within 2 SD"
                    ],
                    "answer": 2,
                    "explanation": "The empirical rule of the Gaussian distribution: 68.3 percent of values lie within plus or minus one standard deviation of the mean, 95.4 percent within two, and 99.7 percent within three. These properties underpin normal-range interpretation of laboratory values.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "The systolic blood pressure in a population is normally distributed with a mean of 110 mmHg and a standard deviation of 10 mmHg. What percentage of individuals have a systolic blood pressure between 100 and 120 mmHg?",
                    "options": [
                        "50%",
                        "68%",
                        "95%",
                        "99.7%"
                    ],
                    "answer": 1,
                    "explanation": "The empirical (68-95-99.7) rule: approximately 68% of observations lie within ±1 standard deviation of the mean (110 ± 10 mmHg = 100–120 mmHg).",
                    "source": "SPHLE bank"
                },
                {
                    "q": "Suppose we have the data set {3, 5, 8, 1} and we want to find the population variance?",
                    "options": [
                        "5.87",
                        "6.68",
                        "6.90",
                        "7.20"
                    ],
                    "answer": 1,
                    "explanation": "Mean is 4.25 and the squared deviations sum to 26.75; dividing by 4 gives about 6.68.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A population sample of 100 women, with a mean of 110 and a standard deviation of 23, what is the corresponding confidence interval at a 95% confidence level?",
                    "options": [
                        "(107.821, 113.179)",
                        "(98.254, 121.746)",
                        "(105.492, 114.508)",
                        "(111.092, 115.908)"
                    ],
                    "answer": 2,
                    "explanation": "95% CI = 110 plus or minus 1.96 x 23 / 10 = 105.49 to 114.51.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "As the notation indicates, the normal distribution depends only on the?",
                    "options": [
                        "Mean and mode",
                        "Mean and standard deviation",
                        "Mode and median",
                        "Median and standard deviation"
                    ],
                    "answer": 1,
                    "explanation": "A normal distribution is fully described by its mean and standard deviation.",
                    "source": "SPHLE bank"
                }
            ],
        },
        {
            id: "ph-stat-hypothesis",
            title: "04 — Hypothesis Testing, Errors and Power",
            title_en: "Null hypothesis · p value · type I and II",
            why: "Type I, type II, alpha and the p value come up again and again.",
            summaryHtml: `
<ul>
<li><b>Null hypothesis (H0)</b>: no difference or association. <b>Alternative (H1)</b>: what the researcher expects</li>
<li><b>Alpha</b> (usually 0.05): the type I risk you accept, fixed before the study</li>
<li><b>P value</b>: the probability of a result at least this extreme if H0 were true. It is not the probability that H0 is true</li>
<li>p ≤ alpha: reject H0. p &gt; alpha: fail to reject H0 (this does not prove it)</li>
</ul>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Decision</th><th>H0 really true</th><th>H0 really false</th></tr></thead>
<tbody>
<tr><td><b>Reject H0</b></td><td>Type I error (alpha, false positive)</td><td>Correct (power)</td></tr>
<tr><td><b>Do not reject H0</b></td><td>Correct</td><td>Type II error (beta, false negative)</td></tr>
</tbody></table></div>
<ul>
<li><b>Power = 1 − beta</b>; 80% or more is usual</li>
<li>Power rises with a larger sample, a larger effect, less variability and a higher alpha</li>
<li>Many comparisons on the same data raise the chance of a type I error</li>
<li><b>Statistical</b> significance is not the same as <b>clinical</b> or public health importance</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Seeing an effect that is not there: type I. Missing a real one: type II.</li>
<li>Raising alpha raises type I risk and power together.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "If the p-value is greater than the significance level (alpha), what is the appropriate statistical conclusion?",
                    "options": [
                        "Reject the null hypothesis; the result is statistically significant",
                        "Fail to reject the null hypothesis; the result is not statistically significant",
                        "Accept the alternative hypothesis as proven",
                        "A Type I error has definitely been committed"
                    ],
                    "answer": 1,
                    "explanation": "A p-value above alpha means the data do not give enough evidence to reject the null hypothesis. It does not prove the null or the alternative.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A study concludes that an effect exists when in reality none exists. What is this error called?",
                    "options": [
                        "Type I error",
                        "Type II error",
                        "Recall bias",
                        "Selection bias"
                    ],
                    "answer": 0,
                    "explanation": "A type I (alpha) error is a false positive: rejecting a true null hypothesis.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "What is the type of error that occurs when you accept the null hypothesis when it is actually false?",
                    "options": [
                        "Type I error",
                        "Type II error",
                        "Type III error",
                        "Type IV error"
                    ],
                    "answer": 1,
                    "explanation": "Accepting a false null hypothesis is a type II error.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "If the value of alpha was 0.06, what would happen?",
                    "options": [
                        "Decrease in the probability of committing a Type I error",
                        "Increase in the probability of committing a Type I error",
                        "No change in the probability of committing a Type I error",
                        "Increase in the power of the statistical test"
                    ],
                    "answer": 1,
                    "explanation": "Alpha is the accepted probability of a type I error, so raising it raises that risk.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A researcher claims that a new antipyretic lowers body temperature. Within hypothesis testing, the statement that the drug has no effect is called the:",
                    "options": [
                        "Alternative hypothesis",
                        "Null hypothesis",
                        "Research objective",
                        "Operational definition"
                    ],
                    "answer": 1,
                    "explanation": "The null hypothesis states there is no effect or difference; the researcher's claim is the alternative hypothesis.",
                    "source": "SPHLE bank"
                }
            ],
        },
        {
            id: "ph-stat-tests",
            title: "05 — Choosing the Test, Correlation and Regression",
            title_en: "t-test · ANOVA · chi-square · r and r²",
            why: "A small decision table turns test-choice questions into free marks.",
            summaryHtml: `
<p>Ask three things: what type is the outcome, how many groups, and are the groups paired?</p>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Comparison</th><th>Normal data</th><th>Skewed or ordinal</th></tr></thead>
<tbody>
<tr><td>One sample against a known value</td><td>One-sample t (z if population SD known)</td><td>Wilcoxon signed-rank</td></tr>
<tr><td>Two independent groups</td><td>Independent t-test</td><td>Mann-Whitney U</td></tr>
<tr><td>Same subjects before and after</td><td>Paired t-test</td><td>Wilcoxon signed-rank</td></tr>
<tr><td>Three or more groups</td><td>One-way ANOVA</td><td>Kruskal-Wallis</td></tr>
<tr><td>Association of two numbers</td><td>Pearson r</td><td>Spearman rank</td></tr>
</tbody></table></div>
<div class="deck-block deck-tbl"><table>
<thead><tr><th>Categorical or time data</th><th>Test</th></tr></thead>
<tbody>
<tr><td>Proportions in independent groups</td><td>Chi-square</td></tr>
<tr><td>Small expected counts (below 5)</td><td>Fisher exact</td></tr>
<tr><td>Paired proportions</td><td>McNemar</td></tr>
<tr><td>Time to event</td><td>Kaplan-Meier curves, log-rank test, Cox regression</td></tr>
</tbody></table></div>
<p><b>Degrees of freedom</b>: independent t = n1 + n2 − 2; chi-square = (rows − 1) × (columns − 1).</p>
<h4 class="deck-topic">Correlation</h4>
<ul>
<li><b>r</b> runs from −1 to +1: the sign gives direction, the size gives strength (about 0.7 and above is strong)</li>
<li><b>r²</b> is the share of variation in one variable explained by the other</li>
<li>Correlation is not causation</li>
</ul>
<h4 class="deck-topic">Regression</h4>
<ul>
<li>Predicts an outcome: y = a + bx, where <b>b</b> is the change in y for one unit of x</li>
<li><b>Linear</b> for a continuous outcome, <b>logistic</b> for a yes or no outcome (gives odds ratios)</li>
<li>Multiple regression adjusts for several variables at once</li>
</ul>
<div class="sum-key"><span class="sum-key-title">نقاط امتحانية</span><ul>
<li>Two means: t-test. Three or more: ANOVA. Two categorical variables: chi-square.</li>
<li>Same people measured twice: paired test.</li>
</ul></div>
`,
            questions: [
                {
                    "q": "Which statistical test is most appropriate to compare the mean sodium intake among three independent groups?",
                    "options": [
                        "Chi-square test",
                        "Independent t-test",
                        "Pearson correlation coefficient",
                        "Analysis of Variance (ANOVA)"
                    ],
                    "answer": 3,
                    "explanation": "ANOVA compares means across three or more independent groups; the t-test is limited to two groups.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A dietitian measures the mean weight of the same 50 patients immediately before and three months after a nutrition program. Which statistical test should be used to assess the change?",
                    "options": [
                        "One-way ANOVA",
                        "Chi-square test",
                        "Independent samples t-test",
                        "Paired t-test"
                    ],
                    "answer": 3,
                    "explanation": "Because the same subjects are measured twice (before and after), the observations are paired; the paired t-test analyzes the mean of the within-subject differences and is more powerful than comparing two independent groups.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A researcher compares mean scores of two independent groups, but the data in both groups are abnormally (non-normally) distributed. Which statistical test is the most appropriate?",
                    "options": [
                        "Paired t-test",
                        "Independent t-test",
                        "Mann-Whitney U test",
                        "ANOVA"
                    ],
                    "answer": 2,
                    "explanation": "The Mann-Whitney U test is the non-parametric equivalent of the independent t-test for two independent groups with non-normal data.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "In a 2 x 2 table comparing an outcome between two groups, one cell has an expected count of only 3 observations. Which statistical test is the most appropriate choice?",
                    "options": [
                        "Chi-square test",
                        "One-way ANOVA",
                        "Independent t-test",
                        "Fisher exact test"
                    ],
                    "answer": 3,
                    "explanation": "The chi-square test is unreliable when any expected cell count is small (conventionally below 5, or more than 20 percent of cells below 5); the Fisher exact test calculates exact probabilities and is the standard alternative for small or sparse tables.",
                    "source": "SPHLE bank"
                },
                {
                    "q": "A scatter diagram shows a correlation coefficient of r = -0.9 between two continuous variables. How is this relationship described?",
                    "options": [
                        "A weak negative correlation",
                        "A strong negative correlation",
                        "A strong positive correlation",
                        "No correlation"
                    ],
                    "answer": 1,
                    "explanation": "Values near -1 indicate strong negative correlation: as one variable increases, the other decreases almost proportionally.",
                    "source": "SPHLE bank"
                }
            ],
        },
    ],
};

export default publicHealthBiostatistics;
