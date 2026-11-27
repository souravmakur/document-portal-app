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

  useEffect(() => {
    async function loadDocuments() {
      try {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setDocuments(initialDocuments);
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
        filteredDocuments.map((document) => (
          <DocumentCard
            key={document.id}
            name={document.name}
            type={document.type}
            department={document.department}
          />
        ))}

      {!loading && !error && filteredDocuments.length === 0 && (
        <p>No documents found.</p>
      )}
    </div>
  );
}

function DocumentCard({ name, type, department }) {
  return (
    <div>
      <h3>{name}</h3>
      <p>Type: {type}</p>
      <p>Department: {department}</p>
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