import { useState, useEffect } from "react";

const initialDocuments = [
  { id: 1, name: "Employee Handbook.pdf", type: "PDF", department: "HR" },
  { id: 2, name: "Financial Report.xlsx", type: "Excel", department: "Finance" },
  { id: 3, name: "Project Plan.pdf", type: "PDF", department: "Engineering" },
  { id: 4, name: "Leave Policy.pdf", type: "PDF", department: "HR" },
];

function App() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [selectedDept, setSelectedDept] = useState("All");
  const [docName, setDocName] = useState("");
  const [docType, setDocType] = useState("PDF");
  const [docDept, setDocDept] = useState("HR");
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState("");

  useEffect(() => {
    async function loadDocuments() {
      try {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        const savedDocs = localStorage.getItem("documents");

        if (savedDocs) {
          setDocuments(JSON.parse(savedDocs));
        } else {
          setDocuments(initialDocuments);
        }
      } catch (err) {
        setError("Failed to load documents.");
      } finally {
        setLoading(false);
      }
    }

    loadDocuments();
  }, []);

  // Save updated documents to localStorage after initial loading finishes
  useEffect(() => {
    if (!loading) {
      localStorage.setItem("documents", JSON.stringify(documents));
    }
  }, [documents, loading]);

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch = doc.name
      .toLowerCase()
      .includes(searchText.toLowerCase());
    const matchesDept =
      selectedDept === "All" || doc.department === selectedDept;
    return matchesSearch && matchesDept;
  });

  function handleAddDocument(e) {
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

    const newDoc = {
      id: Date.now(),
      name: docName.trim(),
      type: docType,
      department: docDept,
    };

    setDocuments([...documents, newDoc]);
    setDocName("");
  }

  function handleDeleteDocument(id) {
    // Keeps every document except the one matching the clicked id
    setDocuments(documents.filter((doc) => doc.id !== id));

    // If the deleted document is currently open in the preview box, close it
    if (selectedDoc && selectedDoc.id === id) {
      setSelectedDoc(null);
    }

    // If the deleted document was being edited, exit edit mode
    if (editingId === id) {
      setEditingId(null);
      setEditingName("");
    }
  }

  function handleStartEdit(doc) {
    setEditingId(doc.id);
    setEditingName(doc.name);
  }

  function handleSaveEdit(id) {
    if (!editingName.trim()) return;

    const updatedName = editingName.trim();

    // Update only the matching document's name without mutating state
    setDocuments(
      documents.map((doc) =>
        doc.id === id ? { ...doc, name: updatedName } : doc
      )
    );

    // Keep the preview box synced if this document is currently selected
    if (selectedDoc && selectedDoc.id === id) {
      setSelectedDoc({ ...selectedDoc, name: updatedName });
    }

    setEditingId(null);
    setEditingName("");
  }

  return (
    <div>
      <h1>Document Portal</h1>

      <input
        type="text"
        placeholder="search document..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />

      <select
        value={selectedDept}
        onChange={(e) => setSelectedDept(e.target.value)}
      >
        <option value="All">All</option>
        <option value="HR">HR</option>
        <option value="Finance">Finance</option>
        <option value="Engineering">Engineering</option>
      </select>

      {loading && <p>Loading documents...</p>}
      {error && <p>{error}</p>}

      {!loading &&
        !error &&
        filteredDocuments.map((document) =>
          editingId === document.id ? (
            <div key={document.id}>
              <input
                type="text"
                value={editingName}
                onChange={(e) => setEditingName(e.target.value)}
              />
              <button onClick={() => handleSaveEdit(document.id)}>Save</button>
              <button
                onClick={() => {
                  setEditingId(null);
                  setEditingName("");
                }}
              >
                Cancel
              </button>
            </div>
          ) : (
            <DocumentCard
              key={document.id}
              id={document.id}
              name={document.name}
              type={document.type}
              department={document.department}
              onDelete={handleDeleteDocument}
              onSelect={() => setSelectedDoc(document)}
              onEdit={() => handleStartEdit(document)}
            />
          )
        )}

      {!loading && !error && filteredDocuments.length === 0 && (
        <p>No documents found.</p>
      )}

      {selectedDoc && (
        <div>
          <h2>Document Preview</h2>
          <p>Name: {selectedDoc.name}</p>
          <p>Type: {selectedDoc.type}</p>
          <p>Department: {selectedDoc.department}</p>
          <button onClick={() => setSelectedDoc(null)}>Close</button>
        </div>
      )}

      <form onSubmit={handleAddDocument}>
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

        <button type="submit">Add Document</button>
      </form>
    </div>
  );
}

function DocumentCard({
  id,
  name,
  type,
  department,
  onDelete,
  onSelect,
  onEdit,
}) {
  return (
    <div>
      <h3>{name}</h3>
      <p>Type: {type}</p>
      <p>Department: {department}</p>
      <button onClick={onSelect}>View</button>
      <button onClick={onEdit}>Edit</button>
      <button onClick={() => onDelete(id)}>Delete</button>
    </div>
  );
}
// function DocumentCard(props) {
//   return (
//     <div>
//       <h3>{props.name}</h3>
//       <p>{props.type}</p>               Also a way
//       <p>{props.department}</p>
//     </div>
//   );
// }

export default App;