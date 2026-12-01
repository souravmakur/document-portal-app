import { useState } from "react";

function DocumentForm({ onAddDocument }) {
  const [docName, setDocName] = useState("");
  const [docType, setDocType] = useState("PDF");
  const [docDept, setDocDept] = useState("HR");

  function handleSubmit(e) {
    e.preventDefault();
    // Normally in HTML, submitting a <form> causes the browser to
    // reload the page (or send a browser form request).
    // In a React single-page app, a full page reload would
    // wipe out all your React useState data!
    // e.preventDefault() tells the browser: "Don't do your default
    // page-reload behavior for this submit event—let my JavaScript handle it instead."

    if (!docName.trim()) return;

    //  if (!docName.trim()) return;
    //  .trim()
    //   removes leading/trailing spaces,
    //   and ! means "if it IS empty" (not "if it's not available"). So if
    //   the user typed nothing or only spaces ("   "),
    //   docName.trim() is "", !"" is true, and return stops the function
    //   early so you don't add a blank document.

    // Sends the trimmed document details up to App via the callback prop
    onAddDocument({
      name: docName.trim(),
      type: docType,
      department: docDept,
    });

    // Clears the text input after a successful submission
    setDocName("");
  }

  return (
    // Card wrapper for the form section
    <div className="doc-form-section">
      <h2>Add New Document</h2>

      {/* Horizontal flex form row */}
      <form className="doc-form" onSubmit={handleSubmit}>
        {/* Controlled text input for the new document name */}
        <input
          type="text"
          placeholder="New document name..."
          value={docName}
          onChange={(e) => setDocName(e.target.value)}
        />

        {/* Controlled dropdown for document file type */}
        <select
          value={docType}
          onChange={(e) => setDocType(e.target.value)}
        >
          <option value="PDF">PDF</option>
          <option value="Excel">Excel</option>
          <option value="Word">Word</option>
        </select>

        {/* Controlled dropdown for target department */}
        <select
          value={docDept}
          onChange={(e) => setDocDept(e.target.value)}
        >
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Engineering">Engineering</option>
        </select>

        {/* Primary styled submit button */}
        <button className="btn-primary" type="submit">
          Add Document
        </button>
      </form>
    </div>
  );
}

export default DocumentForm;