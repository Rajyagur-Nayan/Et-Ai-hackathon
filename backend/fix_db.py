import os
from sqlalchemy import create_engine, text
from app.core.config import settings
import sys
def fix_database():
    db_url = os.environ.get("DATABASE_URL")
    if not db_url:
        print("Error: DATABASE_URL environment variable is not set in this terminal.")
        sys.exit(1)
        
    print(f"Connecting to {db_url.split('@')[0]}@...")
    try:
        engine = create_engine(db_url, pool_size=5,
            max_overflow=10,
            pool_timeout=30,
            pool_recycle=1800,
            pool_pre_ping=True)
        with engine.begin() as conn:
            print("Fixing et_products_active...")
            conn.execute(text("ALTER TABLE user_profiles DROP COLUMN IF EXISTS et_products_active;"))
            conn.execute(text("ALTER TABLE user_profiles ADD COLUMN et_products_active JSONB;"))
            
            print("Fixing et_products_recommended...")
            conn.execute(text("ALTER TABLE user_profiles DROP COLUMN IF EXISTS et_products_recommended;"))
            conn.execute(text("ALTER TABLE user_profiles ADD COLUMN et_products_recommended JSONB;"))
            
            print("Fixing onboarding_path...")
            conn.execute(text("ALTER TABLE user_profiles DROP COLUMN IF EXISTS onboarding_path;"))
            conn.execute(text("ALTER TABLE user_profiles ADD COLUMN onboarding_path JSONB;"))
            
            print("Fixing financial_gaps...")
            conn.execute(text("ALTER TABLE user_profiles DROP COLUMN IF EXISTS financial_gaps;"))
            conn.execute(text("ALTER TABLE user_profiles ADD COLUMN financial_gaps JSONB;"))
            
        print("Database schema successfully fixed! JSONB columns are recreated.")
    except Exception as e:
        print(f"Failed to fix database: {e}")

if __name__ == "__main__":
    fix_database()
