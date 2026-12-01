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

export default DocumentCard;