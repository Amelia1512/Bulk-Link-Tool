import Papa from "papaparse";
import { useState } from "react";

function BulkLinkTool() {
  const [log, setLog] = useState("");

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLog("Reading file...");

    Papa.parse(file, {
      skipEmptyLines: true,
      complete: function (results) {
        const rawRows = results.data.slice(1); // Skip original header
        setLog("Remapping columns...");

        const columnIndexMapping = [
          ["Id", 1], ["Name", 2], ["Link Text", 3], ["Description", 7],
          ["Keywords", 8], ["Destination Url", 6], ["Archive Url", 17],
          ["Deep Linking", 11], ["Javascript Only", 12], ["Language", 20],
          ["Publisher Group", 13], ["Promotion", 18], ["Coupon Code", 19],
          ["Available Date", 14], ["Start Date", 15], ["End Date", 16],
        ];

        const blankCols = [
          "Event", "Available Time", "Start Time", "End Time",
          "Mobile Optimized", "Link Parameters", "Targeted Countries",
        ];

        const newHeader = columnIndexMapping.map(c => c[0]).concat(blankCols);

        const mappedRows = rawRows.map(row => {
          const mapped = columnIndexMapping.map(([, i]) => row[i] || "");
          return mapped.concat(Array(blankCols.length).fill(""));
        });

        const finalCsv = Papa.unparse([newHeader, ...mappedRows]);

        const blob = new Blob([finalCsv], { type: "text/csv" });
        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = "remapped_file.csv";
        a.click();

        setLog("✅ Done! File downloaded.");
      }
    });
  };

  return (
    <div className="container">
    <p style ={{ marginBottom: '5rem' }}>
        Select your downloaded link CSV file to automatically remap and reorder columns for bulk link importing. 
        The tool will generate a new CSV with the correct format for your workflow.  
    </p>
      <input
        type="file"
        accept=".csv"
        onChange={handleFileUpload}
        className="fileInput"
      />
      <p>{log}</p>
    </div>
  );
}

export default BulkLinkTool;