from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import client
from app.routes.documents import router as documents_router

app = FastAPI(
    title = "Document Portal API",                      #FastAPI automatically generates API documentation using
    description= "Backend API for managing documents",  #Swagger and OpenAPI. These parameters are for that.
    version = "1.0.0"                                   #app = FastAPI() is also fine but does not add documentation.
)

app.include_router(documents_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "message": "Document Portal Backend is running!"
    }

@app.get("/health")
def health_check():
    try:
        client.admin.command("ping")
        
        return {
            "status": "healthy",
            "message": "MongoDB Atlas connected successfully!"
        }
    except Exception:
        return {
            "status": "unhealthy",
            "message": "MongoDB connection failed!"
        }