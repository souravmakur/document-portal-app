import { useState } from "react";

function DocumentForm({ onAddDocument }) {
  const [docName, setDocName] = useState("");
  const [docType, setDocType] = useState("PDF");
  const [docDept, setDocDept] = useState("HR");

  function handleSubmit(e) {
    e.preventDefault();

    if (!docName.trim()) return;

    onAddDocument({
      name: docName.trim(),
      type: docType,
      department: docDept,
    });

    setDocName("");
  }

  return (
    <div className="doc-form-section">
      <h2>Add New Document</h2>

      <form className="doc-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="New document name..."
          value={docName}
          onChange={(e) => setDocName(e.target.value)}
        />

        <select
          value={docType}
          onChange={(e) => setDocType(e.target.value)}
        >
          <option value="PDF">PDF</option>
          <option value="Excel">Excel</option>
          <option value="Word">Word</option>
        </select>

        <select
          value={docDept}
          onChange={(e) => setDocDept(e.target.value)}
        >
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Engineering">Engineering</option>
        </select>

        <button className="btn-primary" type="submit">
          Add Document
        </button>
      </form>
    </div>
  );
}

export default DocumentForm;
