from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from fastapi.security import OAuth2PasswordBearer
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from passlib.context import CryptContext
from jose import jwt, JWTError
import os
import logging
import uuid
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime, timedelta, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# ---------- Mongo ----------
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# ---------- Auth helpers ----------
JWT_SECRET = os.environ.get('JWT_SECRET', 'change-me')
JWT_ALGORITHM = os.environ.get('JWT_ALGORITHM', 'HS256')
JWT_EXPIRE_MINUTES = int(os.environ.get('JWT_EXPIRE_MINUTES', '720'))
ADMIN_USERNAME = os.environ.get('ADMIN_USERNAME', 'admin')
ADMIN_PASSWORD = os.environ.get('ADMIN_PASSWORD', 'admin123')

pwd_ctx = CryptContext(schemes=["bcrypt"], deprecated="auto")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/admin/login")


def hash_password(p: str) -> str:
    return pwd_ctx.hash(p)


def verify_password(p: str, h: str) -> bool:
    try:
        return pwd_ctx.verify(p, h)
    except Exception:
        return False


def create_access_token(data: dict) -> str:
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(minutes=JWT_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, JWT_SECRET, algorithm=JWT_ALGORITHM)


async def get_current_admin(token: str = Depends(oauth2_scheme)):
    creds_exc = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        username: str = payload.get("sub")
        if not username:
            raise creds_exc
    except JWTError:
        raise creds_exc
    user = await db.admin_users.find_one({"username": username})
    if not user:
        raise creds_exc
    return {"username": user["username"]}


# ---------- Models ----------
def gen_id() -> str:
    return str(uuid.uuid4())


class LoginIn(BaseModel):
    username: str
    password: str


class TokenOut(BaseModel):
    access_token: str
    token_type: str = "bearer"


class Settings(BaseModel):
    id: str = Field(default_factory=lambda: "settings")
    company_name: str = "Rnock Digital LLC"
    initials: str = "RL"
    total_balance: float = 25.53
    total_currency: str = "USD"
    total_currencies_count: int = 7
    earn_amount: float = 75.0
    earn_currency: str = "GBP"
    banner_text: str = "We've updated how Wise looks and works."
    banner_link_text: str = "Find out more"
    banner_visible: bool = True


class SettingsUpdate(BaseModel):
    company_name: Optional[str] = None
    initials: Optional[str] = None
    total_balance: Optional[float] = None
    total_currency: Optional[str] = None
    total_currencies_count: Optional[int] = None
    earn_amount: Optional[float] = None
    earn_currency: Optional[str] = None
    banner_text: Optional[str] = None
    banner_link_text: Optional[str] = None
    banner_visible: Optional[bool] = None


class Currency(BaseModel):
    id: str = Field(default_factory=gen_id)
    code: str  # e.g. EUR / GBP / AUD / USD / INR / CAD
    amount: float
    order: int = 0


class CurrencyCreate(BaseModel):
    code: str
    amount: float
    order: int = 0


class CurrencyUpdate(BaseModel):
    code: Optional[str] = None
    amount: Optional[float] = None
    order: Optional[int] = None


class Transaction(BaseModel):
    id: str = Field(default_factory=gen_id)
    date: str  # display date e.g. "29 Apr 2026" or "In progress"
    date_group: str  # "In progress" | "Today" | "Yesterday" | "This week" | "Earlier"
    type: str  # "received" | "sent" | "converted"
    party: str
    detail: str
    amount: float
    currency: str
    sign: str = ""  # "" | "+" | "-"
    sort_index: int = 0


class TransactionCreate(BaseModel):
    date: str
    date_group: str
    type: str
    party: str
    detail: str
    amount: float
    currency: str
    sign: str = ""
    sort_index: int = 0


class TransactionUpdate(BaseModel):
    date: Optional[str] = None
    date_group: Optional[str] = None
    type: Optional[str] = None
    party: Optional[str] = None
    detail: Optional[str] = None
    amount: Optional[float] = None
    currency: Optional[str] = None
    sign: Optional[str] = None
    sort_index: Optional[int] = None


# ---------- App / Router ----------
app = FastAPI(title="Wise Clone API")
api = APIRouter(prefix="/api")


@api.get("/")
async def root():
    return {"message": "Wise Clone API up"}


