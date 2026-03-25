from pydantic_settings import BaseSettings
from typing import Optional

class Settings(BaseSettings):
    PROJECT_NAME: str = "AI Life Concierge"
    
    # DB
    DATABASE_URL: str = "postgresql://postgres:postgres@localhost:5432/ai_concierge"
    
    REDIS_URL: str = "redis://localhost:6379/0"
    
    # JWT
    SECRET_KEY: str = "supersecretkey_change_in_production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7 # 7 days
    
    # External APIs
    GROQ_API_KEY: Optional[str] = None
    FINANCE_API_KEY: Optional[str] = None
    NEWS_API_KEY: Optional[str] = None

    class Config:
        env_file = ".env"
        extra = "ignore"

settings = Settings()
