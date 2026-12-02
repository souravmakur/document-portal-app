# Document Portal — React Frontend

A Vite + React document management frontend, prepared for a later FastAPI backend.

## Features
- Responsive dashboard and department navigation
- Search, department filtering, sorting
- Add PDF, Excel, and Word files
- Edit names and delete documents
- PDF preview using `react-pdf` / PDF.js, with page navigation and zoom
- Excel preview using SheetJS, including worksheet tabs
- Metadata persisted in localStorage
- Uploaded file blobs persisted in IndexedDB
- Demo starter records and reset button

## Run locally
1. Install Node.js (LTS).
2. Extract this project.
3. Open a terminal in the extracted `document-portal` folder.
4. Run:
   ```bash
   npm install
   npm run dev
   ```
5. Open the local URL printed by Vite.

## Notes
- The four initial records are sample metadata only. Upload real files to test the viewers.
- PDF and Excel previews are browser-side previews. DOC/DOCX files can be added to the library, but DOCX rendering is not implemented yet.
- The browser cannot be made download-proof. Hiding download controls does not prevent users from retrieving data, using developer tools, taking screenshots, or copying displayed content.
- For production, connect the frontend to FastAPI with authentication and authorization, private file storage, server-side access checks, audit logging, and short-lived access URLs or authenticated streaming. Do not expose a public file-storage URL and do not rely on frontend restrictions for security.
- This is a frontend prototype; no backend or authentication is included yet.
