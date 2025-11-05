
import { SlideContent } from './types';

export const fullPythonCode = `
import pandas as pd

def calculate_relative_humidity(air_temp, dew_point):
    """Calculates relative humidity using the Magnus formula."""
    specific_humidity = 6.11 * (10 ** ((7.5 * dew_point) / (237.3 + dew_point)))
    saturation_point = 6.11 * (10 ** ((7.5 * air_temp) / (237.3 + air_temp)))
    if saturation_point == 0:
        return 0.0
    relative_humidity = (specific_humidity / saturation_point) * 100
    return relative_humidity

def predict_rainfall():
    """Main function to run the rainfall prediction program."""
    try:
        n = int(input("Enter number of readings: "))
        if n <= 0:
            print("Number of readings must be a positive integer.")
            return
    except ValueError:
        print("Invalid input for the number of readings.")
        return

    data = []
    for i in range(n):
        try:
            input_str = input(f"Enter AirTemp DewPoint for reading {i+1}: ")
            air_temp, dew_point = map(int, input_str.split())

            # 🟡 Input validation
            if not (23 <= air_temp <= 28):
                print(f"Air temperature {air_temp}°C is out of range (23–28°C). Skipping entry.")
                continue
            if not (7 <= dew_point <= 16):
                print(f"Dew point {dew_point}°C is out of range (7–16°C). Skipping entry.")
                continue

            rh = calculate_relative_humidity(air_temp, dew_point)
            data.append({'AirTemp': air_temp, 'DewPoint': dew_point, 'RelHumidity': rh})

        except ValueError:
            print(f"Invalid input on line {i+1}. Please enter two integers separated by a space.")
            continue

    if not data:
        print("No valid data was entered to process.")
        return

    # 🟢 Use Pandas DataFrame
    df = pd.DataFrame(data)
    df_sorted = df.sort_values(by='RelHumidity', ascending=True).reset_index(drop=True)

    print("\\nSorted list of relative humidity:")
    print(df_sorted.to_string(index=False, formatters={'RelHumidity': '{:.2f}'.format}))

    highest = df_sorted.iloc[-1]
    print("\\nHighest relative humidity:")
    print(f"Value: {highest['RelHumidity']:.2f}%")
    print(f"Air Temperature: {highest['AirTemp']}°C")
    print(f"Dew Point Temperature: {highest['DewPoint']}°C")

    HIGH_HUMIDITY_THRESHOLD = 60.0
    is_humidity_high = highest['RelHumidity'] > HIGH_HUMIDITY_THRESHOLD

    if len(df_sorted) > 1:
        is_temp_dropping = df_sorted.iloc[-1]['AirTemp'] < df_sorted.iloc[-2]['AirTemp']
    else:
        is_temp_dropping = False

    print("\\nPrediction:")
    if is_humidity_high and is_temp_dropping:
        print("Chance of rainfall is High")
    else:
        print("Chance of rainfall is Low")

if __name__ == "__main__":
    predict_rainfall()
`;

