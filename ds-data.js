// ds-data.js
// Excellent Institute - Ultimate Data Science Masterclass Syllabus (12 Chapters + Chapter 13 Deep Mode)

const dsBookData = [
    // =========================================================================
    // PART A: DATA FOUNDATIONS, PYTHON, PANDAS, CLEANING & CHARTS (CHAPTERS 1 - 6)
    // =========================================================================
    {
        id: "chapter1",
        title: "Chapter 1: Data Science Introduction, Data Types & Tables",
        topics: [
            {
                heading: "What is Data Science & How Do Data Scientists Work?",
                text: "<strong>Data Science</strong> is the art and science of turning raw, messy data into clear, actionable decisions using <strong>Programming</strong> (Python/SQL), <strong>Mathematics &amp; Statistics</strong>, and <strong>Domain Knowledge</strong>. Data Scientists follow a clear lifecycle: <strong>1) Ask the right business question</strong> → <strong>2) Collect raw data</strong> → <strong>3) Clean &amp; prepare data</strong> (often 60–70% of real-world work!) → <strong>4) Explore &amp; visualize patterns (EDA)</strong> → <strong>5) Build predictive models</strong> → <strong>6) Communicate results</strong>.",
                shortcut: "Data Science = Programming (Python/SQL) + Statistics/Math + Business Domain Knowledge",
                imgSrc: "images/ds-01-intro.jpg"
            },
            {
                heading: "Structured vs Unstructured Data",
                text: "• <strong>Structured Data:</strong> Organized neatly into rows and columns (like Excel sheets, CSV files, and SQL database tables)—easy to filter, aggregate, and model.<br>• <strong>Unstructured Data:</strong> Has no fixed tabular grid (like customer reviews, CCTV video, X-ray images, audio recordings, and PDFs)—requires NLP or Deep Learning to extract features.<br>• <strong>Semi-Structured Data:</strong> Sits in between using tags or key-value pairs (like <code>JSON</code> APIs and <code>XML</code> feeds).",
                shortcut: "Structured = Rows & Columns (CSV/SQL) | Semi-Structured = JSON | Unstructured = Text/Images/Video",
                imgSrc: "images/ds-02-data-types.jpg"
            },
            {
                heading: "Database Tables, Observations & Variables",
                text: "In Data Science, a <strong>Database Table</strong> (or dataset) is structured like a spreadsheet:<br>• <strong>Row (Observation / Record):</strong> Represents one single item, event, or workout session (e.g., Day 1's health tracker reading).<br>• <strong>Column (Variable / Feature):</strong> Represents one measurable attribute across all records (e.g., <code>Duration</code>, <code>Average_Pulse</code>, <code>Calorie_Burnage</code>).<br>Columns are grouped into <strong>Numerical</strong> (continuous like weight/temperature, discrete like order count) and <strong>Categorical</strong> (nominal like city name, ordinal like Low/Medium/High).",
                shortcut: "Row = 1 Observation (Record) | Column = 1 Variable (Feature)",
                imgSrc: "images/ds-03-tables.jpg"
            }
        ]
    },
    {
        id: "chapter2",
        title: "Chapter 2: Python for Data Science, Functions & NumPy",
        topics: [
            {
                heading: "Why Python Dominates Data Science",
                text: "<strong>Python</strong> is the #1 language for Data Science because its clean syntax lets you focus on math and insights rather than boilerplate code—backed by a powerhouse open-source ecosystem:<br>• <strong>NumPy:</strong> Fast numerical arrays &amp; linear algebra.<br>• <strong>Pandas:</strong> Tabular DataFrames, CSV/Excel I/O, cleaning &amp; grouping.<br>• <strong>Matplotlib / Seaborn:</strong> Publication-ready charts &amp; heatmaps.<br>• <strong>SciPy / Statsmodels:</strong> Hypothesis testing &amp; statistical regression tables.<br>• <strong>Scikit-Learn:</strong> Machine Learning models &amp; evaluation pipelines.",
                shortcut: "Core Stack: import numpy as np | import pandas as pd | import matplotlib.pyplot as plt",
                imgSrc: "images/ds-04-python-stack.jpg"
            },
            {
                heading: "Essential Built-In & NumPy Summary Functions",
                text: "Before building any model, always summarize your data with core statistical functions:<br>• <code>max(data)</code> / <code>np.max(arr)</code>: Highest observed value.<br>• <code>min(data)</code> / <code>np.min(arr)</code>: Lowest observed value.<br>• <code>np.mean(arr)</code>: Arithmetic average.<br>• <code>np.median(arr)</code>: Middle value (resistant to extreme outliers!).<br>• <code>len(arr)</code> / <code>arr.shape</code>: Sample size and dimensions.",
                shortcut: "np.min(x) | np.max(x) | np.mean(x) | np.median(x)",
                imgSrc: "images/ds-05-functions.jpg"
            },
            {
                heading: "Vectorized Math with NumPy Arrays",
                text: "Unlike standard Python lists (which require slow <code>for</code> loops for element-wise arithmetic), a <strong>NumPy <code>ndarray</code></strong> runs compiled C operations across millions of numbers simultaneously! Example: if <code>prices = np.array([100, 250, 500])</code>, writing <code>prices * 1.18</code> applies 18% GST to every single price in one clean, lightning-fast line.",
                shortcut: "arr = np.array([100, 200, 300]); with_gst = arr * 1.18  # Vectorized!",
                imgSrc: "images/ds-06-numpy.jpg"
            }
        ]
    },
    {
        id: "chapter3",
        title: "Chapter 3: Pandas DataFrames, Series & Data Inspection",
        topics: [
            {
                heading: "Series vs DataFrame in Pandas",
                text: "<strong>Pandas</strong> gives Python supercharged spreadsheet tables:<br>• <strong><code>Series</code>:</strong> A single labeled 1D column of data (e.g., <code>df['Calorie_Burnage']</code>).<br>• <strong><code>DataFrame</code>:</strong> A complete 2D table of rows and columns where each column can have its own data type (integers, floats, strings, or dates). Build one directly from a Python dictionary with <code>pd.DataFrame(data_dict)</code>.",
                shortcut: "df = pd.DataFrame({'Duration': [30, 45, 60], 'Calories': [240, 310, 420]})",
                imgSrc: "images/ds-07-dataframe.jpg"
            },
            {
                heading: "Loading CSV / Excel Files & Quick Inspection",
                text: "Real datasets live in files or databases. Load a CSV file in one line with <code>df = pd.read_csv('health_data.csv', header=0, sep=',')</code>. Immediately run your 4-step inspection checklist:<br>• <code>df.head()</code> — preview first 5 rows.<br>• <code>df.shape</code> — check <code>(rows, columns)</code> count.<br>• <code>df.info()</code> — check column data types and missing (non-null) counts.<br>• <code>df.describe()</code> — instant summary of count, mean, std, min, 25%/50%/75% percentiles, and max!",
                shortcut: "df = pd.read_csv('data.csv') | df.head() | df.info() | df.describe()",
                imgSrc: "images/ds-08-inspect.jpg"
            },
            {
                heading: "Filtering Rows, Selecting Columns & Grouping",
                text: "Slice data cleanly using column labels and boolean masks:<br>• Select columns: <code>df[['Duration', 'Calories']]</code>.<br>• Filter rows: <code>df[df['Average_Pulse'] &gt; 100]</code>.<br>• Aggregate by category: <code>df.groupby('City')['Sales'].mean()</code> calculates average sales per city in one expressive line (just like SQL <code>GROUP BY</code>!).",
                shortcut: "high = df[df['Calories'] > 300]  |  df.groupby('Category')['Revenue'].sum()",
                imgSrc: "images/ds-09-filter-group.jpg"
            }
        ]
    },
    {
        id: "chapter4",
        title: "Chapter 4: Data Preparation & Cleaning",
        topics: [
            {
                heading: "Why Data Cleaning Matters (Garbage In, Garbage Out)",
                text: "Real-world datasets are almost never clean: sensors drop readings (<code>NaN</code>), users type text like <code>'N/A'</code> into numeric columns, dates arrive in mixed formats, or duplicate rows sneak in. Even the smartest Machine Learning model will produce misleading predictions if fed dirty data—so always clean and validate before analyzing!",
                shortcut: "Check missing counts per column: df.isna().sum()",
                imgSrc: "images/ds-10-cleaning-why.jpg"
            },
            {
                heading: "Handling Missing Values: dropna() vs fillna()",
                text: "When cells contain empty values (<code>NaN</code>):<br>• <strong>Drop Rows:</strong> <code>df.dropna()</code> removes rows with missing values—safe when only a tiny fraction of rows are incomplete.<br>• <strong>Impute (Fill) Values:</strong> <code>df['Calories'].fillna(df['Calories'].median())</code> replaces blanks with the column median (preferred over mean when outliers exist!) or mode for categories so you don't lose valuable records.",
                shortcut: "df_clean = df.dropna()  |  df['Col'] = df['Col'].fillna(df['Col'].median())",
                imgSrc: "images/ds-11-missing.jpg"
            },
            {
                heading: "Fixing Data Types, Duplicates & Outliers",
                text: "• <strong>Wrong Types:</strong> If a numeric column shows up as <code>object</code> (string) in <code>df.info()</code>, convert it safely using <code>pd.to_numeric(df['Pulse'], errors='coerce')</code> or <code>df['Pulse'].astype(float)</code>.<br>• <strong>Duplicates:</strong> Detect with <code>df.duplicated().sum()</code> and remove with <code>df.drop_duplicates()</code>.<br>• <strong>Outliers &amp; Wrong Entries:</strong> Catch impossible values (like a heart rate of <code>900</code> or negative age) using <code>df.describe()</code>, box plots, or the IQR rule!",
                shortcut: "pd.to_numeric(df['Pulse'], errors='coerce') | df.drop_duplicates()",
                imgSrc: "images/ds-12-dtypes-outliers.jpg"
            }
        ]
    },
    {
        id: "chapter5",
        title: "Chapter 5: Data Science Math — Linear Functions, Slope & Intercept",
        topics: [
            {
                heading: "Linear Functions: f(x) = ax + b",
                text: "A <strong>Linear Function</strong> describes a straight-line relationship between an input variable <code>x</code> (independent variable / feature) and an output variable <code>y = f(x)</code> (dependent variable / target): <strong><code>y = a·x + b</code></strong> (often written <code>y = mx + c</code>). For example, if calorie burn follows <code>Calories = 2 · Average_Pulse + 80</code>, plugging in a pulse of <code>100</code> immediately predicts <code>280</code> calories!",
                shortcut: "Linear Equation: y = a * x + b  (a = Slope, b = Intercept)",
                imgSrc: "images/ds-13-linear-func.jpg"
            },
            {
                heading: "Understanding Slope (Rate of Change)",
                text: "The <strong>Slope (<code>a</code> or <code>m</code>)</strong> tells you how much <code>y</code> changes every time <code>x</code> increases by <strong>+1 unit</strong>. Given two points <code>(x₁, y₁)</code> and <code>(x₂, y₂)</code>, compute slope with:<br><strong><code>Slope = (y₂ - y₁) / (x₂ - x₁)</code></strong>.<br>• Positive slope (<code>a &gt; 0</code>): line rises left-to-right.<br>• Negative slope (<code>a &lt; 0</code>): line falls left-to-right.<br>• Zero slope (<code>a = 0</code>): flat horizontal line (<code>x</code> has no linear effect on <code>y</code>).",
                shortcut: "slope = (y2 - y1) / (x2 - x1)  # Rise over Run",
                imgSrc: "images/ds-14-slope.jpg"
            },
            {
                heading: "Finding Intercept & Fitting Lines with np.polyfit()",
                text: "The <strong>Y-Intercept (<code>b</code>)</strong> is the value of <code>y</code> where the line crosses the vertical axis (when <code>x = 0</code>): <code>b = y₁ - slope * x₁</code>. On real noisy datasets, NumPy computes the exact best-fitting slope and intercept automatically in one call: <code>slope, intercept = np.polyfit(x, y, 1)</code>!",
                shortcut: "slope, intercept = np.polyfit(x, y, 1)  # Degree 1 = Straight Line",
                imgSrc: "images/ds-15-intercept.jpg"
            }
        ]
    },
    {
        id: "chapter6",
        title: "Chapter 6: Data Visualization & Plotting Functions (Matplotlib)",
        topics: [
            {
                heading: "Choosing the Right Chart for Your Data",
                text: "Good visualization reveals patterns that raw tables hide:<br>• <strong>Line Chart:</strong> Trends over time or continuous linear functions (<code>plt.plot(x, y)</code>).<br>• <strong>Scatter Plot:</strong> Relationship between two numerical variables (<code>plt.scatter(x, y)</code>) — essential before regression!<br>• <strong>Bar Chart:</strong> Comparing totals/averages across categories (<code>plt.bar(cats, vals)</code>).<br>• <strong>Histogram &amp; Box Plot:</strong> Seeing data distribution, skewness, and outliers (<code>plt.hist(x)</code>, <code>plt.boxplot(x)</code>).",
                shortcut: "Line = Time/Trend | Scatter = 2 Numbers | Bar = Categories | Hist/Box = Distribution",
                imgSrc: "images/ds-16-chart-types.jpg"
            },
            {
                heading: "Plotting Clean Charts in Matplotlib & Pandas",
                text: "Pandas integrates directly with Matplotlib so you can plot a DataFrame column pair in one line: <code>df.plot(x='Average_Pulse', y='Calorie_Burnage', kind='line')</code>. Always set clear axis limits (<code>plt.ylim(ymin=0)</code>, <code>plt.xlim(xmin=0)</code>), titles, axis labels, and a grid so your chart tells an honest story without distorting scale!",
                shortcut: "df.plot(x='Pulse', y='Calories', kind='scatter'); plt.xlabel('Pulse'); plt.show()",
                imgSrc: "images/ds-17-matplotlib.jpg"
            },
            {
                heading: "Exploratory Data Analysis (EDA) Visual Checklist",
                text: "Before trusting any summary number, always plot your data! Classic statistical demos (like Anscombe's Quartet) prove that four wildly different datasets can share the exact same mean, variance, and correlation—only a scatter plot immediately exposes curves, clusters, or a single bad outlier pulling the entire trendline.",
                shortcut: "Golden Rule of EDA: Always visualize before modeling!",
                imgSrc: "images/ds-18-eda.jpg"
            }
        ]
    },

    // =========================================================================
    // PART B: STATISTICS, CORRELATION, REGRESSION & ML (CHAPTERS 7 - 12)
    // =========================================================================
    {
        id: "chapter7",
        title: "Chapter 7: Descriptive Statistics — Center & Percentiles",
        topics: [
            {
                heading: "Mean, Median & Mode (Measures of Center)",
                text: "• <strong>Mean:</strong> Sum of all values divided by count—sensitive to extreme outliers (one billionaire entering a room jumps the mean salary dramatically!).<br>• <strong>Median:</strong> Exact middle value of sorted data—the <strong>honest typical value</strong> for skewed data like salaries or house prices.<br>• <strong>Mode:</strong> Most frequently occurring value—works on both numbers and categories.",
                shortcut: "Skewed data or outliers? Always report Median alongside Mean!",
                imgSrc: "images/ds-19-center.jpg"
            },
            {
                heading: "Percentiles & Quartiles (Q1, Q2, Q3)",
                text: "The <strong>p-th Percentile</strong> is the value below which <code>p%</code> of observations fall. Example: if the 90th percentile of exam scores is <code>88</code>, then 90% of students scored 88 or below.<br>• <strong>Q1 (25th percentile):</strong> Lower quartile.<br>• <strong>Q2 (50th percentile):</strong> Exact Median.<br>• <strong>Q3 (75th percentile):</strong> Upper quartile.<br>Compute any percentile instantly in NumPy with <code>np.percentile(data, 75)</code>.",
                shortcut: "q1, q2, q3 = np.percentile(data, [25, 50, 75])",
                imgSrc: "images/ds-20-percentiles.jpg"
            },
            {
                heading: "IQR (Interquartile Range) & Outlier Detection",
                text: "The <strong>IQR</strong> measures the spread of the middle 50% of your data: <strong><code>IQR = Q3 - Q1</code></strong>. Data scientists routinely flag potential outliers using Tukey's classic fence rule: any value below <code>Q1 - 1.5 × IQR</code> or above <code>Q3 + 1.5 × IQR</code> deserves inspection!",
                shortcut: "IQR = Q3 - Q1  |  Outlier Fences: [Q1 - 1.5*IQR,  Q3 + 1.5*IQR]",
                imgSrc: "images/ds-21-iqr.jpg"
            }
        ]
    },
    {
        id: "chapter8",
        title: "Chapter 8: Spread — Variance, Standard Deviation & Distributions",
        topics: [
            {
                heading: "Variance (σ² / s²) — Average Squared Deviation",
                text: "Two classes can have the exact same mean score (<code>75</code>), yet one class has every student near 75 while the other ranges from 30 to 100! <strong>Variance</strong> measures how spread out numbers are from the mean by averaging the squared distances: <code>Var = Σ(xᵢ - x̄)² / (n - 1)</code> (for a sample).",
                shortcut: "Sample Variance: np.var(x, ddof=1)  |  df['col'].var() (uses ddof=1 by default)",
                imgSrc: "images/ds-22-variance.jpg"
            },
            {
                heading: "Standard Deviation (σ / s) & Coefficient of Variation",
                text: "Because Variance is in <em>squared units</em> (e.g., rupees²), take its square root to get <strong>Standard Deviation (<code>std = √Variance</code>)</strong>—back in the original units of your data! Remember a crucial Python gotcha: <code>np.std(x)</code> defaults to population (<code>ddof=0</code>), whereas Pandas <code>df['col'].std()</code> defaults to sample (<code>ddof=1</code>). Compare spread across different scales using <strong>Coefficient of Variation</strong>: <code>CV = std / mean</code>.",
                shortcut: "Sample Std Dev: np.std(x, ddof=1) == df['col'].std()  |  CV = std / mean",
                imgSrc: "images/ds-23-std.jpg"
            },
            {
                heading: "Normal Distribution (Bell Curve) & Z-Scores",
                text: "In a symmetric <strong>Normal (Gaussian) Distribution</strong>, the <strong>68–95–99.7 Rule</strong> applies: ~68% of data lies within ±1 std of the mean, ~95% within ±2 std, and ~99.7% within ±3 std. Convert any score into a scale-free <strong>Z-Score</strong>: <code>z = (x - mean) / std</code>—telling you exactly how many standard deviations above or below average a value sits!",
                shortcut: "Z-Score: z = (x - mean) / std  |  |z| > 3 often indicates an extreme outlier",
                imgSrc: "images/ds-24-normal-zscore.jpg"
            }
        ]
    },
    {
        id: "chapter9",
        title: "Chapter 9: Correlation, Correlation Matrix & Causality",
        topics: [
            {
                heading: "Pearson Correlation Coefficient (r)",
                text: "<strong>Correlation (<code>r</code>)</strong> measures the strength and direction of a <strong>linear relationship</strong> between two numerical variables on a fixed scale from <strong><code>-1</code> to <code>+1</code></strong>:<br>• <strong><code>r = +1.0</code>:</strong> Perfect positive linear relationship (as X rises, Y rises together).<br>• <strong><code>r = 0.0</code>:</strong> No linear relationship (warning: a strong U-shaped curved pattern can still have <code>r ≈ 0</code>!).<br>• <strong><code>r = -1.0</code>:</strong> Perfect negative linear relationship (as X rises, Y drops).",
                shortcut: "r near +1 = Strong Positive | r near 0 = No Linear Link | r near -1 = Strong Negative",
                imgSrc: "images/ds-25-correlation.jpg"
            },
            {
                heading: "Correlation Matrix & Heatmap Visualization",
                text: "Calculate the pairwise correlation between EVERY numeric column in your DataFrame in one command: <code>corr_matrix = round(df.corr(numeric_only=True), 2)</code>. The diagonal is always <code>1.0</code> (each variable correlates perfectly with itself). Plotting <code>corr_matrix</code> as a color-coded <strong>Seaborn Heatmap</strong> (<code>sns.heatmap(corr_matrix, annot=True)</code>) instantly spotlights which features strongly predict your target!",
                shortcut: "corr = df.corr(numeric_only=True).round(2)  # Pairwise correlation matrix",
                imgSrc: "images/ds-26-corr-matrix.jpg"
            },
            {
                heading: "Correlation Does NOT Imply Causation!",
                text: "One of the most famous traps in Data Science: two variables moving together does NOT prove one causes the other! Classic example: <strong>ice cream sales and drowning incidents</strong> show a strong positive correlation—NOT because ice cream causes drowning, but because a hidden third <strong>Confounding Variable (Hot Summer Weather)</strong> drives both! Proving true causation requires controlled <strong>A/B Testing (Randomized Experiments)</strong>.",
                shortcut: "Watch out for Confounding Variables! Correlation = pattern; Causation = proven effect.",
                imgSrc: "images/ds-27-causality.jpg"
            }
        ]
    },
    {
        id: "chapter10",
        title: "Chapter 10: Linear Regression & Reading OLS Tables",
        topics: [
            {
                heading: "How Simple Linear Regression Works (OLS)",
                text: "<strong>Linear Regression</strong> finds the single best-fitting straight line <code>ŷ = a·x + b</code> through your scatter points to predict a continuous target (like house price, monthly sales, or calorie burn). <strong>Ordinary Least Squares (OLS)</strong> picks the slope <code>a</code> and intercept <code>b</code> that minimize the sum of squared vertical errors (<strong>residuals</strong>: <code>y - ŷ</code>) between actual points and the line.",
                shortcut: "OLS minimizes Sum of Squared Residuals: Σ (y_actual - y_predicted)²",
                imgSrc: "images/ds-28-linreg.jpg"
            },
            {
                heading: "Fitting OLS Models with SciPy & Statsmodels",
                text: "• <strong>Quick SciPy Fit:</strong> <code>slope, intercept, r, p, std_err = stats.linregress(x, y)</code> gives the line, correlation <code>r</code>, and <code>p</code>-value in one call.<br>• <strong>Full Statistical Table (<code>statsmodels</code>):</strong> <code>model = smf.ols('Calorie_Burnage ~ Average_Pulse', data=df).fit()</code> followed by <code>print(model.summary())</code> produces the industry-standard 3-part <strong>OLS Regression Table</strong>!",
                shortcut: "import statsmodels.formula.api as smf; results = smf.ols('Y ~ X', data=df).fit()",
                imgSrc: "images/ds-29-ols-table.jpg"
            },
            {
                heading: "Decoding the Regression Info Section",
                text: "The top section of the OLS Regression Table summarizes the experiment setup:<br>• <strong>Dep. Variable:</strong> The target you are predicting (<code>Y</code>).<br>• <strong>Model / Method:</strong> OLS (Least Squares).<br>• <strong>No. Observations:</strong> Total cleaned rows used.<br>• <strong>R-squared &amp; Adj. R-squared:</strong> How much variation in <code>Y</code> the model explains.",
                shortcut: "Check No. Observations + R-squared + Adj. R-squared at the top of model.summary()",
                imgSrc: "images/ds-30-reg-info.jpg"
            }
        ]
    },
    {
        id: "chapter11",
        title: "Chapter 11: Regression Coefficients, P-Value & R-Squared",
        topics: [
            {
                heading: "Interpreting Coefficients (coef) & Standard Error",
                text: "The middle table lists each predictor's <strong><code>coef</code></strong> (weight):<br>• <strong>Intercept:</strong> Predicted value of <code>Y</code> when <code>X = 0</code>.<br>• <strong>Feature Slope (e.g., <code>Duration</code>):</strong> Expected change in <code>Y</code> for every <strong>+1 unit increase</strong> in <code>X</code> (holding all other features constant).<br>• <strong><code>std err</code> &amp; <code>t</code>:</strong> Smaller standard error (relative to <code>coef</code>) gives a larger <code>|t|</code> statistic, meaning a more reliable estimate.",
                shortcut: "Predicted Y = Intercept + (Slope * X)  |  t-stat = coef / std_err",
                imgSrc: "images/ds-31-coefficients.jpg"
            },
            {
                heading: "Hypothesis Testing & P-Value (P > |t|)",
                text: "Every predictor tests a <strong>Null Hypothesis (H₀)</strong> claiming its true slope is <code>0</code> (meaning X has NO real relationship with Y). The <strong>P-Value</strong> tells you the probability of seeing your data by pure random chance if H₀ were true:<br>• <strong><code>P &lt; 0.05</code> (Statistically Significant):</strong> Reject H₀ — strong evidence that X genuinely predicts Y!<br>• <strong><code>P ≥ 0.05</code> (Not Significant):</strong> Cannot reject H₀ — the observed slope could just be random noise.",
                shortcut: "Rule of Thumb (α = 0.05): P < 0.05 -> Significant predictor | P >= 0.05 -> Likely noise",
                imgSrc: "images/ds-32-pvalue.jpg"
            },
            {
                heading: "Model Fit: R-Squared (R²), MAE & RMSE",
                text: "• <strong>R-Squared (<code>R²</code>, from 0 to 1):</strong> Percentage of variance in <code>Y</code> explained by the model. An <code>R² = 0.85</code> means 85% of the variation in <code>Y</code> is explained by your feature(s), while <code>R² = 0.02</code> means the line barely beats guessing the mean!<br>• <strong>Adjusted R²:</strong> Penalizes useless extra columns in multiple regression.<br>• <strong>MAE &amp; RMSE:</strong> Measure average prediction error directly in real units (e.g., ±₹250 or ±18 calories)—always lower is better!",
                shortcut: "R² closer to 1.0 = Stronger fit | Lower MAE & RMSE = More accurate predictions",
                imgSrc: "images/ds-33-rsquared.jpg"
            }
        ]
    },
    {
        id: "chapter12",
        title: "Chapter 12: Multiple Regression, Train/Test Split & ML Case Study",
        topics: [
            {
                heading: "Multiple Linear Regression (2+ Predictors)",
                text: "Real outcomes rarely depend on just ONE feature! In <strong>Multiple Linear Regression</strong>, we combine multiple explanatory variables: <code>ŷ = b + a₁·Duration + a₂·Average_Pulse</code>. In <code>statsmodels</code>, simply add variables with <code>+</code>: <code>smf.ols('Calorie_Burnage ~ Average_Pulse + Duration', data=df).fit()</code>. Watch <strong>Adjusted R²</strong> and each variable's individual <strong>P-value</strong> to drop unhelpful columns.",
                shortcut: "smf.ols('Calorie_Burnage ~ Average_Pulse + Duration', data=df).fit()",
                imgSrc: "images/ds-34-multireg.jpg"
            },
            {
                heading: "Train/Test Split, Overfitting & Scikit-Learn Pipeline",
                text: "Never grade a model solely on the exact data it memorized! Split your dataset into a <strong>Training Set (80%)</strong> to learn parameters and an unseen <strong>Test Set (20%)</strong> to evaluate real-world generalization using <code>train_test_split(X, y, test_size=0.2, random_state=42)</code>:<br>• <strong>Underfitting:</strong> Model is too simple (poor score on both train and test).<br>• <strong>Overfitting:</strong> Model memorizes noise (99% on train, terrible on test!).",
                shortcut: "X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)",
                imgSrc: "images/ds-35-train-test.jpg"
            },
            {
                heading: "End-to-End Regression vs Classification Roadmap",
                text: "• <strong>Supervised — Regression:</strong> Predict continuous numbers (house price, revenue, calories) → Linear Regression, Random Forest Regressor.<br>• <strong>Supervised — Classification:</strong> Predict discrete categories (Spam/Not Spam, Pass/Fail, Churn Yes/No) → Logistic Regression, Decision Trees, evaluated with <strong>Accuracy, Precision, Recall &amp; F1-Score</strong>.<br>• <strong>Unsupervised — Clustering:</strong> Discover hidden customer segments with zero labels → <strong>K-Means Clustering</strong>.",
                shortcut: "Number -> Regression (R²/RMSE) | Category -> Classification (F1) | Groups -> Clustering (K-Means)",
                imgSrc: "images/ds-36-ml-roadmap.jpg"
            }
        ]
    },
    {
        id: "chapter13",
        title: "Chapter 13: Deep Mode (Interactive Data Science Labs)",
        isDeepMode: true,
        topics: [
            {
                heading: "Interactive Step-by-Step Data Science Course (8 Modules • 40 Labs)",
                text: "Hands-on Python Data Science labs with exact console outputs, statistical dry runs, and coding challenges covering Data Tables & Types, Python/NumPy Vectorization, Pandas DataFrames & CSV Inspection, Data Cleaning (dropna, fillna, to_numeric, outliers), Linear Functions, Slope/Intercept & Matplotlib Charts, Descriptive Statistics (Mean/Median/Percentiles/IQR, Variance, Sample vs Population Std Dev, Z-Scores), Pearson Correlation, Correlation Matrix & Confounding Variables, OLS Linear Regression, Reading Regression Tables (Coefficients, P-Value, R-Squared), Multiple Regression, Train/Test Split, and Scikit-Learn ML Case Study.",
                shortcut: "pd.read_csv() | df.dropna() | df.corr() | smf.ols('Y ~ X', data=df).fit() | train_test_split()",
                imgSrc: "images/ds-01-intro.jpg"
            }
        ]
    }
];
