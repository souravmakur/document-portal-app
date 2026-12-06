
from pydantic import BaseModel, Field, ConfigDict
from datetime import datetime
from typing import Optional

class DocumentCreate(BaseModel):
    title: str = Field(
        min_length=3,
        max_length=100
    )

    department: str
    file_type: str
    description: Optional[str] = None

class DocumentResponse(BaseModel):
    id: str
    title: str
    department: str
    file_type: str
    created_at: datetime

class DocumentUpdate(BaseModel):
    title: Optional[str] = Field(
        default=None,
        min_length=3
    )

    department: Optional[str] = None
    description: Optional[str] = None
