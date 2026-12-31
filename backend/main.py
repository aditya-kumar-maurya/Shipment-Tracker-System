from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from backend.database import get_db
from backend.models import Shipment
from backend.schemas import (
    ShipmentCreate,
    ShipmentUpdate,
    ShipmentResponse
)

# Step 1: Create FastAPI application
app = FastAPI(
    title="Shipment Tracker API",
    version="1.0.0"
)

# Step 2: CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


# Step 3: API health check
@app.get("/api")
def health_check():
    return {
        "message": "Shipment Tracker API is running",
        "status": "success"
    }


# Step 4: Add a new shipment
@app.post(
    "/api/shipments",
    response_model=ShipmentResponse,
    status_code=201
)
def add_shipment(
    shipment: ShipmentCreate,
    db: Session = Depends(get_db)
):

    existing_shipment = db.query(Shipment).filter(
        Shipment.tracking_number == shipment.tracking_number
    ).first()

    if existing_shipment:
        raise HTTPException(
            status_code=409,
            detail="Tracking number already exists"
        )

    new_shipment = Shipment(**shipment.model_dump())

    db.add(new_shipment)

    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail="Tracking number already exists"
        )

    db.refresh(new_shipment)

    return new_shipment


# Step 5: Get all shipments
@app.get(
    "/api/shipments",
    response_model=list[ShipmentResponse]
)
def get_all_shipments(
    db: Session = Depends(get_db)
):

    shipments = db.query(Shipment).order_by(
        Shipment.id.desc()
    ).all()

    return shipments


# Step 6: Track shipment by tracking number
@app.get(
    "/api/shipments/{tracking_number}",
    response_model=ShipmentResponse
)
def track_shipment(
    tracking_number: str,
    db: Session = Depends(get_db)
):

    shipment = db.query(Shipment).filter(
        Shipment.tracking_number == tracking_number
    ).first()

    if not shipment:
        raise HTTPException(
            status_code=404,
            detail="Shipment not found"
        )

    return shipment


# Step 7: Update shipment status
@app.put(
    "/api/shipments/{tracking_number}",
    response_model=ShipmentResponse
)
def update_shipment(
    tracking_number: str,
    shipment_update: ShipmentUpdate,
    db: Session = Depends(get_db)
):

    shipment = db.query(Shipment).filter(
        Shipment.tracking_number == tracking_number
    ).first()

    if not shipment:
        raise HTTPException(
            status_code=404,
            detail="Shipment not found"
        )

    shipment.status = shipment_update.status

    db.commit()
    db.refresh(shipment)

    return shipment