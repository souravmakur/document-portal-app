import { useState } from "react";
import { UploadCloud, Plus } from "lucide-react";

export default function DocumentForm({ onAddDocument }) {
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("HR");
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");

  function submit(event) {
    event.preventDefault();
    if (!file) {
      setError("Choose a PDF, Excel or Word file to add it to the portal.");
      return;
    }
    if (!name.trim()) {
      setError("Enter a document name.");
      return;
    }
    onAddDocument({ name: name.trim(), file, department });
    setName("");
    setFile(null);
    setError("");
    event.target.reset();
  }

  return (
    <section className="panel add-panel">
      <div className="panel-heading"><div className="heading-icon plus"><Plus size={18} /></div><div><h2>Add a document</h2><p>Add a file to your workspace</p></div></div>
      <form onSubmit={submit} className="add-form">
        <label className="field-label">Document name</label>
        <input className="text-input" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Employee Handbook" />
        <label className="field-label">Department</label>
        <select className="text-input" value={department} onChange={(e) => setDepartment(e.target.value)}>
          <option>HR</option><option>Finance</option><option>Engineering</option><option>Operations</option><option>Legal</option>
        </select>
        <label className="upload-zone">
          <UploadCloud size={23} />
          <strong>{file ? file.name : "Choose a document"}</strong>
          <span>PDF, XLS, XLSX or DOCX</span>
          <input type="file" accept=".pdf,.xls,.xlsx,.doc,.docx" onChange={(e) => {
            const selected = e.target.files?.[0] || null;
            setFile(selected);
            if (selected && !name) setName(selected.name);
            setError("");
          }} />
        </label>
        {error && <p className="form-error">{error}</p>}
        <button className="button primary submit-button" type="submit"><Plus size={17} /> Add document</button>
      </form>
    </section>
  );
}
