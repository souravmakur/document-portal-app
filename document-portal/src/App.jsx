import { useState, useEffect } from "react";
import DocumentCard from "./DocumentCard";
import DocumentForm from "./DocumentForm";
import useLocalStorage from "./useLocalStorage";

const initialDocuments = [
  { id: 1, name: "Employee Handbook.pdf", type: "PDF", department: "HR" },
  { id: 2, name: "Financial Report.xlsx", type: "Excel", department: "Finance" },
  { id: 3, name: "Project Plan.pdf", type: "PDF", department: "Engineering" },
  { id: 4, name: "Leave Policy.pdf", type: "PDF", department: "HR" },
];

function App() {
  const [documents, setDocuments] = useLocalStorage("documents", []);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [selectedDept, setSelectedDept] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState("");

  useEffect(() => {
    async function loadDocuments() {
      try {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        if (documents.length === 0) {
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

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch = doc.name
      .toLowerCase()
      .includes(searchText.toLowerCase());
    const matchesDept =
      selectedDept === "All" || doc.department === selectedDept;
    return matchesSearch && matchesDept;
  });

  // Copy before sorting so .sort() never mutates filteredDocuments or state
  const visibleDocuments = [...filteredDocuments].sort((a, b) => {
    if (sortOrder === "asc") {
      return a.name.localeCompare(b.name);
    }
    if (sortOrder === "desc") {
      return b.name.localeCompare(a.name);
    }
    return 0;
  });

  function handleClearFilters() {
    setSearchText("");
    setSelectedDept("All");
    setSortOrder("default");
  }

  function handleResetDefault() {
    localStorage.removeItem("documents");
    setDocuments(initialDocuments);
    setSelectedDoc(null);
    setEditingId(null);
    setEditingName("");
  }

  function handleAddDocument({ name, type, department }) {
    const newDoc = {
      id: Date.now(),
      name,
      type,
      department,
    };

    setDocuments([...documents, newDoc]);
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

      <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
      >
        <option value="default">Sort: Default</option>
        <option value="asc">Name: A to Z</option>
        <option value="desc">Name: Z to A</option>
      </select>

      <button type="button" onClick={handleClearFilters}>
        Clear Filters
      </button>

      <button type="button" onClick={handleResetDefault}>
        Reset to Default
      </button>

      {!loading && !error && (
        <p>
          Showing {visibleDocuments.length} of {documents.length} documents
        </p>
      )}

      {loading && <p>Loading documents...</p>}
      {error && <p>{error}</p>}

      {!loading &&
        !error &&
        visibleDocuments.map((document) =>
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

      {!loading && !error && visibleDocuments.length === 0 && (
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

      <DocumentForm onAddDocument={handleAddDocument} />
    </div>
  );
}

export default App;