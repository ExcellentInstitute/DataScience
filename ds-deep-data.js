// ds-deep-data.js
// Excellent Institute - Interactive Data Science Deep Mode (8 Modules • 40 Labs)

const dsDeepData = [
    // =========================================================================
    // MODULE 1: DATA FOUNDATIONS, PYTHON & NUMPY (LESSONS 1 - 5)
    // =========================================================================
    {
        moduleTitle: "1. Data Foundations, Python & NumPy",
        track: "FOUNDATION",
        lessons: [
            {
                id: "ds_what_is_data",
                title: "What is Data? Observations, Variables & Data Tables",
                track: "FOUNDATION",
                intro: "Every structured dataset is a table made of <strong>Observations (rows)</strong> and <strong>Variables (columns)</strong>. Understanding whether each column is numerical or categorical determines every chart and statistical test you choose later.",
                analogy: "Think of a class attendance register: each horizontal row is one student (an <strong>Observation</strong>), and each vertical column like Roll No, Name, or Marks is one <strong>Variable</strong>.",
                sections: [
                    {
                        heading: "Structured Health Tracker Dataset",
                        table: {
                            headers: ["Duration (min)", "Average_Pulse (bpm)", "Calorie_Burnage", "Intensity (Category)"],
                            rows: [
                                ["30", "80", "240", "Low"],
                                ["45", "90", "260", "Medium"],
                                ["60", "110", "300", "High"]
                            ]
                        },
                        codeTitle: "table_intro.py",
                        code: `records = [
    {"Duration": 30, "Average_Pulse": 80,  "Calorie_Burnage": 240},
    {"Duration": 45, "Average_Pulse": 90,  "Calorie_Burnage": 260},
    {"Duration": 60, "Average_Pulse": 110, "Calorie_Burnage": 300},
]

print("Observations (rows):", len(records))
print("Variables (columns):", list(records[0].keys()))`,
                        output: `Observations (rows): 3
Variables (columns): ['Duration', 'Average_Pulse', 'Calorie_Burnage']`,
                        dryRun: "• <code>Duration</code>, <code>Average_Pulse</code>, and <code>Calorie_Burnage</code> are <strong>numerical variables</strong>.<br>• <code>Intensity</code> (Low/Medium/High) is an <strong>ordinal categorical variable</strong>."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "In a structured Data Science table, what does each single ROW represent?",
                    options: [
                        "A Variable (Feature)",
                        "An Observation (Record)",
                        "A Library",
                        "A Correlation Matrix"
                    ],
                    correctIndex: 1,
                    explanation: "Each row is one observation/record (e.g., one workout session), while each column is one variable/feature."
                }
            },
            {
                id: "ds_python_functions",
                title: "Core Data Functions: min(), max() & Mean",
                track: "FOUNDATION",
                intro: "Python's built-in functions <code>min()</code>, <code>max()</code>, <code>sum()</code>, and <code>len()</code> let you instantly inspect the range and average of any list of measurements.",
                sections: [
                    {
                        heading: "Summarizing Average Pulse Readings",
                        codeTitle: "basic_functions.py",
                        code: `average_pulse = [80, 85, 90, 95, 100, 105, 110, 115, 120, 125]

lowest  = min(average_pulse)
highest = max(average_pulse)
mean_val = sum(average_pulse) / len(average_pulse)

print("Count  :", len(average_pulse))
print("Min    :", lowest)
print("Max    :", highest)
print("Average:", mean_val)`,
                        output: `Count  : 10
Min    : 80
Max    : 125
Average: 102.5`,
                        dryRun: "Total of all 10 pulse readings is <code>1025</code>. Dividing by <code>len(average_pulse) == 10</code> gives the arithmetic mean <code>102.5</code> bpm."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Find the highest and lowest values in list calories using Python built-in functions:",
                    template: `top = ___0___(calories)
low = ___1___(calories)`,
                    answers: ["max", "min"],
                    hint: "3-letter built-in Python functions: max and min."
                }
            },
            {
                id: "ds_numpy_arrays",
                title: "NumPy Arrays & Vectorized Arithmetic",
                track: "FOUNDATION",
                intro: "Standard Python lists cannot multiply every number at once (<code>[100, 200] * 2</code> repeats the list instead of doubling the numbers!). <strong>NumPy arrays</strong> run fast vectorized math across millions of numbers in one line.",
                sections: [
                    {
                        heading: "Applying 18% GST to All Prices Instantly",
                        codeTitle: "numpy_vectorized.py",
                        code: `import numpy as np

prices = np.array([100, 250, 500])
with_gst = prices * 1.18

print("Base Prices :", prices)
print("With 18% GST:", with_gst)
print("Grand Total :", np.sum(with_gst))`,
                        output: `Base Prices : [100 250 500]
With 18% GST: [118. 295. 590.]
Grand Total : 1003.0`,
                        dryRun: "Multiplying a NumPy array by scalar <code>1.18</code> broadcasts the multiplication across every element simultaneously—no slow Python <code>for</code> loop needed!",
                        tip: "Always import NumPy with the universal industry alias <code>import numpy as np</code>."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Import NumPy as np and convert list [10, 20, 30] into a NumPy array:",
                    template: `import numpy as ___0___
arr = np.___1___([10, 20, 30])`,
                    answers: ["np", "array"],
                    hint: "Standard alias is np; constructor function is np.array()."
                }
            },
            {
                id: "ds_numpy_indexing",
                title: "NumPy Indexing, Slicing & Boolean Filtering",
                track: "FOUNDATION",
                intro: "Data Scientists constantly filter numbers that meet a condition (like scores above 80 or pulse above 100). NumPy's <strong>boolean masking</strong> makes filtering effortless.",
                sections: [
                    {
                        heading: "Filtering High Scores with a Boolean Mask",
                        codeTitle: "numpy_filter.py",
                        code: `import numpy as np

scores = np.array([62, 88, 74, 95, 81])

mask = scores >= 80
top_scores = scores[mask]

print("Mask       :", mask)
print("Scores >=80:", top_scores)
print("Count      :", len(top_scores))`,
                        output: `Mask       : [False  True False  True  True]
Scores >=80: [88 95 81]
Count      : 3`,
                        dryRun: "<code>scores >= 80</code> builds an array of <code>True</code>/<code>False</code> flags; passing that mask inside <code>scores[...]</code> keeps only the <code>True</code> elements!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Filter NumPy array temps to keep only readings strictly greater than 35:",
                    template: `hot_days = temps[temps ___0___ 35]`,
                    answers: [">"],
                    hint: "Strictly greater-than comparison symbol."
                }
            },
            {
                id: "ds_numpy_stats_basics",
                title: "Mean vs Median in NumPy (Why Outliers Matter!)",
                track: "FOUNDATION",
                intro: "<code>np.mean()</code> gives the arithmetic average, whereas <code>np.median()</code> gives the middle value. When one extreme outlier enters your dataset, the mean shifts wildly while the median stays honest!",
                sections: [
                    {
                        heading: "Comparing Mean & Median on Skewed Salaries",
                        codeTitle: "mean_vs_median.py",
                        code: `import numpy as np

salaries = np.array([30000, 35000, 40000, 45000, 350000])

print("Mean Salary  : Rs.", np.mean(salaries))
print("Median Salary: Rs.", np.median(salaries))`,
                        output: `Mean Salary  : Rs. 100000.0
Median Salary: Rs. 40000.0`,
                        dryRun: "Four out of five people earn ₹30k–₹45k, yet one executive earning ₹3,50,000 pulls the <strong>Mean</strong> up to ₹1,00,000! The <strong>Median (₹40,000)</strong> reflects the typical employee accurately."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "A neighborhood has 9 modest houses and 1 luxury palace worth ₹50 Crore. Which metric best represents a typical house price?",
                    options: ["Mean", "Median", "Max", "Range"],
                    correctIndex: 1,
                    explanation: "Median is robust against extreme outliers, whereas the Mean gets heavily pulled upward by the single luxury palace."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 2: PANDAS DATAFRAMES & EXPLORATION (LESSONS 6 - 10)
    // =========================================================================
    {
        moduleTitle: "2. Pandas DataFrames & Exploration",
        track: "FOUNDATION",
        lessons: [
            {
                id: "ds_pandas_dataframe",
                title: "Creating a Pandas DataFrame & Checking .shape",
                track: "FOUNDATION",
                intro: "A <strong>Pandas DataFrame</strong> is a labeled 2D table—the core workspace of Python Data Science. Use <code>df.shape</code> to inspect <code>(rows, columns)</code> instantly.",
                sections: [
                    {
                        heading: "Building a DataFrame from a Python Dictionary",
                        codeTitle: "dataframe_basics.py",
                        code: `import pandas as pd

d = {
    'col1': [1, 2, 3, 4],
    'col2': [4, 5, 6, 7],
    'col3': [7, 8, 9, 10]
}
df = pd.DataFrame(data=d)

print(df)
print("Shape   :", df.shape)
print("Rows    :", df.shape[0], "| Columns:", df.shape[1])`,
                        output: `   col1  col2  col3
0     1     4     7
1     2     5     8
2     3     6     9
3     4     7    10
Shape   : (4, 3)
Rows    : 4 | Columns: 3`,
                        dryRun: "Each dictionary key becomes a column header, and each list supplies that column's values. Notice Pandas automatically adds a 0-based row index (<code>0, 1, 2, 3</code>) on the left."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Create a Pandas DataFrame from dict d and inspect its (rows, columns) tuple:",
                    template: `df = pd.___0___(d)
dims = df.___1___`,
                    answers: ["DataFrame", "shape"],
                    hint: "PascalCase class DataFrame; attribute .shape (no parentheses!)."
                }
            },
            {
                id: "ds_read_csv_inspect",
                title: "Loading CSV Data (pd.read_csv) & Quick Inspection",
                track: "FOUNDATION",
                intro: "CSV (Comma-Separated Values) is the universal format for tabular data. Load any CSV with <code>pd.read_csv()</code> and immediately inspect it with <code>.head()</code>, <code>.info()</code>, and <code>.describe()</code>.",
                sections: [
                    {
                        heading: "Loading & Summarizing Health Tracker CSV",
                        codeTitle: "inspect_csv.py",
                        code: `import pandas as pd

# Load CSV where row 0 contains column headers
df = pd.read_csv("health_data.csv", header=0, sep=",")

print(df.head(3))
print("\\nColumn Averages:")
print(df.mean(numeric_only=True))`,
                        output: `   Duration  Average_Pulse  Calorie_Burnage
0        30             80              240
1        30             85              250
2        45             90              260

Column Averages:
Duration            35.0
Average_Pulse       85.0
Calorie_Burnage    250.0
dtype: float64`,
                        dryRun: "In real notebooks, always run <code>df.info()</code> right after loading to spot missing counts and check whether numeric columns accidentally loaded as <code>object</code> text!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Load 'sales.csv' into a DataFrame and print summary statistics (count, mean, std, min, percentiles, max):",
                    template: `df = pd.___0___("sales.csv")
print(df.___1___())`,
                    answers: ["read_csv", "describe"],
                    hint: "Functions: read_csv and describe."
                }
            },
            {
                id: "ds_select_filter",
                title: "Selecting Columns & Filtering Rows in Pandas",
                track: "FOUNDATION",
                intro: "Extract the exact subset of data you care about using single brackets for one Series, double brackets for multiple columns, and <code>&amp;</code> / <code>|</code> for multi-condition row filters!",
                sections: [
                    {
                        heading: "Multi-Condition Filtering (Always Wrap Each Condition in Parentheses!)",
                        codeTitle: "filter_rows.py",
                        code: `import pandas as pd

df = pd.DataFrame({
    "Name":  ["Aarav", "Priya", "Rohan", "Sneha"],
    "City":  ["Cuttack", "Bhubaneswar", "Puri", "Bhubaneswar"],
    "Marks": [88, 94, 72, 91]
})

top_bbsr = df[(df["Marks"] >= 85) & (df["City"] == "Bhubaneswar")]
print(top_bbsr[["Name", "Marks"]])`,
                        output: `    Name  Marks
1  Priya     94
3  Sneha     91`,
                        dryRun: "In Pandas, combine conditions with <strong><code>&amp;</code></strong> (AND) and <strong><code>|</code></strong> (OR)—NOT Python's <code>and</code>/<code>or</code>—and always wrap each comparison in <code>( )</code>!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Which Pandas expression correctly filters rows where Duration >= 45 AND Calories > 250?",
                    options: [
                        "df[df['Duration'] >= 45 and df['Calories'] > 250]",
                        "df[(df['Duration'] >= 45) & (df['Calories'] > 250)]",
                        "df.filter('Duration >= 45 && Calories > 250')",
                        "df[Duration >= 45 & Calories > 250]"
                    ],
                    correctIndex: 1,
                    explanation: "Pandas requires bitwise & (not 'and') with each boolean condition wrapped in parentheses."
                }
            },
            {
                id: "ds_derived_cols_sort",
                title: "Feature Engineering (New Columns) & Sorting",
                track: "FOUNDATION",
                intro: "<strong>Feature Engineering</strong> creates meaningful new columns from existing ones (like <code>Total = Qty * Price</code> or <code>Calories_Per_Min</code>)—often improving model accuracy more than switching algorithms!",
                sections: [
                    {
                        heading: "Computing Revenue & Ranking Top Orders",
                        codeTitle: "feature_sort.py",
                        code: `import pandas as pd

orders = pd.DataFrame({
    "Item":  ["Item A", "Item B", "Item C"],
    "Qty":   [2, 5, 1],
    "Price": [500, 120, 850]
})

orders["Total"] = orders["Qty"] * orders["Price"]
ranked = orders.sort_values(by="Total", ascending=False)
print(ranked)`,
                        output: `     Item  Qty  Price  Total
0  Item A    2    500   1000
2  Item C    1    850    850
1  Item B    5    120    600`,
                        dryRun: "Vectorized column math creates <code>Total</code> across all rows simultaneously, then <code>sort_values(..., ascending=False)</code> ranks highest-value orders at the top."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Sort DataFrame df by column 'Marks' from highest to lowest:",
                    template: `top = df.___0___(by="Marks", ascending=___1___)`,
                    answers: ["sort_values", "False"],
                    hint: "Method is sort_values; descending order uses ascending=False."
                }
            },
            {
                id: "ds_groupby_agg",
                title: "Grouping & Aggregating Insights with groupby()",
                track: "FOUNDATION",
                intro: "Just like SQL's <code>GROUP BY</code>, Pandas <code>df.groupby()</code> splits your table by category, computes metrics (sum, mean, count), and combines the results into a crisp summary table!",
                sections: [
                    {
                        heading: "City-Wise Sales Totals & Averages",
                        codeTitle: "groupby_demo.py",
                        code: `import pandas as pd

sales = pd.DataFrame({
    "City":   ["Bhubaneswar", "Cuttack", "Bhubaneswar", "Cuttack"],
    "Amount": [500, 400, 700, 600]
})

summary = sales.groupby("City")["Amount"].agg(["sum", "mean", "count"])
print(summary)`,
                        output: `              sum   mean  count
City                           
Bhubaneswar  1200  600.0      2
Cuttack      1000  500.0      2`,
                        dryRun: "Passing a list of metric names to <code>.agg(['sum', 'mean', 'count'])</code> computes multiple summary columns in a single clean pass!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Calculate the average 'Marks' for each 'Batch' in DataFrame students:",
                    template: `avg_by_batch = students.___0___("Batch")["Marks"].___1___()`,
                    answers: ["groupby", "mean"],
                    hint: "groupby splits by Batch; mean computes the average."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 3: DATA PREPARATION & CLEANING (LESSONS 11 - 15)
    // =========================================================================
    {
        moduleTitle: "3. Data Preparation & Cleaning",
        track: "FOUNDATION",
        lessons: [
            {
                id: "ds_missing_detect",
                title: "Auditing Missing Values (NaN) with isna().sum()",
                track: "FOUNDATION",
                intro: "Missing values appear as <code>NaN</code> (Not a Number) in Pandas. Before deciding whether to drop or fill them, always count exactly how many blanks exist in each column!",
                sections: [
                    {
                        heading: "Counting Missing Cells Column-by-Column",
                        codeTitle: "audit_missing.py",
                        code: `import pandas as pd
import numpy as np

df = pd.DataFrame({
    "Duration": [30, 45, 60, 45],
    "Pulse":    [80, np.nan, 110, 95],
    "Calories": [240, np.nan, 320, np.nan]
})

print("Missing values per column:")
print(df.isna().sum())`,
                        output: `Missing values per column:
Duration    0
Pulse       1
Calories    2
dtype: int64`,
                        dryRun: "<code>df.isna()</code> returns a grid of <code>True</code> (1) and <code>False</code> (0); calling <code>.sum()</code> totals the <code>True</code> count down each column!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Count the total missing values in every column of DataFrame df:",
                    template: `missing = df.___0___().___1___()`,
                    answers: ["isna", "sum"],
                    hint: "isna() flags missing cells (isnull() also works); sum() counts them."
                }
            },
            {
                id: "ds_dropna_vs_fillna",
                title: "Cleaning Blanks: dropna() vs Median fillna()",
                track: "FOUNDATION",
                intro: "You have two primary strategies for missing values: <strong>drop</strong> incomplete rows (<code>dropna()</code>) when very few rows are affected, or <strong>impute</strong> blanks (<code>fillna()</code>) using the median/mean to preserve sample size!",
                sections: [
                    {
                        heading: "Comparing Row Removal vs Median Imputation",
                        codeTitle: "clean_missing.py",
                        code: `import pandas as pd
import numpy as np

df = pd.DataFrame({"Calories": [240, np.nan, 280, 300, 260]})

dropped = df.dropna()
med = df["Calories"].median()   # Median of [240, 260, 280, 300] = 270.0
filled = df["Calories"].fillna(med)

print("Rows after dropna():", len(dropped))
print("Median used        :", med)
print("Filled values      :", filled.tolist())`,
                        output: `Rows after dropna(): 4
Median used        : 270.0
Filled values      : [240.0, 270.0, 280.0, 300.0, 260.0]`,
                        dryRun: "Notice <code>df.dropna()</code> returns a new cleaned DataFrame without modifying the original unless you assign it back (<code>df = df.dropna()</code>). Using <code>median()</code> for imputation protects against outliers!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Fill missing values in df['Pulse'] using that column's median:",
                    template: `df["Pulse"] = df["Pulse"].___0___(df["Pulse"].___1___())`,
                    answers: ["fillna", "median"],
                    hint: "fillna replaces NaN; median computes the middle value."
                }
            },
            {
                id: "ds_fix_dtypes",
                title: "Fixing Dirty Numeric Columns (pd.to_numeric & astype)",
                track: "FOUNDATION",
                intro: "A single typo like <code>'N/A'</code> or <code>'9000*'</code> inside a CSV column forces Pandas to store the entire column as <code>object</code> text—breaking math functions! Convert safely with <code>pd.to_numeric(..., errors='coerce')</code>.",
                sections: [
                    {
                        heading: "Converting String Numbers & Handling Bad Text Safely",
                        codeTitle: "fix_dtypes.py",
                        code: `import pandas as pd

df = pd.DataFrame({"Pulse": ["80", "85", "N/A", "95"]})
print("Original dtype:", df["Pulse"].dtype)

# errors='coerce' turns unparseable text ('N/A') into NaN cleanly!
df["Pulse"] = pd.to_numeric(df["Pulse"], errors="coerce")

print("Fixed dtype   :", df["Pulse"].dtype)
print("Values        :", df["Pulse"].tolist())
print("Clean Mean    :", round(df["Pulse"].mean(), 2))`,
                        output: `Original dtype: object
Fixed dtype   : float64
Values        : [80.0, 85.0, nan, 95.0]
Clean Mean    : 86.67`,
                        dryRun: "If you tried <code>df['Pulse'].astype(float)</code> directly on <code>'N/A'</code>, Python would crash with <code>ValueError</code>! Using <code>pd.to_numeric(..., errors='coerce')</code> gracefully converts bad text into <code>NaN</code> so you can drop or impute it."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Convert dirty string column df['Fee'] to numbers, turning invalid strings into NaN:",
                    template: `df["Fee"] = pd.___0___(df["Fee"], errors="___1___")`,
                    answers: ["to_numeric", "coerce"],
                    hint: "Function is to_numeric; error mode is 'coerce'."
                }
            },
            {
                id: "ds_duplicates_text",
                title: "Removing Duplicate Rows & Standardizing Text",
                track: "FOUNDATION",
                intro: "Inconsistent capitalization and stray spaces (<code>' puri '</code> vs <code>'Puri'</code>) split identical categories into fake separate groups and hide duplicate records!",
                sections: [
                    {
                        heading: "Normalizing Text Before Dropping Duplicates",
                        codeTitle: "clean_text_dups.py",
                        code: `import pandas as pd

df = pd.DataFrame({
    "City":  [" puri ", "Puri", "Bhubaneswar"],
    "Sales": [500, 500, 800]
})

df["City"] = df["City"].str.strip().str.title()
df = df.drop_duplicates()

print(df)`,
                        output: `          City  Sales
0         Puri    500
2  Bhubaneswar    800`,
                        dryRun: "Always standardize text (<code>.str.strip()</code> to remove whitespace, <code>.str.title()</code> or <code>.str.lower()</code> to unify case) <strong>before</strong> running <code>drop_duplicates()</code> or <code>groupby()</code>!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Remove duplicate rows from DataFrame df:",
                    template: `df = df.___0___()`,
                    answers: ["drop_duplicates"],
                    hint: "Pandas method with an underscore: drop_duplicates."
                }
            },
            {
                id: "ds_clean_outliers",
                title: "Catching & Removing Impossible Values / Outliers",
                track: "FOUNDATION",
                intro: "Domain sanity checks catch silent errors that <code>isna()</code> misses—like a human heart rate logged as <code>900</code> bpm instead of <code>90</code> bpm due to a typo!",
                sections: [
                    {
                        heading: "Domain Bounds Filtering & Impact on Average",
                        codeTitle: "clean_outliers.py",
                        code: `import pandas as pd

df = pd.DataFrame({"Average_Pulse": [80, 85, 90, 95, 900]})

print("Mean BEFORE cleaning:", df["Average_Pulse"].mean())

# Human resting/workout pulse sits realistically between 40 and 220 bpm
clean_df = df[(df["Average_Pulse"] >= 40) & (df["Average_Pulse"] <= 220)]
print("Mean AFTER cleaning :", clean_df["Average_Pulse"].mean())`,
                        output: `Mean BEFORE cleaning: 250.0
Mean AFTER cleaning : 87.5`,
                        dryRun: "One single typo (<code>900</code>) inflated the mean from <code>87.5</code> to an impossible <code>250.0</code>! Always inspect <code>min</code> and <code>max</code> in <code>df.describe()</code> before trusting averages."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "A dataset of adult ages shows min = -5 and max = 62 in df.describe(). What should you do first?",
                    options: [
                        "Train a Linear Regression immediately",
                        "Inspect and clean/remove the impossible negative age (-5)",
                        "Multiply every age by -1",
                        "Ignore it because the max is normal"
                    ],
                    correctIndex: 1,
                    explanation: "Negative age is an impossible data-entry error that will corrupt averages, standard deviations, and predictive models."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 4: DS MATH — LINEAR FUNCTIONS & VISUALIZATION (LESSONS 16 - 20)
    // =========================================================================
    {
        moduleTitle: "4. Linear Math & Data Visualization",
        track: "MATH_VIZ",
        lessons: [
            {
                id: "ds_linear_function",
                title: "Linear Functions: f(x) = a·x + b",
                track: "MATH_VIZ",
                intro: "Linear functions are the mathematical engine behind Linear Regression. Given slope <code>a</code> and intercept <code>b</code>, the equation <code>y = a·x + b</code> predicts an output <code>y</code> for any new input <code>x</code>!",
                sections: [
                    {
                        heading: "Predicting Calorie Burnage from Average Pulse",
                        codeTitle: "linear_function.py",
                        code: `def predict_calories(avg_pulse):
    # f(x) = 2 * x + 80
    return 2 * avg_pulse + 80

for pulse in [80, 100, 135]:
    print(f"Pulse {pulse} bpm -> Predicted Calories: {predict_calories(pulse)}")`,
                        output: `Pulse 80 bpm -> Predicted Calories: 240
Pulse 100 bpm -> Predicted Calories: 280
Pulse 135 bpm -> Predicted Calories: 350`,
                        dryRun: "Every <strong>+1 bpm</strong> increase in <code>Average_Pulse</code> adds <strong>+2 calories</strong> (the slope <code>a = 2</code>), starting from a baseline intercept of <code>b = 80</code>."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Given f(x) = 2 * x + 80, write the Python return expression to predict y for input x:",
                    template: `def predict(x):
    return ___0___ * x + ___1___`,
                    answers: ["2", "80"],
                    hint: "Slope is 2, intercept is 80."
                }
            },
            {
                id: "ds_slope_intercept",
                title: "Calculating Slope & Intercept from Two Points",
                track: "MATH_VIZ",
                intro: "Given any two points <code>(x₁, y₁)</code> and <code>(x₂, y₂)</code> on a straight line, you can compute the exact <strong>Slope</strong> (rise over run) and <strong>Y-Intercept</strong> algebraically!",
                sections: [
                    {
                        heading: "Computing Slope & Intercept in Python",
                        codeTitle: "slope_intercept.py",
                        code: `def get_slope_intercept(x1, y1, x2, y2):
    slope = (y2 - y1) / (x2 - x1)
    intercept = y1 - slope * x1
    return slope, intercept

a, b = get_slope_intercept(80, 240, 90, 260)
print(f"Slope (a)     = {a}")
print(f"Intercept (b) = {b}")
print(f"Equation      : y = {a}*x + {b}")`,
                        output: `Slope (a)     = 2.0
Intercept (b) = 80.0
Equation      : y = 2.0*x + 80.0`,
                        dryRun: "<code>(260 - 240) / (90 - 80) = 20 / 10 = 2.0</code>. Plugging point <code>(80, 240)</code> back into <code>b = y₁ - a·x₁</code> gives <code>240 - 160 = 80.0</code>!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "What is the slope of the straight line passing through (10, 50) and (20, 80)?",
                    options: ["2.0", "3.0", "5.0", "30.0"],
                    correctIndex: 1,
                    explanation: "Slope = (80 - 50) / (20 - 10) = 30 / 10 = 3.0."
                }
            },
            {
                id: "ds_np_polyfit",
                title: "Fitting Slope & Intercept Automatically with np.polyfit()",
                track: "MATH_VIZ",
                intro: "When you have dozens or thousands of data points, don't compute slope by hand—<code>np.polyfit(x, y, 1)</code> fits the optimal degree-1 straight line in one line of NumPy!",
                sections: [
                    {
                        heading: "Automatic Line Fitting & New Prediction",
                        codeTitle: "polyfit_demo.py",
                        code: `import numpy as np

x = np.array([80, 90, 100, 110, 120])
y = np.array([240, 260, 280, 300, 320])

slope, intercept = np.polyfit(x, y, 1)
pred_125 = slope * 125 + intercept

print(f"Slope     : {slope:.2f}")
print(f"Intercept : {intercept:.2f}")
print(f"At x = 125: {pred_125:.1f}")`,
                        output: `Slope     : 2.00
Intercept : 80.00
At x = 125: 330.0`,
                        dryRun: "The third argument <code>1</code> tells <code>np.polyfit</code> to fit a 1st-degree polynomial (<code>a·x + b</code>). Passing <code>2</code> fits a quadratic curve (<code>a·x² + b·x + c</code>)!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Use NumPy to fit a straight line (degree 1) to arrays x and y:",
                    template: `slope, intercept = np.___0___(x, y, ___1___)`,
                    answers: ["polyfit", "1"],
                    hint: "Function is polyfit; degree 1 means linear."
                }
            },
            {
                id: "ds_matplotlib_line_scatter",
                title: "Plotting Linear Functions & Scatter Plots (Matplotlib)",
                track: "MATH_VIZ",
                intro: "Plotting your data with <strong>Matplotlib</strong> instantly shows whether two variables move linearly, curve, cluster, or contain suspicious outliers—always plot with honest axes starting at zero when appropriate!",
                sections: [
                    {
                        heading: "Plotting Calorie Burnage vs Average Pulse",
                        codeTitle: "plot_linear.py",
                        code: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.DataFrame({
    "Average_Pulse":   [80, 85, 90, 95, 100, 105, 110, 115, 120, 125],
    "Calorie_Burnage": [240, 250, 260, 270, 280, 290, 300, 310, 320, 330]
})

df.plot(x="Average_Pulse", y="Calorie_Burnage", kind="line", marker="o")
plt.title("Calorie Burnage vs Average Pulse")
plt.xlabel("Average Pulse (bpm)")
plt.ylabel("Calorie Burnage")
plt.ylim(ymin=0, ymax=400)
plt.xlim(xmin=60, xmax=140)
plt.grid(True)
plt.savefig("pulse_calories.png")
print("Saved line chart: pulse_calories.png (10 points plotted)")`,
                        output: `Saved line chart: pulse_calories.png (10 points plotted)`,
                        dryRun: "Swap <code>kind='line'</code> for <code>kind='scatter'</code> whenever exploring raw noisy measurements before fitting a regression line!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Create a scatter plot of arrays x and y and set the horizontal axis label using Matplotlib:",
                    template: `plt.___0___(x, y)
plt.___1___("Average Pulse")`,
                    answers: ["scatter", "xlabel"],
                    hint: "plt.scatter() plots points; plt.xlabel() labels the X-axis."
                }
            },
            {
                id: "ds_hist_bar_box",
                title: "Visual EDA: Bar Charts, Histograms & Box Plots",
                track: "MATH_VIZ",
                intro: "Pick the chart that matches your question: <strong>Bar charts</strong> compare categories, <strong>Histograms</strong> show frequency distributions of numbers, and <strong>Box plots</strong> spotlight medians, quartiles, and outliers at a glance!",
                sections: [
                    {
                        heading: "Chart Selection Matrix + Quick Distribution Summary",
                        table: {
                            headers: ["Chart Type", "Matplotlib Call", "Best Question Answered"],
                            rows: [
                                ["<strong>Line Chart</strong>", "<code>plt.plot(x, y)</code>", "How does a value change over time or along a function?"],
                                ["<strong>Scatter Plot</strong>", "<code>plt.scatter(x, y)</code>", "Are two numerical columns linearly related?"],
                                ["<strong>Bar Chart</strong>", "<code>plt.bar(cats, vals)</code>", "Which category has the highest/lowest total or average?"],
                                ["<strong>Histogram</strong>", "<code>plt.hist(x, bins=10)</code>", "Is a numeric column bell-shaped or skewed?"],
                                ["<strong>Box Plot</strong>", "<code>plt.boxplot(x)</code>", "Where are Q1, Median, Q3, and any extreme outliers?"]
                            ]
                        },
                        codeTitle: "eda_charts.py",
                        code: `import numpy as np
import matplotlib.pyplot as plt

scores = np.array([55, 62, 68, 72, 75, 78, 80, 82, 85, 92])
counts, edges = np.histogram(scores, bins=[50, 70, 90, 100])

plt.hist(scores, bins=[50, 70, 90, 100], edgecolor="black")
plt.title("Student Score Distribution")
plt.savefig("score_hist.png")

print("Bin [50-70):", counts[0], "| [70-90):", counts[1], "| [90-100]:", counts[2])`,
                        output: `Bin [50-70): 3 | [70-90): 6 | [90-100]: 1`,
                        dryRun: "Three scores fall in <code>[50, 70)</code> (55, 62, 68), six fall in <code>[70, 90)</code> (72, 75, 78, 80, 82, 85), and one falls in <code>[90, 100]</code> (92)!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Which chart is specifically designed to show Q1, Median, Q3, and flag outliers in a single visual?",
                    options: ["Pie Chart", "Box Plot", "Line Chart", "Stacked Bar Chart"],
                    correctIndex: 1,
                    explanation: "A Box Plot displays the five-number summary (Min/Whisker, Q1, Median, Q3, Max/Whisker) and marks outliers as individual dots."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 5: DESCRIPTIVE STATISTICS — PERCENTILES, SPREAD & Z-SCORES (21 - 25)
    // =========================================================================
    {
        moduleTitle: "5. Statistics: Percentiles, Spread & Z-Scores",
        track: "STATS",
        lessons: [
            {
                id: "ds_stat_percentiles",
                title: "Percentiles & Quartiles (Q1, Q2, Q3) with NumPy",
                track: "STATS",
                intro: "A <strong>Percentile</strong> tells you the value below which a given percentage of observations fall—used everywhere from JEE/NEET rank scorecards to server latency monitoring (p95/p99)!",
                sections: [
                    {
                        heading: "Computing Q1, Median (Q2), Q3 & the 90th Percentile",
                        codeTitle: "percentiles_demo.py",
                        code: `import numpy as np

scores = np.array([10, 20, 30, 40, 50, 60, 70, 80, 90])

q1, q2, q3 = np.percentile(scores, [25, 50, 75])
p90 = np.percentile(scores, 90)

print(f"Q1 (25th) : {q1}")
print(f"Q2 (50th) : {q2}  (Exact Median)")
print(f"Q3 (75th) : {q3}")
print(f"90th Pct  : {p90}")`,
                        output: `Q1 (25th) : 30.0
Q2 (50th) : 50.0  (Exact Median)
Q3 (75th) : 70.0
90th Pct  : 82.0`,
                        dryRun: "With 9 sorted values (indices <code>0</code> to <code>8</code>): 25% lands at index <code>2</code> (<code>30.0</code>), 50% at index <code>4</code> (<code>50.0</code>), 75% at index <code>6</code> (<code>70.0</code>), and 90% interpolates at index <code>7.2</code> between <code>80</code> and <code>90</code> -> <code>82.0</code>!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Calculate the 75th percentile (Q3) of NumPy array marks:",
                    template: `q3 = np.___0___(marks, ___1___)`,
                    answers: ["percentile", "75"],
                    hint: "NumPy function is np.percentile(data, q)."
                }
            },
            {
                id: "ds_stat_iqr_outliers",
                title: "IQR (Interquartile Range) & Tukey Outlier Fences",
                track: "STATS",
                intro: "The <strong>Interquartile Range (<code>IQR = Q3 - Q1</code>)</strong> captures the spread of the middle 50% of your data—and powers the classic automated rule for flagging extreme outliers!",
                sections: [
                    {
                        heading: "Detecting Outliers Automatically Using the 1.5 × IQR Rule",
                        codeTitle: "iqr_outliers.py",
                        code: `import numpy as np

data = np.array([50, 55, 60, 65, 70, 75, 80, 85, 200])

q1, q3 = np.percentile(data, [25, 75])
iqr = q3 - q1
lower = q1 - 1.5 * iqr
upper = q3 + 1.5 * iqr

outliers = data[(data < lower) | (data > upper)]
print(f"Q1={q1}, Q3={q3}, IQR={iqr}")
print(f"Normal Range: [{lower}, {upper}]")
print("Flagged Outliers:", outliers.tolist())`,
                        output: `Q1=60.0, Q3=80.0, IQR=20.0
Normal Range: [30.0, 110.0]
Flagged Outliers: [200]`,
                        dryRun: "Because <code>Q1 = 60</code> and <code>Q3 = 80</code>, <code>IQR = 20</code>. Any value below <code>60 - 30 = 30</code> or above <code>80 + 30 = 110</code> is flagged—catching <code>200</code> automatically!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "If Q1 = 40 and Q3 = 60, what is the upper outlier fence using Tukey's 1.5 × IQR rule?",
                    options: ["70", "80", "90", "100"],
                    correctIndex: 2,
                    explanation: "IQR = 60 - 40 = 20. Upper fence = Q3 + 1.5 * IQR = 60 + 30 = 90."
                }
            },
            {
                id: "ds_stat_variance",
                title: "Variance — Measuring Average Squared Spread",
                track: "STATS",
                intro: "<strong>Variance</strong> quantifies how far numbers scatter around their mean by squaring every deviation (so negative and positive differences never cancel out!).",
                sections: [
                    {
                        heading: "Population Variance (ddof=0) vs Sample Variance (ddof=1)",
                        codeTitle: "variance_demo.py",
                        code: `import numpy as np

x = np.array([10, 12, 14, 16, 18])

pop_var = np.var(x, ddof=0)     # Divides by n = 5
sample_var = np.var(x, ddof=1)  # Divides by n - 1 = 4 (Bessel's correction)

print("Mean            :", np.mean(x))
print("Population Var  :", pop_var)
print("Sample Var (s²) :", sample_var)`,
                        output: `Mean            : 14.0
Population Var  : 8.0
Sample Var (s²) : 10.0`,
                        dryRun: "Deviations from mean <code>14</code> are <code>[-4, -2, 0, +2, +4]</code>; squared deviations are <code>[16, 4, 0, 4, 16]</code> (sum = <code>40</code>). Dividing by <code>5</code> gives <code>8.0</code>; dividing by <code>n - 1 = 4</code> gives unbiased sample variance <code>10.0</code>!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Compute the unbiased SAMPLE variance of NumPy array x using Bessel's correction:",
                    template: `s_var = np.___0___(x, ddof=___1___)`,
                    answers: ["var", "1"],
                    hint: "np.var(x, ddof=1) divides by n - 1."
                }
            },
            {
                id: "ds_stat_std_cv",
                title: "Standard Deviation (std) & Coefficient of Variation (CV)",
                track: "STATS",
                intro: "Taking the square root of Variance brings spread right back into your data's real-world units (rupees, marks, bpm). Always watch out for the <strong>NumPy vs Pandas <code>ddof</code> default</strong>!",
                sections: [
                    {
                        heading: "Comparing NumPy std, Pandas std & Coefficient of Variation",
                        codeTitle: "std_cv_demo.py",
                        code: `import numpy as np
import pandas as pd

marks = [70, 75, 80, 85, 90]

np_pop_std = np.std(marks)            # NumPy defaults to ddof=0!
pd_sam_std = pd.Series(marks).std()   # Pandas defaults to ddof=1!
cv_pct = (pd_sam_std / np.mean(marks)) * 100

print(f"NumPy std (ddof=0) : {np_pop_std:.2f}")
print(f"Pandas std (ddof=1): {pd_sam_std:.2f}")
print(f"Coeff of Variation : {cv_pct:.2f}%")`,
                        output: `NumPy std (ddof=0) : 7.07
Pandas std (ddof=1): 7.91
Coeff of Variation : 9.88%`,
                        dryRun: "Because Pandas defaults to sample statistics (<code>ddof=1</code>) while NumPy defaults to population (<code>ddof=0</code>), pass <code>ddof=1</code> in NumPy whenever matching Pandas/Excel <code>STDEV.S</code>!",
                        tip: "A low <strong>Coefficient of Variation (CV = std / mean)</strong> means observations cluster tightly around the mean; a high CV means wide relative scatter."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Why does pd.Series(x).std() return a slightly larger number than np.std(x) on the exact same list?",
                    options: [
                        "Pandas rounds numbers upward",
                        "Pandas uses sample std (ddof=1, dividing by n-1) by default, whereas NumPy uses ddof=0 (dividing by n)",
                        "NumPy ignores the largest value",
                        "Pandas calculates variance instead of standard deviation"
                    ],
                    correctIndex: 1,
                    explanation: "Dividing by (n - 1) produces a slightly larger, unbiased estimate of population spread from a sample."
                }
            },
            {
                id: "ds_stat_zscore",
                title: "Normal Distribution (Bell Curve) & Z-Scores",
                track: "STATS",
                intro: "A <strong>Z-Score</strong> standardizes any raw score into 'number of standard deviations above or below the mean'—letting you compare apples to oranges (like Math vs English exam scores) and power ML feature scaling!",
                sections: [
                    {
                        heading: "Computing Z-Scores with (x - mean) / std",
                        codeTitle: "zscore_demo.py",
                        code: `import numpy as np

mean, std = 70.0, 10.0
scores = np.array([70, 80, 95, 55])

z_scores = (scores - mean) / std
for s, z in zip(scores, z_scores):
    print(f"Score {s} -> Z = {z:+.1f} std")`,
                        output: `Score 70 -> Z = +0.0 std
Score 80 -> Z = +1.0 std
Score 95 -> Z = +2.5 std
Score 55 -> Z = -1.5 std`,
                        dryRun: "A score right at the average has <code>Z = 0.0</code>. Scoring <code>95</code> (<code>Z = +2.5</code>) puts a student far in the top tail of a Normal bell curve—well beyond the middle 95% (<code>±2</code> std)!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Write the Z-score standardization formula for array x given mean mu and std sigma:",
                    template: `z = (x - ___0___) / ___1___`,
                    answers: ["mu", "sigma"],
                    hint: "Subtract the mean (mu) and divide by the standard deviation (sigma)."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 6: CORRELATION, MATRICES & CAUSALITY (LESSONS 26 - 30)
    // =========================================================================
    {
        moduleTitle: "6. Correlation, Matrices & Causality",
        track: "STATS",
        lessons: [
            {
                id: "ds_corr_pearson",
                title: "Pearson Correlation Coefficient (r: -1 to +1)",
                track: "STATS",
                intro: "<strong>Pearson's <code>r</code></strong> measures both the <strong>direction</strong> (+ or −) and <strong>strength</strong> (0 to 1) of a straight-line relationship between two numeric columns.",
                sections: [
                    {
                        heading: "Testing Positive (+1), Negative (-1) & Zero (0) Correlation",
                        codeTitle: "pearson_r.py",
                        code: `import numpy as np

x = np.array([80, 90, 100, 110, 120])
y_pos  = np.array([240, 260, 280, 300, 320])
y_neg  = np.array([320, 300, 280, 260, 240])
y_none = np.array([10, 20, 30, 20, 10])

print(f"Positive r : {np.corrcoef(x, y_pos)[0, 1]:.2f}")
print(f"Negative r : {np.corrcoef(x, y_neg)[0, 1]:.2f}")
print(f"Zero r     : {np.corrcoef(x, y_none)[0, 1]:.2f}")`,
                        output: `Positive r : 1.00
Negative r : -1.00
Zero r     : 0.00`,
                        dryRun: "<code>np.corrcoef(x, y)</code> returns a 2×2 matrix where element <code>[0, 1]</code> is the correlation between <code>x</code> and <code>y</code> (and the diagonal <code>[0, 0]</code> and <code>[1, 1]</code> are always <code>1.0</code>)."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "A correlation of r = -0.92 between 'Daily Phone Distraction (hrs)' and 'Exam Marks' indicates:",
                    options: [
                        "No relationship because the number is negative",
                        "A strong NEGATIVE linear relationship (more distraction strongly associates with lower marks)",
                        "A weak positive relationship",
                        "An invalid calculation (r cannot be negative)"
                    ],
                    correctIndex: 1,
                    explanation: "Strength depends on |r| (0.92 is very strong), while the minus sign tells you the two variables move in opposite directions."
                }
            },
            {
                id: "ds_corr_matrix",
                title: "Building a Correlation Matrix with df.corr()",
                track: "STATS",
                intro: "Rather than checking pairs one-by-one, <code>df.corr()</code> builds a full square matrix showing the exact Pearson correlation between every numeric variable in your dataset!",
                sections: [
                    {
                        heading: "Study Hours, Screen Time & Marks Correlation Matrix",
                        codeTitle: "corr_matrix.py",
                        code: `import pandas as pd

df = pd.DataFrame({
    "Study_Hrs":  [2, 4, 6, 8],
    "Marks":      [55, 65, 85, 95],
    "Screen_Hrs": [6, 5, 3, 2]
})

corr_matrix = df.corr(numeric_only=True).round(2)
print(corr_matrix)`,
                        output: `            Study_Hrs  Marks  Screen_Hrs
Study_Hrs        1.00   0.99       -0.99
Marks            0.99   1.00       -1.00
Screen_Hrs      -0.99  -1.00        1.00`,
                        dryRun: "The matrix is symmetric across its diagonal of <code>1.00</code>s. Look at the <code>Marks</code> row: <code>Study_Hrs</code> shows strong positive correlation (<code>+0.99</code>), while <code>Screen_Hrs</code> shows strong negative correlation (<code>-1.00</code>)!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Compute the pairwise correlation matrix of DataFrame df rounded to 2 decimal places:",
                    template: `cm = df.___0___(numeric_only=True).___1___(2)`,
                    answers: ["corr", "round"],
                    hint: "Pandas methods: corr() and round(2)."
                }
            },
            {
                id: "ds_corr_heatmap",
                title: "Visualizing Correlation Matrices with Seaborn Heatmaps",
                track: "STATS",
                intro: "When a table has 15+ columns, reading raw correlation numbers is slow. A color-coded <strong>Seaborn Heatmap</strong> turns the entire matrix into an instant visual spotlight!",
                sections: [
                    {
                        heading: "Generating an Annotated Color Heatmap",
                        codeTitle: "heatmap_demo.py",
                        code: `import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt

df = pd.DataFrame({
    "Study_Hrs":  [2, 4, 6, 8],
    "Marks":      [55, 65, 85, 95],
    "Screen_Hrs": [6, 5, 3, 2]
})

corr = df.corr(numeric_only=True)
sns.heatmap(corr, annot=True, fmt=".2f", cmap="coolwarm", vmin=-1, vmax=1)
plt.title("Feature Correlation Heatmap")
plt.savefig("corr_heatmap.png")
print("Saved 3x3 correlation heatmap (scale: -1.0 to +1.0)")`,
                        output: `Saved 3x3 correlation heatmap (scale: -1.0 to +1.0)`,
                        dryRun: "Setting <code>vmin=-1, vmax=1</code> with a diverging palette like <code>coolwarm</code> anchors <code>0</code> at neutral color, strong positives in warm red, and strong negatives in cool blue—preventing misleading color contrast!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Plot correlation matrix corr as a Seaborn heatmap displaying the numbers inside each square:",
                    template: `sns.___0___(corr, ___1___=True, vmin=-1, vmax=1)`,
                    answers: ["heatmap", "annot"],
                    hint: "Function is heatmap; parameter annot=True prints values in every cell."
                }
            },
            {
                id: "ds_corr_causality",
                title: "Correlation vs Causality & Hidden Confounders",
                track: "STATS",
                intro: "Just because two columns have <code>r = 0.98</code> does NOT mean one causes the other! Always hunt for a hidden third <strong>Confounding Variable</strong> driving both.",
                analogy: "More fire trucks at a fire strongly correlate with bigger fire damage—but sending fewer fire trucks obviously won't reduce damage! The hidden confounder is the <strong>size of the fire</strong>.",
                sections: [
                    {
                        heading: "The Classic Ice Cream vs Drowning Spurious Correlation",
                        codeTitle: "causality_trap.py",
                        code: `import pandas as pd

summer = pd.DataFrame({
    "Temp_C":          [20, 25, 30, 35, 40],
    "IceCream_Sales":  [100, 150, 200, 250, 300],
    "Beach_Drownings": [2, 3, 5, 6, 9]
})

r = summer["IceCream_Sales"].corr(summer["Beach_Drownings"])
print(f"Correlation(IceCream, Drownings) = {r:.2f}")
print("Verdict: Spurious! Hidden confounder = Hot Weather (Temp_C).")`,
                        output: `Correlation(IceCream, Drownings) = 0.98
Verdict: Spurious! Hidden confounder = Hot Weather (Temp_C).`,
                        dryRun: "Banning ice cream would save zero lives! Whenever making business or policy decisions, verify causation via controlled <strong>A/B Experiments</strong> rather than observational correlation alone."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Shoe size and reading comprehension show r = +0.85 among school children aged 5 to 16. What is the hidden confounding variable?",
                    options: ["Shoe brand", "Student Age", "Classroom color", "Homework font size"],
                    correctIndex: 1,
                    explanation: "Older children naturally have both larger feet and stronger reading skills — Age is the hidden confounder."
                }
            },
            {
                id: "ds_corr_nonlinear",
                title: "The Non-Linear Trap: When r = 0.00 Hides a Perfect Pattern!",
                track: "STATS",
                intro: "Pearson correlation ONLY detects <strong>straight-line</strong> trends! A dataset can follow an exact 100% curved rule and still report <code>r = 0.00</code>—which is why you MUST always scatter-plot first!",
                sections: [
                    {
                        heading: "Exact Parabola (y = x²) Giving Zero Pearson Correlation",
                        codeTitle: "nonlinear_trap.py",
                        code: `import numpy as np

x = np.array([-2, -1, 0, 1, 2])
y = x ** 2   # Exact deterministic rule: [4, 1, 0, 1, 4]

r = np.corrcoef(x, y)[0, 1]
print("x values :", x.tolist())
print("y = x²   :", y.tolist())
print(f"Pearson r: {r:.2f}  <-- Looks unrelated, yet y is 100% determined by x!")`,
                        output: `x values : [-2, -1, 0, 1, 2]
y = x²   : [4, 1, 0, 1, 4]
Pearson r: 0.00  <-- Looks unrelated, yet y is 100% determined by x!`,
                        dryRun: "Because <code>y</code> falls on the left (<code>-2 → 0</code>) and rises symmetrically on the right (<code>0 → +2</code>), the negative and positive slopes cancel perfectly to <code>r = 0.00</code>! Always plot a scatter chart before discarding a feature."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "If Pearson correlation between X and Y is 0.00, can you conclude that X and Y have NO relationship at all?",
                    options: [
                        "Yes, r = 0 always proves complete independence",
                        "No — they could still have a strong non-linear (curved) relationship!",
                        "Yes, unless X is negative",
                        "Only if there are more than 100 rows"
                    ],
                    correctIndex: 1,
                    explanation: "Pearson r only measures LINEAR association; always inspect a scatter plot to check for curves."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 7: LINEAR REGRESSION & READING OLS TABLES (LESSONS 31 - 35)
    // =========================================================================
    {
        moduleTitle: "7. Linear Regression & OLS Tables",
        track: "ML_REG",
        lessons: [
            {
                id: "ds_linreg_ols",
                title: "Simple Linear Regression (OLS) with SciPy",
                track: "ML_REG",
                intro: "<strong>Ordinary Least Squares (OLS) Linear Regression</strong> finds the unique straight line <code>ŷ = slope·x + intercept</code> that minimizes the sum of squared vertical errors across all observations!",
                sections: [
                    {
                        heading: "Fitting Study Hours -> Exam Marks with scipy.stats.linregress",
                        codeTitle: "scipy_linreg.py",
                        code: `from scipy import stats

hours = [1, 2, 3, 4, 5]
marks = [50, 62, 68, 74, 86]

slope, intercept, r, p, std_err = stats.linregress(hours, marks)
pred_6hrs = slope * 6 + intercept

print(f"Slope     : {slope:.2f}")
print(f"Intercept : {intercept:.2f}")
print(f"r / R²    : {r:.2f} / {r**2:.2f}")
print(f"P-value   : {p:.4f}")
print(f"Pred (6h) : {pred_6hrs:.1f} marks")`,
                        output: `Slope     : 8.40
Intercept : 42.80
r / R²    : 0.99 / 0.98
P-value   : 0.0012
Pred (6h) : 93.2 marks`,
                        dryRun: "Our fitted OLS equation is <code>Marks = 8.40 · Study_Hours + 42.80</code>. With <code>R² = 0.98</code> (98% variance explained) and <code>P = 0.0012 &lt; 0.05</code>, study hours is a strong, statistically significant predictor!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Fit a simple linear regression on lists x and y using SciPy stats:",
                    template: `slope, intercept, r, p, std_err = stats.___0___(x, y)`,
                    answers: ["linregress"],
                    hint: "SciPy function combining 'lin' + 'regress'."
                }
            },
            {
                id: "ds_ols_summary_table",
                title: "Reading the Statsmodels OLS Regression Table",
                track: "ML_REG",
                intro: "In Data Science &amp; Economics, <code>statsmodels</code> outputs a comprehensive 3-part <strong>OLS Regression Table</strong> containing Model Info, Coefficients/P-Values, and Residual Diagnostics—all in one view!",
                sections: [
                    {
                        heading: "Generating & Inspecting OLS Summary Output",
                        codeTitle: "statsmodels_ols.py",
                        code: `import pandas as pd
import statsmodels.formula.api as smf

df = pd.DataFrame({
    "Study_Hours": [1, 2, 3, 4, 5],
    "Marks":       [50, 62, 68, 74, 86]
})

model = smf.ols("Marks ~ Study_Hours", data=df).fit()
print(f"R-squared     : {model.rsquared:.3f}")
print(f"Adj. R-squared: {model.rsquared_adj:.3f}")
print(f"Intercept     : {model.params['Intercept']:.2f}")
print(f"Study_Hours   : {model.params['Study_Hours']:.2f} (p={model.pvalues['Study_Hours']:.4f})")`,
                        output: `R-squared     : 0.980
Adj. R-squared: 0.973
Intercept     : 42.80
Study_Hours   : 8.40 (p=0.0012)`,
                        dryRun: "Notice the R-style formula syntax <code>\"Marks ~ Study_Hours\"</code>: the <strong>target (Y)</strong> always sits to the LEFT of the tilde (<code>~</code>), and the <strong>predictor(s) (X)</strong> sit to the RIGHT! Calling <code>print(model.summary())</code> prints the entire formatted table."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Write the statsmodels formula to predict Calorie_Burnage from Average_Pulse:",
                    template: `model = smf.ols("___0___ ~ ___1___", data=df).fit()`,
                    answers: ["Calorie_Burnage", "Average_Pulse"],
                    hint: "Format is always 'Dependent_Y ~ Independent_X'."
                }
            },
            {
                id: "ds_ols_coefficients",
                title: "Interpreting Coefficients (coef) & Avoiding Extrapolation",
                track: "ML_REG",
                intro: "Knowing how to translate regression coefficients into plain business English—and knowing where a linear equation stops being valid—separates real Data Scientists from blind code runners!",
                sections: [
                    {
                        heading: "Translating coef Into Business Meaning",
                        table: {
                            headers: ["Term", "Value", "Plain-English Interpretation"],
                            rows: [
                                ["<code>Intercept</code>", "<code>42.80</code>", "Baseline predicted marks when <code>Study_Hours = 0</code>"],
                                ["<code>Study_Hours</code>", "<code>+8.40</code>", "Each additional <strong>+1 hour</strong> studied adds <strong>+8.40 marks</strong> on average"],
                                ["<code>std err</code>", "<code>0.69</code>", "Small uncertainty relative to <code>8.40</code> -> high confidence!"]
                            ]
                        },
                        codeTitle: "coef_extrapolation.py",
                        code: `def predict_marks(hours):
    return 8.40 * hours + 42.80

print("Safe in-range (4.5 hrs) :", round(predict_marks(4.5), 1))
print("Unsafe extrap (12 hrs)  :", round(predict_marks(12.0), 1), "<- Impossible (>100)!")`,
                        output: `Safe in-range (4.5 hrs) : 80.6
Unsafe extrap (12 hrs)  : 143.6 <- Impossible (>100)!`,
                        dryRun: "Our data spanned <code>1</code> to <code>5</code> hours. Predicting inside that range (<code>4.5</code> hrs -> <code>80.6</code>) is reliable <strong>interpolation</strong>; predicting way outside (<code>12</code> hrs -> <code>143.6</code> marks!) is dangerous <strong>extrapolation</strong>!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "A house price model gives: Price (Lakhs) = 12.0 + 0.045 * SqFt. What does the coefficient 0.045 mean?",
                    options: [
                        "Every house costs ₹0.045 Lakhs",
                        "Each extra 1 sq ft increases predicted price by ₹0.045 Lakhs (₹4,500) on average",
                        "The model is 4.5% accurate",
                        "The minimum house size is 45 sq ft"
                    ],
                    correctIndex: 1,
                    explanation: "A feature's slope coefficient is the average change in Y for each +1 unit increase in X."
                }
            },
            {
                id: "ds_ols_pvalue",
                title: "Hypothesis Testing & P-Value (P > |t|)",
                track: "ML_REG",
                intro: "The <strong>P-Value</strong> answers one vital question: <em>'If X actually had ZERO real effect on Y, how likely would it be to see a slope this steep by sheer luck?'</em>",
                sections: [
                    {
                        heading: "Comparing a Significant Predictor vs Pure Random Noise",
                        codeTitle: "pvalue_decision.py",
                        code: `predictors = [
    ("Duration",      0.0001),
    ("Study_Hours",   0.0012),
    ("Shoe_Size",     0.7420),
]

alpha = 0.05
for name, p_val in predictors:
    verdict = "KEEP (Significant, Reject H0)" if p_val < alpha else "DROP (Likely Random Noise)"
    print(f"{name:12s} | p = {p_val:.4f} -> {verdict}")`,
                        output: `Duration     | p = 0.0001 -> KEEP (Significant, Reject H0)
Study_Hours  | p = 0.0012 -> KEEP (Significant, Reject H0)
Shoe_Size    | p = 0.7420 -> DROP (Likely Random Noise)`,
                        dryRun: "At the standard significance level <strong><code>α = 0.05</code></strong> (5%):<br>• <strong><code>p &lt; 0.05</code>:</strong> Reject the Null Hypothesis (H₀: slope = 0) — strong statistical evidence the feature matters.<br>• <strong><code>p ≥ 0.05</code>:</strong> Fail to reject H₀ — insufficient evidence to trust the slope."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "In an OLS Regression Table, predictor 'Average_Pulse' has P > |t| = 0.824 (at α = 0.05). What does this mean?",
                    options: [
                        "Average_Pulse explains 82.4% of Calorie_Burnage",
                        "Average_Pulse is statistically significant",
                        "We CANNOT reject the null hypothesis — there is no statistically significant linear link here",
                        "The slope is 0.824"
                    ],
                    correctIndex: 2,
                    explanation: "A high P-value (0.824 >= 0.05) means the observed slope could easily happen by random chance, so it is not statistically significant."
                }
            },
            {
                id: "ds_ols_rsquared",
                title: "Measuring Regression Quality: R-Squared (R²), MAE & RMSE",
                track: "ML_REG",
                intro: "Never rely on just one metric! Pair <strong><code>R²</code></strong> (percentage of variance explained, 0 to 1) with <strong><code>MAE</code></strong> and <strong><code>RMSE</code></strong> (actual prediction error in real units!).",
                sections: [
                    {
                        heading: "Computing Residuals, MAE, RMSE & R² from Scratch",
                        codeTitle: "regression_metrics.py",
                        code: `import numpy as np

y_true = np.array([50.0, 62.0, 68.0, 74.0, 86.0])
y_pred = np.array([51.2, 59.6, 68.0, 76.4, 84.8])

residuals = y_true - y_pred
mae  = np.mean(np.abs(residuals))
rmse = np.sqrt(np.mean(residuals ** 2))
r2   = 1 - np.sum(residuals ** 2) / np.sum((y_true - np.mean(y_true)) ** 2)

print(f"MAE  : {mae:.2f} marks  (avg absolute error)")
print(f"RMSE : {rmse:.2f} marks  (penalizes large errors harder)")
print(f"R²   : {r2:.2f}         (98% of variance explained!)")`,
                        output: `MAE  : 1.44 marks  (avg absolute error)
RMSE : 1.70 marks  (penalizes large errors harder)
R²   : 0.98         (98% of variance explained!)`,
                        dryRun: "Errors are <code>[-1.2, +2.4, 0.0, -2.4, +1.2]</code>. Average absolute error is <code>7.2 / 5 = 1.44</code> marks, while <code>RMSE = √(14.4 / 5) = 1.70</code> marks (always ≥ MAE because squaring penalizes bigger mistakes harder!)."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "A model achieves R-Squared (R²) = 0.86 on a Calorie Burnage dataset. How should you interpret 0.86?",
                    options: [
                        "Every prediction is off by 0.86 calories",
                        "86% of the variation in Calorie Burnage is explained by the model's feature(s)",
                        "86 rows were dropped during cleaning",
                        "The slope of the line is 0.86"
                    ],
                    correctIndex: 1,
                    explanation: "R² (Coefficient of Determination) represents the proportion of variance in the target variable explained by the regression model."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 8: MULTIPLE REGRESSION & SCIKIT-LEARN ML CASE STUDY (36 - 40)
    // =========================================================================
    {
        moduleTitle: "8. Multiple Regression & Scikit-Learn ML",
        track: "ML_REG",
        lessons: [
            {
                id: "ds_multiple_regression",
                title: "Multiple Linear Regression (Combining 2+ Predictors)",
                track: "ML_REG",
                intro: "Adding a second meaningful feature (like combining <code>Duration</code> AND <code>Average_Pulse</code>) turns a 2D line into a multi-feature equation: <code>ŷ = b + a₁·x₁ + a₂·x₂</code>!",
                sections: [
                    {
                        heading: "Predicting Calories from Both Duration & Pulse",
                        codeTitle: "multiple_reg.py",
                        code: `import pandas as pd
import statsmodels.formula.api as smf

df = pd.DataFrame({
    "Duration":        [30, 45, 60, 30, 45, 60],
    "Average_Pulse":   [80, 90, 100, 100, 110, 120],
    "Calorie_Burnage": [210, 305, 400, 250, 345, 440]
})

model = smf.ols("Calorie_Burnage ~ Duration + Average_Pulse", data=df).fit()
new_workout = pd.DataFrame({"Duration": [60], "Average_Pulse": [110]})

print(f"Intercept     : {model.params['Intercept']:.1f}")
print(f"Duration coef : {model.params['Duration']:.1f}")
print(f"Pulse coef    : {model.params['Average_Pulse']:.1f}")
print(f"Pred (60m,110): {model.predict(new_workout).iloc[0]:.1f} calories")`,
                        output: `Intercept     : -100.0
Duration coef : 5.0
Pulse coef    : 2.0
Pred (60m,110): 420.0 calories`,
                        dryRun: "Formula discovered: <code>Calories = 5.0·Duration + 2.0·Average_Pulse - 100.0</code>. For <code>Duration = 60</code> and <code>Pulse = 110</code>: <code>300 + 220 - 100 = 420.0</code> calories! Always watch <strong>Adjusted R²</strong> when adding features so useless columns don't inflate plain R²."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Write the statsmodels formula predicting Price using BOTH SqFt and Bedrooms:",
                    template: `model = smf.ols("Price ~ SqFt ___0___ ___1___", data=df).fit()`,
                    answers: ["+", "Bedrooms"],
                    hint: "Join multiple predictors on the right side of ~ using +."
                }
            },
            {
                id: "ds_train_test_split",
                title: "Train/Test Split, Underfitting & Overfitting",
                track: "ML_REG",
                intro: "Evaluating a model on the exact rows it memorized is like giving a student the exact exam paper to study the night before! Always split data into <strong>Train (80%)</strong> and unseen <strong>Test (20%)</strong> sets.",
                sections: [
                    {
                        heading: "Splitting Data Reproducibly with Scikit-Learn",
                        table: {
                            headers: ["Fit Regime", "Train Score", "Test Score", "Diagnosis"],
                            rows: [
                                ["<strong>Underfitting</strong>", "Low (e.g. 55%)", "Low (e.g. 52%)", "Model too simple to capture real pattern"],
                                ["<strong>Good Fit ✅</strong>", "High (e.g. 92%)", "High (e.g. 90%)", "Learns true signal & generalizes cleanly!"],
                                ["<strong>Overfitting</strong>", "Very High (99%)", "Poor (e.g. 61%)", "Memorized training noise instead of general rules"]
                            ]
                        },
                        codeTitle: "train_test_demo.py",
                        code: `import numpy as np
from sklearn.model_selection import train_test_split

X = np.arange(1, 11).reshape(-1, 1)  # 10 samples, 1 feature
y = np.arange(10, 110, 10)

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

print("Total samples:", len(X))
print("Train samples:", len(X_train), "| Test samples:", len(X_test))`,
                        output: `Total samples: 10
Train samples: 8 | Test samples: 2`,
                        dryRun: "Setting <code>random_state=42</code> ensures the exact same random split every time you re-run your script—essential for reproducible experiments and fair model comparisons!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Split X and y reserving 20% for testing with a fixed random_state of 42:",
                    template: `X_tr, X_te, y_tr, y_te = train_test_split(X, y, ___0___=0.2, ___1___=42)`,
                    answers: ["test_size", "random_state"],
                    hint: "Parameters: test_size and random_state."
                }
            },
            {
                id: "ds_sklearn_linreg",
                title: "End-to-End Case Study: Scikit-Learn LinearRegression",
                track: "ML_REG",
                intro: "Scikit-Learn gives every Machine Learning model the exact same clean 3-step API: <strong>1) Create model</strong> → <strong>2) <code>.fit(X_train, y_train)</code></strong> → <strong>3) <code>.predict(X_test)</code></strong>!",
                sections: [
                    {
                        heading: "Predicting House Prices (₹ Lakhs) from Area (Sq Ft)",
                        codeTitle: "house_price_ml.py",
                        code: `from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, r2_score

# Training data (Sq Ft -> Price in Rs. Lakhs)
X_train = [[600], [800], [1000], [1200], [1500]]
y_train = [34, 42, 50, 58, 70]

# Unseen test data
X_test = [[900], [1400]]
y_test = [45, 67]

model = LinearRegression()
model.fit(X_train, y_train)

preds = model.predict(X_test)
print(f"Learned Rule : Price = {model.coef_[0]:.2f}*SqFt + {model.intercept_:.1f}")
print(f"Pred 1100sqft: Rs. {model.predict([[1100]])[0]:.1f} Lakhs")
print(f"Test MAE     : Rs. {mean_absolute_error(y_test, preds):.2f} Lakhs")
print(f"Test R²      : {r2_score(y_test, preds):.2f}")`,
                        output: `Learned Rule : Price = 0.04*SqFt + 10.0
Pred 1100sqft: Rs. 54.0 Lakhs
Test MAE     : Rs. 1.00 Lakhs
Test R²      : 0.99`,
                        dryRun: "Scikit-Learn expects <code>X</code> to be a <strong>2D matrix</strong> (rows × features, e.g., <code>[[1100]]</code>). On unseen test homes (<code>900</code> and <code>1400</code> sq ft), predictions (<code>46</code> and <code>66</code> Lakhs) are within just <code>±1.00</code> Lakh of actual prices (<code>R² = 0.99</code>)!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Train Scikit-Learn model on (X_train, y_train) and generate predictions for X_test:",
                    template: `model.___0___(X_train, y_train)
preds = model.___1___(X_test)`,
                    answers: ["fit", "predict"],
                    hint: "fit learns from training data; predict outputs predictions."
                }
            },
            {
                id: "ds_classification_metrics",
                title: "Classification Basics: Confusion Matrix, Precision, Recall & F1",
                track: "ML_REG",
                intro: "When predicting a <strong>category</strong> (Spam vs Inbox, Fraud vs Legit, Disease vs Healthy), accuracy alone can mislead on imbalanced datasets—always inspect <strong>Precision</strong>, <strong>Recall</strong>, and <strong>F1-Score</strong>!",
                sections: [
                    {
                        heading: "Evaluating a Fraud Detector from TP, FP, FN & TN",
                        codeTitle: "classification_metrics.py",
                        code: `TP, FP, FN, TN = 40, 5, 10, 45

accuracy  = (TP + TN) / (TP + FP + FN + TN)
precision = TP / (TP + FP)
recall    = TP / (TP + FN)
f1        = 2 * (precision * recall) / (precision + recall)

print(f"Accuracy  : {accuracy:.2f}")
print(f"Precision : {precision:.2f}  (of flagged alerts, how many were true?)")
print(f"Recall    : {recall:.2f}  (of all real positives, how many did we catch?)")
print(f"F1-Score  : {f1:.2f}  (balanced harmonic mean)")`,
                        output: `Accuracy  : 0.85
Precision : 0.89  (of flagged alerts, how many were true?)
Recall    : 0.80  (of all real positives, how many did we catch?)
F1-Score  : 0.84  (balanced harmonic mean)`,
                        dryRun: "• Maximize <strong>Precision</strong> when false alarms are costly (e.g., blocking a legitimate customer's bank card).<br>• Maximize <strong>Recall</strong> when missing a real case is dangerous (e.g., cancer screening or fraud detection)!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "In a medical cancer screening model, missing an actual sick patient (False Negative) is extremely dangerous. Which metric is MOST critical to maximize?",
                    options: ["Recall", "R-Squared", "Mean Absolute Error", "Intercept"],
                    correctIndex: 0,
                    explanation: "Recall = TP / (TP + FN) measures the fraction of actual positive cases successfully caught by the model."
                }
            },
            {
                id: "ds_kmeans_roadmap",
                title: "Unsupervised Clustering (K-Means) + Data Scientist Career Roadmap",
                track: "ML_REG",
                intro: "What if your dataset has <strong>NO target labels</strong> at all? <strong>Unsupervised Learning (K-Means Clustering)</strong> automatically discovers natural customer segments based purely on similarity!",
                sections: [
                    {
                        heading: "Segmenting Budget vs VIP Customers with K-Means",
                        codeTitle: "kmeans_demo.py",
                        code: `import numpy as np
from sklearn.cluster import KMeans

# Monthly customer spend (Rs.) — no labels provided!
spend = np.array([[100], [120], [140], [800], [850], [900]])

km = KMeans(n_clusters=2, n_init=10, random_state=42)
km.fit(spend)

centers = sorted(km.cluster_centers_.flatten())
print("Cluster 1 Centroid (Budget) : Rs.", round(centers[0], 1))
print("Cluster 2 Centroid (VIP)    : Rs.", round(centers[1], 1))`,
                        output: `Cluster 1 Centroid (Budget) : Rs. 120.0
Cluster 2 Centroid (VIP)    : Rs. 850.0`,
                        dryRun: "Without ever being told who is 'Budget' vs 'VIP', K-Means grouped <code>[100, 120, 140]</code> around center <code>₹120.0</code> and <code>[800, 850, 900]</code> around center <code>₹850.0</code>!"
                    },
                    {
                        heading: "🎓 Your Data Science Career Mastery Roadmap",
                        bullets: [
                            "<strong>Data Wrangling Fluency:</strong> SQL joins/aggregations, NumPy vectorization, Pandas <code>groupby</code>/<code>merge</code>, missing-value imputation, and outlier detection.",
                            "<strong>Statistical &amp; Visual Rigor:</strong> Mean vs Median, Percentiles/IQR, Sample Std Dev (<code>ddof=1</code>), Z-Scores, Correlation vs Causality, OLS P-Values (<code>&lt; 0.05</code>), and R²/MAE/RMSE.",
                            "<strong>Next Portfolio Milestones:</strong> Build 3 end-to-end projects using real CSVs — (1) <strong>EDA &amp; Dashboard</strong> (Pandas + Matplotlib/Seaborn), (2) <strong>Price/Sales Forecaster</strong> (Scikit-Learn Regression), and (3) <strong>Customer Churn Classifier</strong> (Logistic Regression / Random Forest)!"
                        ]
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Grouping customers into 3 spending tiers when NO pre-existing tier labels exist is an example of:",
                    options: [
                        "Supervised Linear Regression",
                        "Supervised Classification",
                        "Unsupervised Clustering (e.g., K-Means)",
                        "Hypothesis P-Value Testing"
                    ],
                    correctIndex: 2,
                    explanation: "Clustering discovers natural groups in unlabeled data — the hallmark of Unsupervised Learning."
                }
            }
        ]
    }
];