export const presentationData: SlideContent[] = [
  {
    id: 1,
    type: 'title',
    title: 'Rainfall Prediction using Sorting and Pandas',
    subtitle: 'BACSE101 Problem Solving using Python',
    presenters: [
      'Pratik Ambastha (25BCE0337)',
      'Eshan Srivastava (25BCE0349)',
      'Snehansh Tiwari (25BCE0340)',
      'Adarsh Kumar Singh (25BCE0401)',
      'Arunya Srivastava (25BCE0344)',
    ],
    supervisor: 'Prof. Ramesh Babu Vemuluri',
    imageUrl: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI5NiIgaGVpZ2h0PSI5NiIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNhM2U2MzUiIHN0cm9rZS13aWR0aD0iMS41IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGNsYXNzPSJsdWNpZGUgbHVjaWRlLWdyYWR1YXRpb24tY2FwIj48cGF0aCBkPSJNMjIgMTB2Nk0yIDEwbDEwLTUgMTAgNS0xMCA1eiIvPjxwYXRoIGQ9Ik02IDEydjVjMyAzIDkgMyAxMiAwdj01Ii8+PC9zdmc+',
  },
  {
    id: 2,
    type: 'agenda',
    title: 'Presentation Outline',
    bulletPoints: [
      '1. Project Overview',
      '2. The Problem Statement',
      '3. Core Formulas & I/O',
      '4. Background Concepts',
      '5. Project Objectives',
      '6. Why Pandas?',
      '7. Core Logic & Flow',
      '8. Live Demo',
      '9. Challenges & Solutions',
      '10. Future Improvements',
      '11. Conclusion',
    ],
  },
  {
    id: 3,
    sectionId: '1',
    type: 'content',
    title: 'Project Overview',
    subtitle: 'What We Built and Why',
    bulletPoints: [
      'A Python command-line tool to predict the likelihood of rainfall based on user-provided data.',
      {
        heading: 'Input:',
        points: ['Pairs of Air Temperature and Dew Point Temperature.'],
      },
      {
        heading: 'Processing:',
        points: [
          'Calculates Relative Humidity (RH) using meteorological formulas.',
          'Utilizes the Pandas library for efficient data handling and analysis.',
          'Sorts the data based on Relative Humidity.',
        ],
      },
      {
        heading: 'Output:',
        points: ['A prediction of a "High" or "Low" chance of rainfall.'],
      },
    ],
  },
  {
    id: 4,
    sectionId: '2',
    type: 'content',
    title: 'The Problem Statement',
    subtitle: 'Defining the Prediction Logic',
    bulletPoints: [
      'The core task is to predict if the chance of rainfall is "High" or "Low" based on a series of temperature readings.',
      {
        heading: 'Prediction Conditions:',
        points: ['The chance of rainfall is considered HIGH only when both of the following conditions are met:']
      },
      {
        heading: '1. High Relative Humidity',
        points: ['The final reading must have a relative humidity above a certain threshold (e.g., 60%).']
      },
       {
        heading: '2. Dropping Temperature',
        points: ['The temperature of the reading with the highest humidity must be lower than the temperature of the reading with the second-highest humidity.']
      },
    ]
  },
  {
    id: 5,
    sectionId: '3',
    type: 'content',
    title: 'The Core Formulas',
    subtitle: 'Calculating Relative Humidity',
    bulletPoints: [
       {
        heading: 'Saturation Point',
        points: [
          'Calculates the maximum moisture the air can hold at a given Air Temperature.',
          'Formula: 6.11 * 10^(7.5 * AirTemp) / (237.3 + AirTemp)'
        ]
      },
      {
        heading: 'Specific Humidity',
        points: [
          'Calculates the actual amount of moisture in the air, based on the Dew Point Temperature.',
          'Formula: 6.11 * 10^(7.5 * DewPoint) / (237.3 + DewPoint)'
        ]
      },
      {
        heading: 'Relative Humidity (%)',
        points: [
          'The ratio of actual moisture to the maximum possible moisture, expressed as a percentage.',
          'Formula: (Specific Humidity / Saturation Point) * 100'
        ]
      },
    ]
  },
  {
    id: 6,
    sectionId: '3',
    type: 'content',
    title: 'I/O Specification',
    subtitle: 'Input Requirements and Expected Output',
    bulletPoints: [
      {
        heading: 'Input Format',
        points: [
          "An integer 'N' for the number of readings.",
          "N lines, each with two integers:",
          "  - Air Temperature (valid range: 23°C to 28°C)",
          "  - Dew Point Temperature (valid range: 7°C to 16°C)"
        ]
      },
      {
        heading: 'Output Format',
        points: [
          'A formatted table of all valid readings, sorted by relative humidity.',
          'The details of the reading with the highest humidity.',
          'A final prediction statement: "Chance of rainfall is High" or "Chance of rainfall is Low".'
        ]
      },
    ]
  },
  {
    id: 7,
    sectionId: '4',
    type: 'content',
    title: 'Background Concepts',
    subtitle: 'The Science of Rain',
    bulletPoints: [
      'Relative Humidity (RH): The amount of moisture in the air as a percentage of the maximum it can hold. High RH means the air is nearly saturated.',
      {
        heading: 'The Core Principle:',
        points: [
          'Rainfall is likely when:',
          '1. Relative Humidity is high.',
          '2. Air Temperature is dropping, forcing the saturated air to release its moisture.',
        ],
      },
      'Our program models this fundamental meteorological relationship.',
    ],
  },
  {
    id: 8,
    sectionId: '5',
    type: 'content',
    title: 'Project Objectives',
    subtitle: 'Our Goals for this Project',
    bulletPoints: [
      {
        heading: 'Our Key Objectives Were:',
        points: [
          'Accept and validate multiple user inputs within specified ranges.',
          'Accurately implement meteorological formulas to calculate Relative Humidity.',
          'Use an efficient method (Pandas) to store and sort the data.',
          'Implement the prediction algorithm based on humidity and temperature trends.',
          'Present all results clearly to the user.',
        ],
      },
    ],
  },
  {
    id: 9,
    sectionId: '6',
    type: 'content',
    title: 'Why Pandas?',
    subtitle: 'Choosing the Right Tool for the Job',
    intro: 'Pandas is a powerful Python library for data analysis. We chose it for several key reasons:',
    bulletPoints: [
      {
        heading: 'Structured Data Handling:',
        points: ['Use DataFrames for clean, table-like data structures.'],
      },
      {
        heading: 'Powerful Sorting:',
        points: ["Efficiently sort data by any column with `df.sort_values()`."],
      },
      {
        heading: 'Enhanced Readability & Simplicity:',
        points: ["Simplify data access with intuitive indexing like `df.iloc[-1]`."],
      },
      {
        heading: 'Easy Output Formatting:',
        points: ["Easily print formatted tables using `df.to_string()`."],
      },
    ],
  },
   {
    id: 10,
    sectionId: '7',
    type: 'flowchart',
    title: 'Main Program Flow',
    subtitle: 'A Step-by-Step Look at the Logic',
    flowchart: [
      { label: 'Start', description: 'Begin the `predict_rainfall` function.' },
      { label: 'Get Input', description: 'Read the number of entries (N).' },
      { label: 'Collect & Validate Data', description: 'Loop N times, asking for Air Temp & Dew Point, and validate inputs.' },
      { label: 'Create DataFrame', description: 'Convert the list of valid data into a Pandas DataFrame.' },
      { label: 'Sort by Humidity', description: 'Sort the DataFrame based on the `RelHumidity` column in ascending order.' },
      { label: 'Analyze & Predict', description: 'Check if humidity is high AND temperature is dropping between the two most humid readings.' },
      { label: 'Output', description: 'Print the final prediction ("High" or "Low" chance of rain).' },
      { label: 'End', description: 'Program finishes.' }
    ]
  },
  {
    id: 11,
    sectionId: '7',
    type: 'code',
    title: 'Making the Final Prediction',
    subtitle: 'Implementation: Prediction Algorithm',
    code: `
# Get the row with the highest humidity
highest = df_sorted.iloc[-1] 

# Condition 1: Is humidity above the threshold?
is_humidity_high = highest['RelHumidity'] > 60.0

# Condition 2: Is temperature dropping?
is_temp_dropping = False
if len(df_sorted) > 1:
    second_highest = df_sorted.iloc[-2]
    is_temp_dropping = highest['AirTemp'] < second_highest['AirTemp']

# Final Decision
if is_humidity_high and is_temp_dropping:
    print("Chance of rainfall is High")
else:
    print("Chance of rainfall is Low")
    `,
    codeDescription: 'Our logic checks if the trend is towards colder, more humid conditions by comparing the top two humidity readings.'
  },
  {
    id: 12,
    sectionId: '8',
    type: 'code',
    title: 'Demo: Input Validation',
    subtitle: 'Showcasing the try-except functionality for invalid input.',
    code: `
PS C:\\Users\\DELL\\Desktop\\api\\code> python -u "c:\\Users\\DELL\\Desktop\\api\\code\\Rainfall Predictor.py"
5
10 20 30 40 50 40
Invalid input on line 2. Please enter two integers separated by a space.
20 30
30 23
12 123
34 23
Sorted list of relative humidity:
Relative Humidity: 52.82%, Air Temperature: 34°C, Dew Point Temperature: 23°C
Relative Humidity: 66.21%, Air Temperature: 30°C, Dew Point Temperature: 23°C
Relative Humidity: 181.46%, Air Temperature: 20°C, Dew Point Temperature: 30°C
Relative Humidity: 15825.43%, Air Temperature: 12°C, Dew Point Temperature: 123°C

Highest relative humidity:
Value: 15825.43%
Air Temperature: 12°C
Dew Point Temperature: 123°C

Prediction:
Chance of rainfall is Low`,
    codeLanguage: 'shell',
  },
  {
    id: 13,
    sectionId: '8',
    type: 'code',
    title: 'Demo: High Chance Prediction',
    subtitle: 'A scenario resulting in a "High" chance of rainfall prediction.',
    code: `
PS C:\\Users\\DELL\\Desktop\\api\\code> python -u "c:\\Users\\DELL\\Desktop\\api\\code\\Rainfall Predictor.py"
3
24 10
25 11
23 16
Sorted list of relative humidity:
Relative Humidity: 41.15%, Air Temperature: 24°C, Dew Point Temperature: 10°C
Relative Humidity: 41.44%, Air Temperature: 25°C, Dew Point Temperature: 11°C
Relative Humidity: 64.72%, Air Temperature: 23°C, Dew Point Temperature: 16°C

Highest relative humidity:
Value: 64.72%
Air Temperature: 23°C
Dew Point Temperature: 16°C

Prediction:
Chance of rainfall is High`,
    codeLanguage: 'shell',
  },
  {
    id: 14,
    sectionId: '8',
    type: 'code',
    title: 'Demo: Humidity Threshold Trigger',
    subtitle: 'An input scenario that triggers the HIGH_HUMIDITY_THRESHOLD of 60.0.',
    code: `
PS C:\\Users\\DELL\\Desktop\\api\\code> python -u "c:\\Users\\DELL\\Desktop\\api\\code\\Rainfall Predictor.py"
3
26 12
25 15
24 16
Sorted list of relative humidity:
Relative Humidity: 41.73%, Air Temperature: 26°C, Dew Point Temperature: 12°C
Relative Humidity: 53.84%, Air Temperature: 25°C, Dew Point Temperature: 15°C
Relative Humidity: 60.94%, Air Temperature: 24°C, Dew Point Temperature: 16°C

Highest relative humidity:
Value: 60.94%
Air Temperature: 24°C
Dew Point Temperature: 16°C

Prediction:
Chance of rainfall is High`,
    codeLanguage: 'shell',
  },
  {
    id: 15,
    sectionId: '8',
    type: 'demo',
    title: 'Program in Action',
    subtitle: 'Demo: High Chance of Rain',
    demo: {
      readings: [
        { label: 'Reading 1', temp: 26, dew: 12, humidity: 41.28 },
        { label: 'Reading 2', temp: 25, dew: 15, humidity: 53.84 },
        { label: 'Reading 3', temp: 24, dew: 16, humidity: 60.94 },
      ],
      outputAnalysis: [
            'The reading `24 16` gives the highest humidity (60.94%).',
            'The reading `25 15` gives the second-highest (53.84%).',
            'Humidity Check: 60.94% is > 60% threshold. (PASS)',
            'Temperature Check: The temperature at highest humidity (24°C) is less than the temp at second-highest (25°C). (PASS)',
        ],
      result: 'Both conditions are met, so the prediction is High.'
    }
  },
  {
    id: 16,
    sectionId: '9',
    type: 'content',
    title: 'Overcoming Hurdles',
    subtitle: 'Challenges Faced & Our Solutions',
    bulletPoints: [
        {
            heading: 'Challenge 1: Robust Input Validation',
            points: ['Problem: Handling invalid user inputs (types, ranges).', 'Solution: Used `try-except` for type errors and `if` conditions for value ranges, skipping bad data.']
        },
        {
            heading: 'Challenge 2: Effective Data Management',
            points: ['Problem: Managing related data points with basic lists was complex.', 'Solution: Adopted Pandas DataFrames to simplify data storage, sorting, and retrieval.']
        },
        {
            heading: 'Challenge 3: Defining "Temperature Drop" Logic',
            points: ['Problem: How to best determine a cooling trend from the data?', 'Solution: Compared the temperature of the highest humidity reading against the second-highest to detect a cooling trend.']
        }
    ]
  },
  {
    id: 17,
    sectionId: '10',
    type: 'content',
    title: 'Future Improvements',
    subtitle: 'Taking the Project to the Next Level',
    bulletPoints: [
      {
        heading: 'Graphical User Interface (GUI)',
        points: ['Develop a desktop or web app for a more user-friendly experience, replacing the command line.'],
      },
      {
        heading: 'Live Weather API Integration',
        points: ["Fetch real-time weather data from an online API instead of manual entry."],
      },
      {
        heading: 'Machine Learning Model',
        points: ["Train a model on historical weather data to make more accurate, probability-based predictions."],
      },
      {
        heading: 'Expanded Data Points',
        points: ["Incorporate other factors like wind speed, atmospheric pressure, and cloud cover for a more robust analysis."],
      },
    ],
  },
  {
    id: 18,
    sectionId: '11',
    type: 'conclusion',
    title: 'Project Summary',
    subtitle: 'Conclusion',
    bulletPoints: [
      'We successfully developed a Python tool that predicts rainfall by analyzing temperature and humidity.',
      'The project demonstrates practical application of core programming concepts like functions, data validation, and algorithms.',
      'The integration of the Pandas library significantly improved our code\'s structure, readability, and efficiency.',
      'The final program effectively models a real-world meteorological principle in a simple and logical manner.'
    ],
  },
];