# ---- Auth ----
@api.post("/admin/login", response_model=TokenOut)
async def admin_login(body: LoginIn):
    user = await db.admin_users.find_one({"username": body.username})
    if not user or not verify_password(body.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid username or password")
    token = create_access_token({"sub": user["username"]})
    return TokenOut(access_token=token)


@api.get("/admin/me")
async def admin_me(admin=Depends(get_current_admin)):
    return admin


# ---- Public: settings ----
@api.get("/settings")
async def get_settings():
    doc = await db.settings.find_one({"id": "settings"})
    if not doc:
        return Settings().model_dump()
    doc.pop("_id", None)
    return doc


@api.put("/admin/settings")
async def update_settings(body: SettingsUpdate, admin=Depends(get_current_admin)):
    update = {k: v for k, v in body.model_dump().items() if v is not None}
    if not update:
        raise HTTPException(status_code=400, detail="No fields provided")
    await db.settings.update_one({"id": "settings"}, {"$set": update}, upsert=True)
    doc = await db.settings.find_one({"id": "settings"})
    doc.pop("_id", None)
    return doc


# ---- Currencies ----
@api.get("/currencies")
async def list_currencies():
    items = await db.currencies.find().sort("order", 1).to_list(200)
    for it in items:
        it.pop("_id", None)
    return items


@api.post("/admin/currencies")
async def create_currency(body: CurrencyCreate, admin=Depends(get_current_admin)):
    cur = Currency(**body.model_dump())
    await db.currencies.insert_one(cur.model_dump())
    return cur.model_dump()


@api.put("/admin/currencies/{cid}")
async def update_currency(cid: str, body: CurrencyUpdate, admin=Depends(get_current_admin)):
    update = {k: v for k, v in body.model_dump().items() if v is not None}
    if not update:
        raise HTTPException(status_code=400, detail="No fields provided")
    res = await db.currencies.update_one({"id": cid}, {"$set": update})
    if res.matched_count == 0:
        raise HTTPException(status_code=404, detail="Currency not found")
    doc = await db.currencies.find_one({"id": cid})
    doc.pop("_id", None)
    return doc


@api.delete("/admin/currencies/{cid}")
async def delete_currency(cid: str, admin=Depends(get_current_admin)):
    res = await db.currencies.delete_one({"id": cid})
    if res.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Currency not found")
    return {"ok": True}


# ---- Transactions ----
@api.get("/transactions")
async def list_transactions():
    items = await db.transactions.find().sort("sort_index", 1).to_list(500)
    for it in items:
        it.pop("_id", None)
    return items


@api.post("/admin/transactions")
async def create_transaction(body: TransactionCreate, admin=Depends(get_current_admin)):
    tx = Transaction(**body.model_dump())
    await db.transactions.insert_one(tx.model_dump())
    return tx.model_dump()


@api.put("/admin/transactions/{tid}")
async def update_transaction(tid: str, body: TransactionUpdate, admin=Depends(get_current_admin)):
    update = {k: v for k, v in body.model_dump().items() if v is not None}
    if not update:
        raise HTTPException(status_code=400, detail="No fields provided")
    res = await db.transactions.update_one({"id": tid}, {"$set": update})
    if res.matched_count == 0:
        raise HTTPException(status_code=404, detail="Transaction not found")
    doc = await db.transactions.find_one({"id": tid})
    doc.pop("_id", None)
    return doc


@api.delete("/admin/transactions/{tid}")
async def delete_transaction(tid: str, admin=Depends(get_current_admin)):
    res = await db.transactions.delete_one({"id": tid})
    if res.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Transaction not found")
    return {"ok": True}


# ---------- Seed defaults ----------
async def seed_defaults():
    # Admin user
    if not await db.admin_users.find_one({"username": ADMIN_USERNAME}):
        await db.admin_users.insert_one({
            "id": gen_id(),
            "username": ADMIN_USERNAME,
            "password_hash": hash_password(ADMIN_PASSWORD),
        })
        logging.info("Seeded admin user '%s'", ADMIN_USERNAME)

    # Settings
    if not await db.settings.find_one({"id": "settings"}):
        await db.settings.insert_one(Settings().model_dump())
        logging.info("Seeded settings")

    # Currencies
    if await db.currencies.count_documents({}) == 0:
        defaults = [
            {"code": "EUR", "amount": 20.04, "order": 1},
            {"code": "GBP", "amount": 0.47, "order": 2},
            {"code": "AUD", "amount": 0.83, "order": 3},
            {"code": "USD", "amount": 0.56, "order": 4},
        ]
        for c in defaults:
            await db.currencies.insert_one(Currency(**c).model_dump())
        logging.info("Seeded currencies")

    # Transactions
    if await db.transactions.count_documents({}) == 0:
        seeds = [
            ("In progress", "In progress", "received", "U.S. BANK N.A.", "Receiving", 0.11, "USD", ""),
            ("29 Apr 2026", "Today", "converted", "U.S. BANK N.A.", "Sent by you", 0.30, "USD", ""),
            ("29 Apr 2026", "Today", "converted", "U.S. BANK N.A.", "Sent by you", 0.11, "USD", ""),
            ("29 Apr 2026", "Today", "received", "U.S. BANK N.A.", "Received", 0.30, "USD", "+"),
            ("28 Apr 2026", "Yesterday", "received", "Christin Granso", "Received", 20.0, "EUR", "+"),
            ("28 Apr 2026", "Yesterday", "sent", "Amazon UK", "Card payment", 12.99, "GBP", "-"),
            ("27 Apr 2026", "This week", "converted", "Currency conversion", "EUR to GBP", 5.0, "EUR", "-"),
            ("26 Apr 2026", "This week", "sent", "Spotify AB", "Card payment", 9.99, "EUR", "-"),
            ("22 Apr 2026", "Earlier", "received", "John Doe", "Received", 150.0, "USD", "+"),
            ("18 Apr 2026", "Earlier", "sent", "Netflix", "Subscription", 15.99, "USD", "-"),
        ]
        for i, (date, group, ttype, party, detail, amt, cur, sign) in enumerate(seeds):
            tx = Transaction(
                date=date, date_group=group, type=ttype, party=party,
                detail=detail, amount=amt, currency=cur, sign=sign, sort_index=i,
            )
            await db.transactions.insert_one(tx.model_dump())
        logging.info("Seeded transactions")


# ---- Wire app ----
app.include_router(api)
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)


@app.on_event("startup")
async def on_startup():
    await seed_defaults()


@app.on_event("shutdown")
async def on_shutdown():
    client.close()
