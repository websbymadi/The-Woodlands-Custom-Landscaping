from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import asyncio
import resend
from pathlib import Path
from pydantic import BaseModel
from bson import ObjectId
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

resend.api_key = os.environ.get('RESEND_API_KEY', '')
NOTIFICATION_EMAIL = os.environ.get('NOTIFICATION_EMAIL', '')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')

app = FastAPI()
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


class EstimateCreate(BaseModel):
    name: str
    phone: str
    email: str
    service_type: str
    message: str


@api_router.get("/")
async def root():
    return {"message": "The Woodlands Custom Landscaping API"}


@api_router.post("/estimate")
async def submit_estimate(data: EstimateCreate):
    doc = {
        "id": str(ObjectId()),
        "name": data.name,
        "phone": data.phone,
        "email": data.email,
        "service_type": data.service_type,
        "message": data.message,
        "created_at": datetime.now(timezone.utc).isoformat(),
        "status": "pending"
    }
    await db.estimates.insert_one(doc)

    if NOTIFICATION_EMAIL and resend.api_key:
        try:
            params = {
                "from": SENDER_EMAIL,
                "to": [NOTIFICATION_EMAIL],
                "subject": f"New Estimate Request - {data.name}",
                "html": f"""
                <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;border:1px solid #e5e7eb;">
                  <h2 style="color:#1A3622;margin-bottom:20px;">New Estimate Request</h2>
                  <table style="width:100%;border-collapse:collapse;">
                    <tr><td style="padding:8px 0;color:#6b7280;font-size:14px;width:140px;">Name</td><td style="padding:8px 0;font-weight:600;">{data.name}</td></tr>
                    <tr><td style="padding:8px 0;color:#6b7280;font-size:14px;">Phone</td><td style="padding:8px 0;font-weight:600;">{data.phone}</td></tr>
                    <tr><td style="padding:8px 0;color:#6b7280;font-size:14px;">Email</td><td style="padding:8px 0;font-weight:600;">{data.email}</td></tr>
                    <tr><td style="padding:8px 0;color:#6b7280;font-size:14px;">Service</td><td style="padding:8px 0;font-weight:600;">{data.service_type}</td></tr>
                    <tr><td style="padding:8px 0;color:#6b7280;font-size:14px;vertical-align:top;">Message</td><td style="padding:8px 0;">{data.message}</td></tr>
                  </table>
                  <hr style="margin:24px 0;border-color:#e5e7eb;"/>
                  <p style="color:#9ca3af;font-size:12px;">Submitted via The Woodlands Custom Landscaping website</p>
                </div>
                """
            }
            await asyncio.to_thread(resend.Emails.send, params)
            logger.info(f"Notification email sent for estimate from {data.name}")
        except Exception as e:
            logger.error(f"Email send failed: {e}")

    return {"success": True, "id": doc["id"]}


@api_router.get("/estimates")
async def get_estimates():
    estimates = await db.estimates.find({}, {"_id": 0}).to_list(1000)
    return estimates


app.include_router(api_router)
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
