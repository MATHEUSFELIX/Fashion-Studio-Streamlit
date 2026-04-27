from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Text, func
from .base import Base

class Artifact(Base):
    __tablename__ = 'artifacts'

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey('users.id'), nullable=False)
    name = Column(String, index=True, nullable=False)
    type = Column(String, nullable=False) # 'dashboard' or 'presentation'
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

class ArtifactVersion(Base):
    __tablename__ = 'artifact_versions'

    id = Column(Integer, primary_key=True, index=True)
    artifact_id = Column(Integer, ForeignKey('artifacts.id'), nullable=False)
    version_number = Column(Integer, nullable=False)
    content_url = Column(String, nullable=False) # S3 or MinIO URL
    prompt_used = Column(Text)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
