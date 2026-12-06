import os
from dotenv import load_dotenv
from pymongo import MongoClient
from gridfs import GridFSBucket

fs = GridFSBucket(database)
# Load environment variables
load_dotenv()

MONGODB_URL = os.getenv("MONGODB_URL")
DATABASE_NAME = os.getenv("DATABASE_NAME")

# Validate configuration
if not MONGODB_URL or not DATABASE_NAME:
    raise ValueError("MongoDB configuration is missing!")

# Create MongoDB client
client = MongoClient(
    MONGODB_URL,
    serverSelectionTimeoutMS=5000
)

# Select database and collection
database = client[DATABASE_NAME]
documents_collection = database["documents"]


def test_connection():
    try:
        client.admin.command("ping")
        print("MongoDB Atlas connected successfully!")
        return True

    except Exception as error:
        print("MongoDB connection failed:", error)
        return False
