from sqlalchemy import Column, String, Integer, BigInteger, Boolean, DateTime
from sqlalchemy.dialects.postgresql import UUID, ARRAY, JSONB
from sqlalchemy.sql import func
import uuid
from app.core.database import Base

class UserProfile(Base):
    __tablename__ = "user_profiles"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    session_id = Column(String(255), unique=True, nullable=False, index=True)
    user_type = Column(String(50), nullable=True)
    income_bracket = Column(String(50), nullable=True)
    primary_goal = Column(String(100), nullable=True)
    risk_profile = Column(String(50), nullable=True)
    language = Column(String(10), default="en")
    monthly_income = Column(BigInteger, nullable=True)
    monthly_expenses = Column(BigInteger, nullable=True)
    current_savings = Column(BigInteger, nullable=True)
    insurance_cover = Column(BigInteger, default=0)
    mf_invested = Column(BigInteger, default=0)
    et_products_active = Column(JSONB, nullable=True)
    et_products_recommended = Column(JSONB, nullable=True)
    onboarding_path = Column(JSONB, nullable=True)
    financial_gaps = Column(JSONB, nullable=True)
    profile_complete = Column(Boolean, default=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now(), server_default=func.now())

class SignalEvent(Base):
    __tablename__ = "signal_events"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    session_id = Column(String(255), index=True)
    event_type = Column(String(100))
    intent_category = Column(String(100))
    score_added = Column(Integer)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class OfferHistory(Base):
    __tablename__ = "offer_history"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    session_id = Column(String(255), index=True)
    offer_type = Column(String(100))
    offer_message = Column(String)
    status = Column(String(50), default="shown")
    created_at = Column(DateTime(timezone=True), server_default=func.now())
