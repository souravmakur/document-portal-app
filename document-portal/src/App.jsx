import { useState } from "react";

const documents = [
  { id: 1, name: "Employee Handbook.pdf", type: "PDF", department: "HR" },
  { id: 2, name: "Financial Report.xlsx", type: "Excel", department: "Finance" },
  { id: 3, name: "Project Plan.pdf", type: "PDF", department: "Engineering" },
  { id: 4, name: "Leave Policy.pdf", type: "PDF", department: "HR" },
];

function App() {
  const [searchText, setSearchText] = useState("");
  const [selected, setSelectedDepartment] = useState("All");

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

      {filteredDocuments.map((document) => (
        <DocumentCard
          key={document.id}
          name={document.name}
          type={document.type}
          department={document.department}
        />
      ))}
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