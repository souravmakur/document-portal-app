import { useEffect, useMemo, useState } from "react";
import { Search, RotateCcw, FileText, Users, Eye, X, FileSpreadsheet, ShieldCheck } from "lucide-react";
import Sidebar from "./components/Sidebar";
import DocumentCard from "./components/DocumentCard";
import DocumentForm from "./components/DocumentForm";
import PDFViewer from "./components/PDFViewer";
import SpreadsheetViewer from "./components/SpreadsheetViewer";
import { deleteFile, getFile, saveFile } from "./utils/fileStore";

const STORAGE_KEY = "document-portal-metadata";
const starterDocuments = [
  { id: "sample-1", name: "Employee Handbook.pdf", type: "PDF", department: "HR", sample: true },
  { id: "sample-2", name: "Financial Report.xlsx", type: "Excel", department: "Finance", sample: true },
  { id: "sample-3", name: "Project Plan.pdf", type: "PDF", department: "Engineering", sample: true },
  { id: "sample-4", name: "Leave Policy.pdf", type: "PDF", department: "HR", sample: true },
];

function loadDocuments() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : starterDocuments;
  } catch {
    return starterDocuments;
  }
}

export default function App() {
  const [documents, setDocuments] = useState(loadDocuments);
  const [activeDepartment, setActiveDepartment] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [selected, setSelected] = useState(null);
  const [previewFile, setPreviewFile] = useState(null);
  const [previewError, setPreviewError] = useState("");
  const [editing, setEditing] = useState(null);
  const [editName, setEditName] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(documents));
  }, [documents]);

  useEffect(() => {
    let objectUrl;
    let cancelled = false;
    async function loadPreview() {
      setPreviewFile(null);
      setPreviewError("");
      if (!selected || selected.sample) return;
      try {
        const file = await getFile(selected.id);
        if (!file) {
          setPreviewError("The original file is unavailable. Please upload it again.");
          return;
        }
        objectUrl = URL.createObjectURL(file);
        if (!cancelled) setPreviewFile(file);
      } catch {
        setPreviewError("Could not open this file.");
      }
    }
    loadPreview();
    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [selected]);

  const departments = useMemo(
    () => [...new Set(documents.map((doc) => doc.department))].sort(),
    [documents]
  );

  const visibleDocuments = useMemo(() => {
    const filtered = documents.filter((doc) => {
      const matchesText = `${doc.name} ${doc.department} ${doc.type}`.toLowerCase().includes(search.toLowerCase());
      const matchesDepartment = activeDepartment === "All" || doc.department === activeDepartment;
      return matchesText && matchesDepartment;
    });
    return [...filtered].sort((a, b) => {
      if (sort === "az") return a.name.localeCompare(b.name);
      if (sort === "za") return b.name.localeCompare(a.name);
      if (sort === "oldest") return String(a.id).localeCompare(String(b.id));
      return 0;
    });
  }, [documents, search, activeDepartment, sort]);

  async function addDocument({ name, file, department }) {
    const extension = name.split(".").pop().toLowerCase();
    const type = ["xls", "xlsx"].includes(extension) ? "Excel" : ["doc", "docx"].includes(extension) ? "Word" : "PDF";
    const id = crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
    const newDocument = { id, name, type, department, sample: false, size: file.size, uploadedAt: new Date().toISOString() };
    await saveFile(id, file);
    setDocuments((prev) => [newDocument, ...prev]);
  }

  async function removeDocument(id) {
    await deleteFile(id);
    setDocuments((prev) => prev.filter((doc) => doc.id !== id));
    if (selected?.id === id) setSelected(null);
  }

  function startEdit(doc) {
    setEditing(doc);
    setEditName(doc.name);
  }

  function saveEdit() {
    if (!editName.trim()) return;
    setDocuments((prev) => prev.map((doc) => doc.id === editing.id ? { ...doc, name: editName.trim() } : doc));
    if (selected?.id === editing.id) setSelected({ ...selected, name: editName.trim() });
    setEditing(null);
    setEditName("");
  }

  function resetDemo() {
    setDocuments(starterDocuments);
    setSelected(null);
    setSearch("");
    setActiveDepartment("All");
    setSort("newest");
    Promise.all(documents.filter((doc) => !doc.sample).map((doc) => deleteFile(doc.id)));
  }

  const pdfCount = documents.filter((doc) => doc.type === "PDF").length;
  const excelCount = documents.filter((doc) => doc.type === "Excel").length;

  return (
    <div className="app-shell">
      <Sidebar activeDepartment={activeDepartment} onDepartmentChange={setActiveDepartment} departments={departments} />
      <main className="main-content">
        <header className="topbar">
          <div className="topbar-status"><span className="status-dot" /> Local demo workspace</div>
          <div className="avatar">SM</div>
        </header>

        <section className="welcome-row">
          <div>
            <div className="eyebrow">YOUR WORKSPACE</div>
            <h1>Document Portal</h1>
            <p>Browse, organize and preview your team's documents.</p>
          </div>
          <div className="secure-pill"><ShieldCheck size={16} /> Access-controlled demo</div>
        </section>

        <section className="stats-grid">
          <div className="stat-card"><div className="stat-icon blue"><FileText /></div><div><span>Total documents</span><strong>{documents.length}</strong></div></div>
          <div className="stat-card"><div className="stat-icon violet"><FileSpreadsheet /></div><div><span>PDF documents</span><strong>{pdfCount}</strong></div></div>
          <div className="stat-card"><div className="stat-icon green"><Users /></div><div><span>Departments</span><strong>{departments.length}</strong></div></div>
        </section>

        <section className="toolbar">
          <label className="search-box"><Search size={19} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search documents, departments…" /></label>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort documents">
            <option value="newest">Recently added</option><option value="oldest">Oldest first</option><option value="az">Name: A to Z</option><option value="za">Name: Z to A</option>
          </select>
          <button className="button secondary" onClick={() => { setSearch(""); setActiveDepartment("All"); setSort("newest"); }}><RotateCcw size={16} /> Clear filters</button>
          <button className="button ghost" onClick={resetDemo}>Reset demo</button>
        </section>

        <div className="content-grid">
          <section className="panel library-panel">
            <div className="panel-heading">
              <div><h2>Documents</h2><p>{visibleDocuments.length} result{visibleDocuments.length === 1 ? "" : "s"} in your library</p></div>
              <span className="count-pill">{documents.length} total</span>
            </div>
            {visibleDocuments.length ? (
              <div className="documents-grid">
                {visibleDocuments.map((doc) => (
                  <DocumentCard key={doc.id} document={doc}
                    onView={() => setSelected(doc)}
                    onEdit={() => startEdit(doc)}
                    onDelete={() => removeDocument(doc.id)} />
                ))}
              </div>
            ) : <div className="empty-state"><FileText size={32} /><h3>No documents found</h3><p>Try another search or department.</p></div>}
          </section>

          <aside className="right-column">
            <section className="panel preview-panel">
              <div className="panel-heading"><div><h2>Document preview</h2><p>View files without leaving the portal</p></div></div>
              {selected ? (
                <div className="preview-content">
                  <div className="selected-file-heading">
                    <div className="selected-file-name"><strong>{selected.name}</strong><span>{selected.department} · {selected.type}</span></div>
                    <button className="icon-button" onClick={() => setSelected(null)} aria-label="Close preview"><X size={18} /></button>
                  </div>
                  {selected.sample ? (
                    <div className="preview-empty"><FileText size={38} /><strong>Sample document</strong><p>Upload a real file with the form below to test the embedded viewer.</p></div>
                  ) : previewError ? <div className="viewer-message">{previewError}</div>
                    : !previewFile ? <div className="viewer-message">Preparing preview…</div>
                    : selected.type === "PDF" ? <PDFViewer file={previewFile} />
                    : selected.type === "Excel" ? <SpreadsheetViewer file={previewFile} />
                    : <div className="preview-empty"><FileText size={36} /><strong>Word preview is not enabled yet</strong><p>DOCX rendering can be added next.</p></div>}
                </div>
              ) : (
                <div className="preview-empty"><Eye size={38} /><strong>Nothing selected</strong><p>Choose a document and select View to preview it here.</p></div>
              )}
            </section>
            <DocumentForm onAddDocument={addDocument} />
          </aside>
        </div>
        <footer className="app-footer">Document Portal · Frontend prototype · Ready for FastAPI integration</footer>
      </main>

      {editing && (
        <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) setEditing(null); }}>
          <form className="edit-modal" onSubmit={(e) => { e.preventDefault(); saveEdit(); }}>
            <div className="panel-heading"><div><h2>Rename document</h2><p>Update the display name</p></div><button type="button" className="icon-button" onClick={() => setEditing(null)}><X size={18} /></button></div>
            <input className="text-input" autoFocus value={editName} onChange={(e) => setEditName(e.target.value)} />
            <div className="modal-actions"><button type="button" className="button secondary" onClick={() => setEditing(null)}>Cancel</button><button type="submit" className="button primary">Save changes</button></div>
          </form>
        </div>
      )}
    </div>
  );
}
