from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

fastapi_app = FastAPI(
    title="AI Life Concierge API",
    description="Backend API for the AI Life Concierge platform",
    version="1.0.0",
)

# Allow CORS for Next.js frontend
fastapi_app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

from app.core.database import engine, Base
from app.models import et_models # Ensures classes are registered

from app.routes.chat import router as chat_router
from app.routes.profile import router as profile_router
from app.routes.financial import router as financial_router
from app.routes.financial_agent import router as financial_agent_router
from app.routes.market_agent import router as market_agent_router
from app.routes.offer_agent import router as offer_router
from app.routes.marketplace_agent import router as marketplace_agent_router
from app.routes.crosssell import router as crosssell_router
from app.routes.marketplace import router as marketplace_router
from app.routes.data import router as data_router
from app.routes.admin import router as admin_router
from app.api.endpoints.auth import router as auth_router
from app.api.endpoints.dashboard import router as dashboard_router
from app.api.endpoints.markets import router as markets_router

# Create tables — wrapped so a DB connection failure doesn't crash the server
try:
    Base.metadata.create_all(bind=engine)
    print("✅ Database tables created/verified")
except Exception as db_err:
    print(f"⚠️  DB table creation failed (server will still start): {db_err}")

fastapi_app.include_router(chat_router, prefix="/api/v1/chat", tags=["chat"])
fastapi_app.include_router(profile_router, prefix="/api/v1/profile", tags=["profile"])
fastapi_app.include_router(financial_router, prefix="/api/v1/financial", tags=["financial"])
fastapi_app.include_router(financial_agent_router, prefix="/api/v1/financial-agent", tags=["financial-agent"])
fastapi_app.include_router(market_agent_router, prefix="/api/v1/market-agent", tags=["market-agent"])
fastapi_app.include_router(offer_router, prefix="/api/v1", tags=["offers"])
fastapi_app.include_router(marketplace_agent_router, prefix="/api/v1/marketplace-agent", tags=["marketplace-agent"])
fastapi_app.include_router(crosssell_router, prefix="/api/v1/signals", tags=["signals"])
fastapi_app.include_router(marketplace_router, prefix="/api/v1/marketplace", tags=["marketplace"])
fastapi_app.include_router(data_router, prefix="/api/v1/data", tags=["data"])
fastapi_app.include_router(admin_router, prefix="/api/v1/admin", tags=["admin"])
fastapi_app.include_router(auth_router, prefix="/api/v1/auth", tags=["auth"])
fastapi_app.include_router(dashboard_router, prefix="/api/v1/dashboard", tags=["dashboard"])
fastapi_app.include_router(markets_router, prefix="/api/v1/markets", tags=["markets"])

@fastapi_app.get("/api/indices")
def get_indices(market: str = "nse"):
    from app.services.indices_service import get_live_indices
    return get_live_indices(market)

@fastapi_app.get("/api/fii-dii")
def get_fii_dii_direct():
    from app.services.fii_dii_service import get_fii_dii_activity
    return get_fii_dii_activity()

@fastapi_app.get("/")
def read_root():
    return {"message": "Welcome to AI Life Concierge API"}

@fastapi_app.get("/health")
def health_check():
    return {"status": "ok"}

# Export 'app' for uvicorn
app = fastapi_app
