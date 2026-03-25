from sqlalchemy import Column, Integer, String, JSON, ForeignKey
from sqlalchemy.orm import relationship
from app.core.database import Base

class Profile(Base):
    __tablename__ = "profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), unique=True, nullable=False)
    
    first_name = Column(String, nullable=True)
    last_name = Column(String, nullable=True)
    
    # Detailed profile elements stored as JSON or text
    income_range = Column(String, nullable=True)
    profession = Column(String, nullable=True)
    interests = Column(JSON, nullable=True)  # e.g., ["finance", "tech"]
    goals = Column(JSON, nullable=True)      # e.g., ["buy house", "learn AI"]
    risk_level = Column(String, nullable=True) # e.g., "medium"
    
    user = relationship("User", back_populates="profile")
