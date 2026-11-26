import { useState } from "react";

const documents = [
  { id: 1, name: "Employee Handbook.pdf", type: "PDF", department: "HR" },
  { id: 2, name: "Financial Report.xlsx", type: "Excel", department: "Finance" },
  { id: 3, name: "Project Plan.pdf", type: "PDF", department: "Engineering" },
  { id: 4, name: "Leave Policy.pdf", type: "PDF", department: "HR" },
];

function App(){
  const [searchText , setSearchText] = useState("");

  const filteredDocuments = documents.filter((doc) => 
    doc.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div>
      <h1>Document Portal</h1>

      <input>
        type = "text"
        placeholder = "search document..."
        value = {searchText}
        onChange = {(e) => setSearchText(e.target.value)}
      </input>

      {filteredDocuments.map((document) => (
        <DocumentCard>
          key = {document.id},
          name = {document.name},
          type = {document.type},
          department = {document.department}
        </DocumentCard>
      ))}
    </div>
  );
}

function DocumentCard({name , type, department}){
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