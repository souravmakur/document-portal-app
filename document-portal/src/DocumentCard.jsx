
function DocumentCard({
  id,
  name,
  type,
  department,
  onDelete,
  onSelect,
  onEdit,
}) {
  const fileIcon = type === "Excel" ? "X" : type === "Word" ? "W" : "PDF";

  return (
    <div className="document-card">
      <div className="card-top">
        <div className={`file-icon ${type.toLowerCase()}`}>
          {fileIcon}
        </div>
        <button className="more-button" title="Document actions">⋮</button>
      </div>

      <h3 className="document-name" title={name}>{name}</h3>

      <div className="document-tags">
        <span className={`tag department-tag ${department.toLowerCase()}`}>
          {department}
        </span>
        <span className="tag">{type}</span>
      </div>

      <div className="card-actions">
        <button className="btn-primary" onClick={onSelect}>
          ◉ View
        </button>

        <button className="btn-outline" onClick={onEdit}>
          ✎ Edit
        </button>

        <button className="btn-danger" onClick={() => onDelete(id)}>
          ⌫ Delete
        </button>
      </div>
    </div>
  );
}

export default DocumentCard;
