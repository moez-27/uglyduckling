from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import asyncio
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional, Literal
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Optional Resend setup (only if RESEND_API_KEY is present)
RESEND_API_KEY = os.environ.get('RESEND_API_KEY', '').strip()
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev').strip()
NOTIFICATION_EMAIL = os.environ.get('NOTIFICATION_EMAIL', '').strip()

resend = None
if RESEND_API_KEY:
    try:
        import resend as _resend
        _resend.api_key = RESEND_API_KEY
        resend = _resend
    except Exception as _e:  # noqa: BLE001
        resend = None

# Create the main app without a prefix
app = FastAPI(title="Ugly Duckling Growth API")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# ============= Models =============
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str


class AuditSubmissionCreate(BaseModel):
    business_type: Literal[
        "cafe_restaurant",
        "clinic_dental",
        "gym_fitness",
        "salon_beauty",
        "retail",
        "trades_services",
        "other",
    ]
    goal: Literal[
        "walk_ins",
        "bookings_reservations",
        "online_orders",
        "enquiries",
        "repeat_customers",
    ]
    has_website: Literal["yes", "no", "sort_of"]
    full_name: str = Field(min_length=1, max_length=120)
    business_name: str = Field(min_length=1, max_length=160)
    suburb: str = Field(min_length=1, max_length=160)
    contact_method: Literal["phone", "email", "whatsapp"]
    contact_value: str = Field(min_length=3, max_length=240)


class AuditSubmission(AuditSubmissionCreate):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    email_sent: bool = False


# ============= Helpers =============
BUSINESS_LABELS = {
    "cafe_restaurant": "Cafe / Restaurant",
    "clinic_dental": "Clinic / Dental",
    "gym_fitness": "Gym / Fitness",
    "salon_beauty": "Salon / Beauty",
    "retail": "Retail",
    "trades_services": "Trades / Services",
    "other": "Other",
}

GOAL_LABELS = {
    "walk_ins": "More walk-ins",
    "bookings_reservations": "More bookings / reservations",
    "online_orders": "More online orders",
    "enquiries": "More enquiries",
    "repeat_customers": "More repeat customers",
}

WEBSITE_LABELS = {"yes": "Yes", "no": "No", "sort_of": "Sort of"}


def build_email_html(sub: AuditSubmission) -> str:
    return f"""
<table width="100%" cellpadding="0" cellspacing="0" style="background:#F7F3EC;padding:32px;font-family:Inter,Arial,sans-serif;color:#1A1714;">
  <tr><td align="center">
    <table width="560" cellpadding="0" cellspacing="0" style="background:#FDFCFA;border:1px solid #E4DCCD;border-radius:14px;padding:32px;">
      <tr><td>
        <p style="margin:0 0 8px 0;color:#C9A24B;font-size:12px;letter-spacing:.16em;text-transform:uppercase;">New Growth Audit Request</p>
        <h1 style="margin:0 0 20px 0;font-size:22px;line-height:1.25;color:#143F31;">A new audit just came in.</h1>
        <table width="100%" cellpadding="6" cellspacing="0" style="font-size:14px;color:#1A1714;">
          <tr><td width="42%" style="color:#6B6258;">Business type</td><td><strong>{BUSINESS_LABELS.get(sub.business_type, sub.business_type)}</strong></td></tr>
          <tr><td style="color:#6B6258;">Primary goal</td><td><strong>{GOAL_LABELS.get(sub.goal, sub.goal)}</strong></td></tr>
          <tr><td style="color:#6B6258;">Has website</td><td><strong>{WEBSITE_LABELS.get(sub.has_website, sub.has_website)}</strong></td></tr>
          <tr><td style="color:#6B6258;">Name</td><td><strong>{sub.full_name}</strong></td></tr>
          <tr><td style="color:#6B6258;">Business name</td><td><strong>{sub.business_name}</strong></td></tr>
          <tr><td style="color:#6B6258;">Suburb</td><td><strong>{sub.suburb}</strong></td></tr>
          <tr><td style="color:#6B6258;">Contact via</td><td><strong>{sub.contact_method.title()}</strong></td></tr>
          <tr><td style="color:#6B6258;">Contact detail</td><td><strong>{sub.contact_value}</strong></td></tr>
          <tr><td style="color:#6B6258;">Received</td><td><strong>{sub.created_at.isoformat()}</strong></td></tr>
        </table>
        <p style="margin-top:24px;color:#6B6258;font-size:12px;">Reply within one business day. Reference ID: {sub.id}</p>
      </td></tr>
    </table>
  </td></tr>
</table>
    """.strip()


async def send_audit_email(sub: AuditSubmission) -> bool:
    if not (resend and NOTIFICATION_EMAIL and SENDER_EMAIL):
        return False
    params = {
        "from": SENDER_EMAIL,
        "to": [NOTIFICATION_EMAIL],
        "subject": f"New Growth Audit · {sub.business_name} ({sub.suburb})",
        "html": build_email_html(sub),
    }
    try:
        await asyncio.to_thread(resend.Emails.send, params)
        return True
    except Exception as e:  # noqa: BLE001
        logger.error(f"Resend send failed: {e}")
        return False


# ============= Routes =============
@api_router.get("/")
async def root():
    return {"message": "Ugly Duckling Growth API", "status": "ok"}


@api_router.get("/health")
async def health():
    return {
        "status": "ok",
        "email_configured": bool(resend and NOTIFICATION_EMAIL),
        "time": datetime.now(timezone.utc).isoformat(),
    }


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_obj = StatusCheck(**input.model_dump())
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    return status_checks


@api_router.post("/audit-submissions", response_model=AuditSubmission)
async def create_audit_submission(payload: AuditSubmissionCreate):
    submission = AuditSubmission(**payload.model_dump())

    # Try email first so we can persist email_sent accurately
    sent = await send_audit_email(submission)
    submission.email_sent = sent

    doc = submission.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    try:
        await db.audit_submissions.insert_one(doc)
    except Exception as e:  # noqa: BLE001
        logger.error(f"DB insert failed: {e}")
        raise HTTPException(status_code=500, detail="Could not save submission. Please try again or message us on WhatsApp.")

    return submission


@api_router.get("/audit-submissions", response_model=List[AuditSubmission])
async def list_audit_submissions():
    rows = await db.audit_submissions.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    for r in rows:
        if isinstance(r.get('created_at'), str):
            r['created_at'] = datetime.fromisoformat(r['created_at'])
    return rows


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
