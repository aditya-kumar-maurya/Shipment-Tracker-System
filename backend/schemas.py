from pydantic import BaseModel, ConfigDict, Field
from typing import Literal


# Allowed shipment statuses
ShipmentStatus = Literal[
    "In Transit",
    "Out for Delivery",
    "Delivered"
]


# Schema for shipment data
class ShipmentBase(BaseModel):

    tracking_number: str = Field(min_length=1, max_length=50)
    status: ShipmentStatus
    location: str = Field(min_length=1, max_length=100)
    eta: str = Field(min_length=1, max_length=100)


# Schema for adding a new shipment
class ShipmentCreate(ShipmentBase):
    pass


# Schema for updating shipment status
class ShipmentUpdate(BaseModel):

    status: ShipmentStatus


# Schema for API response
class ShipmentResponse(ShipmentBase):

    id: int

    model_config = ConfigDict(from_attributes=True)