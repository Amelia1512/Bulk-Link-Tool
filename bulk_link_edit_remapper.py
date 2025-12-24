import pandas as pd
from tkinter import Tk
from tkinter.filedialog import askopenfilename

# Hide the root tkinter window and open a file picker
Tk().withdraw()
filename = askopenfilename(
    title="Select your CSV file",
    filetypes=[("CSV files", "*.csv")]
)

# Exit if no file was selected
if not filename:
    print("No file selected. Exiting.")
    exit()

# Load the original CSV
df_raw = pd.read_csv(filename, header=None, skiprows=1)

# Create a mapping from old headers to new headers
column_index_mapping = [
    ("Id", 1),                # Column 2
    ("Name", 2),              # Column 3
    ("Link Text", 3),         # Column 4
    ("Description", 7),       # Column 8
    ("Keywords", 8),          # Column 9
    ("Destination Url", 6),   # Column 7
    ("Archive Url", 17),      # Column 18
    ("Deep Linking", 11),     # Column 12
    ("Javascript Only", 12),  # Column 13
    ("Language", 20),         # Column 21
    ("Publisher Group", 13),  # Column 14
    ("Promotion", 18),        # Column 19
    ("Coupon Code", 19),      # Column 20
    ("Available Date", 14),   # Column 15
    ("Start Date", 15),       # Column 16
    ("End Date", 16),         # Column 17
]

# Select and rename only the needed columns
df = df_raw[[i[1] for i in column_index_mapping]]
df.columns = [i[0] for i in column_index_mapping]

# Add missing columns with empty values
for col in [
    "Event", "Available Time", "Start Time", "End Time", "Mobile Optimized", "Link Parameters", "Targeted Countries"
]:
    df[col] = ""

# Reorder columns
new_order = [
    "Id", "Name", "Link Text", "Description", "Keywords", "Destination Url",
    "Archive Url", "Deep Linking", "Javascript Only", "Language",
    "Publisher Group", "Event", "Promotion", "Coupon Code",
    "Available Date", "Available Time", "Start Date", "Start Time",
    "End Date", "End Time", "Mobile Optimized", "Link Parameters", "Targeted Countries"
]
df = df[new_order]

# Save the cleaned file
df.to_csv("remapped_file.csv", index=False)
