import { useEffect, useState } from "react";
import * as XLSX from "xlsx";

export default function SpreadsheetViewer({ file }) {
  const [rows, setRows] = useState([]);
  const [sheets, setSheets] = useState([]);
  const [activeSheet, setActiveSheet] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function readWorkbook() {
      try {
        setError("");
        const buffer = await file.arrayBuffer();
        const workbook = XLSX.read(buffer, { type: "array" });
        if (cancelled) return;
        setSheets(workbook.SheetNames);
        const first = workbook.SheetNames[0];
        setActiveSheet(first);
        setRows(XLSX.utils.sheet_to_json(workbook.Sheets[first], { header: 1, defval: "" }));
      } catch {
        setError("Could not read this spreadsheet. Please check that it is a valid Excel file.");
      }
    }
    readWorkbook();
    return () => { cancelled = true; };
  }, [file]);

  function changeSheet(name) {
    setActiveSheet(name);
    // Workbook is re-read for the selected sheet to keep this component simple.
    file.arrayBuffer().then((buffer) => {
      const workbook = XLSX.read(buffer, { type: "array" });
      setRows(XLSX.utils.sheet_to_json(workbook.Sheets[name], { header: 1, defval: "" }));
    });
  }

  if (error) return <div className="viewer-message">{error}</div>;

  return (
    <div className="sheet-viewer">
      <div className="sheet-tabs">
        {sheets.map((sheet) => <button key={sheet} className={activeSheet === sheet ? "selected" : ""} onClick={() => changeSheet(sheet)}>{sheet}</button>)}
      </div>
      <div className="sheet-table-wrap">
        <table className="sheet-table">
          <tbody>
            {rows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => {
                  const Tag = i === 0 ? "th" : "td";
                  return <Tag key={j}>{String(cell)}</Tag>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="viewer-note">Spreadsheet preview is rendered in the browser. Complex Excel formatting and macros may not be preserved.</p>
    </div>
  );
}
