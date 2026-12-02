import { FileSpreadsheet, FileText, Eye, Pencil, Trash2, MoreVertical } from "lucide-react";

export default function DocumentCard({ document, onView, onEdit, onDelete }) {
  const isExcel = document.type === "Excel";
  const Icon = isExcel ? FileSpreadsheet : FileText;
  return (
    <article className="document-card">
      <div className="card-topline">
        <div className={`file-icon ${isExcel ? "excel" : document.type === "Word" ? "word" : "pdf"}`}>
          <Icon size={23} />
        </div>
        <span className="file-kind">{document.type}</span>
        <button className="icon-button card-menu" title="More actions" onClick={onEdit}><MoreVertical size={19} /></button>
      </div>
      <h3 title={document.name}>{document.name}</h3>
      <div className="tag-row">
        <span className={`tag dept-${document.department.toLowerCase()}`}>{document.department}</span>
        <span className="tag muted-tag">{document.type}</span>
      </div>
      <div className="card-actions">
        <button className="button primary small" onClick={onView}><Eye size={15} /> View</button>
        <button className="button secondary small" onClick={onEdit}><Pencil size={14} /> Edit</button>
        <button className="button danger small" onClick={onDelete}><Trash2 size={14} /> Delete</button>
      </div>
    </article>
  );
}
