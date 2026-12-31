from sqlalchemy import Column, Integer, String
from backend.database import Base


class Shipment(Base):

    __tablename__ = "shipments"

    id = Column(Integer, primary_key=True, index=True)

    tracking_number = Column(
        String(50), unique=True, nullable=False
    )

    status = Column(String(50), nullable=False)

    location = Column(String(100), nullable=False)

    eta = Column(String(100), nullable=False)