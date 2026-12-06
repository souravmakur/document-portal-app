from fastapi import APIRouter, UploadFile, File, HTTPException
from app.database import fs, documents_collection
from datetime import datetime
from bson import ObjectId
from typing import List
from fastapi import Query
from app.schemas.document import DocumentResponse

router = APIRouter(
    prefix="/documents",
    tags=["Documents"]
)

ALLOWED_EXTENTIONS = [".pdf", ".docx", ".xlsx"]

@router.get("/", response_model=List[DocumentResponse])
def get_documents(
    skip: int = Query(default=0, ge=0),
    limit: int = Query(default=10, ge=1, le=100)    
):
    documents = documents_collection.find().skip(skip).limit(limit)
    
    result = []
    
    for document in documents:

        result.append({
            "id": str(document["_id"]),
            "filename": document["filename"],
            "content_type": document.get("content_type"),
            "file_id": str(document["file_id"]),
            "uploaded_at": document["uploaded_at"]
        })

    return result

@router.get("/{document_id}" , response_model = DocumentResponse)
def get_document(document_id: str):
    
    if not ObjectId.is_valid(document_id):
        raise HTTPException(
            status_code = 400,
            detail = "Invalid document ID"
        )
    
    document = document_collection.find_one(
        {"_id": ObjectId(document_id)}
    )
    
    if not document:
        raise HTTPException(
            status_code = 404,
            detail = "Document not found"
        )

    return{
        "id": str(document["_id"]),
        "filename": document["filename"],
        "content_type": document.get("content_type"),
        "file_id": str(document["file_id"]),
        "uploaded_at": document["uploaded_at"]
    }
@router.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    
    filename = file.filename.lower()
    
    if not any(filename.endswith(ext) for ext in ALLOWED_EXTENTIONS):
        raise HTTPException(
            status_code = 400,
            detail = "Unsupported file format"
        )
        
    file_data = await file.read()
    
    if not file_data:
        raise HTTPException(
            status_code = 400,
            detail = "File is empty"
        )
        
    file_id = fs.upload_from_stream(
        file.filename,
        file_data,
        metadata = {
            "content_type" : file.content_type
        }
    )
    
    document = {
        "filename" : file.filename,
        "content_type": file.content_type,
        "file_id" : file_id,
        "uploaded_at": datetime.utcnow()
    }
    
    result = documents_collection.insert_one(document)
    
    return {
        "message" : str(result.inserted_id),
        "document_id" : str(result.inserted_id),
        "file_id" : str(file_id),
        "filename" : file.filename
    }