import { useEffect, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

export default function PDFViewer({ file }) {
  const [pages, setPages] = useState(0);
  const [page, setPage] = useState(1);
  const [scale, setScale] = useState(1);

  useEffect(() => { setPage(1); setPages(0); }, [file]);

  return (
    <div className="pdf-viewer">
      <div className="viewer-toolbar">
        <div className="viewer-page-controls">
          <button className="icon-button" disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}><ChevronLeft size={18} /></button>
          <span>{pages ? `${page} / ${pages}` : "Loading pages…"}</span>
          <button className="icon-button" disabled={!pages || page >= pages} onClick={() => setPage((p) => Math.min(pages, p + 1))}><ChevronRight size={18} /></button>
        </div>
        <div className="viewer-zoom">
          <button className="icon-button" onClick={() => setScale((s) => Math.max(.6, +(s - .1).toFixed(1)))}><ZoomOut size={17} /></button>
          <span>{Math.round(scale * 100)}%</span>
          <button className="icon-button" onClick={() => setScale((s) => Math.min(1.6, +(s + .1).toFixed(1)))}><ZoomIn size={17} /></button>
        </div>
      </div>
      <div className="pdf-canvas">
        <Document file={file} onLoadSuccess={({ numPages }) => setPages(numPages)}
          loading={<div className="viewer-message">Loading PDF…</div>}
          error={<div className="viewer-message">Unable to render this PDF. Check that it is a valid PDF file.</div>}>
          <Page pageNumber={page} scale={scale} renderTextLayer renderAnnotationLayer />
        </Document>
      </div>
      <p className="viewer-note">Preview mode. Browser-level copying or capture cannot be completely prevented.</p>
    </div>
  );
}
