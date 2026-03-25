from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.services.partner_matcher import get_partner_recommendations
from fastapi.responses import HTMLResponse

router = APIRouter()

class MarketplaceQuery(BaseModel):
    service_type: str
    user_data: dict

@router.post("/recommendations")
def get_recommendations(query: MarketplaceQuery):
    recommendations = get_partner_recommendations(query.service_type, query.user_data)
    return {"recommendations": recommendations}

@router.get("/redirect", response_class=HTMLResponse)
def redirect_to_partner(partner_id: str, url: str, session_id: str = ""):
    # Feature 25: Application Redirect Logging
    # In a real app, this logs click-throughs to PostgreSQL.
    # For demo, returning an HTML redirect confirmation.
    html_content = f"""
    <html>
        <head>
            <title>Redirecting to Partner...</title>
            <style>
                body {{ font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #000; color: #fff; display: flex; align-items: center; justify-content: center; height: 100vh; flex-direction: column; }}
                h1 {{ color: #10b981; }}
                .loader {{ border: 4px solid #333; border-top: 4px solid #10b981; border-radius: 50%; width: 40px; height: 40px; animation: spin 1s linear infinite; margin-top: 20px; }}
                @keyframes spin {{ 0% {{ transform: rotate(0deg); }} 100% {{ transform: rotate(360deg); }} }}
            </style>
            <meta http-equiv="refresh" content="3;url={url}" />
        </head>
        <body>
            <h1>Application Started Tracker</h1>
            <p>Lead successfully tracked for Partner ID: {partner_id}</p>
            <p>Redirecting you to the partner secure portal in 3 seconds...</p>
            <div class="loader"></div>
        </body>
    </html>
    """
    return html_content
