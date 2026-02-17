from pydantic import BaseModel, EmailStr, Field
from datetime import datetime, date
from typing import Optional, List
from decimal import Decimal

class UserBase(BaseModel):
    email: EmailStr
    username: str
    full_name: str

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: int
    role: str
    is_active: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None

class ClientBase(BaseModel):
    phone: str
    address: Optional[str] = None
    city: Optional[str] = None

class ClientCreate(BaseModel):
    user: UserCreate
    client: ClientBase

class ClientResponse(ClientBase):
    id: int
    user_id: int
    created_at: datetime
    
    class Config:
        from_attributes = True

class VeterinarianBase(BaseModel):
    license_number: str
    specialization: Optional[str] = None
    phone: Optional[str] = None
    bio: Optional[str] = None
    years_experience: Optional[int] = None

class VeterinarianCreate(BaseModel):
    user: UserCreate
    veterinarian: VeterinarianBase

class VeterinarianResponse(VeterinarianBase):
    id: int
    user_id: int
    is_available: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

class PetBase(BaseModel):
    name: str
    species: str
    breed: Optional[str] = None
    date_of_birth: Optional[date] = None
    gender: Optional[str] = None
    color: Optional[str] = None
    weight: Optional[Decimal] = None
    microchip_id: Optional[str] = None

class PetCreate(PetBase):
    owner_id: int

class PetUpdate(BaseModel):
    name: Optional[str] = None
    species: Optional[str] = None
    breed: Optional[str] = None
    date_of_birth: Optional[date] = None
    gender: Optional[str] = None
    color: Optional[str] = None
    weight: Optional[Decimal] = None
    microchip_id: Optional[str] = None
    is_active: Optional[bool] = None

class PetResponse(PetBase):
    id: int
    owner_id: int
    is_active: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

class AppointmentBase(BaseModel):
    pet_id: int
    veterinarian_id: int
    appointment_date: datetime
    duration_minutes: int = 30
    reason: str
    notes: Optional[str] = None

class AppointmentCreate(AppointmentBase):
    pass

class AppointmentUpdate(BaseModel):
    appointment_date: Optional[datetime] = None
    duration_minutes: Optional[int] = None
    reason: Optional[str] = None
    status: Optional[str] = None
    notes: Optional[str] = None

class AppointmentResponse(AppointmentBase):
    id: int
    status: str
    created_at: datetime
    
    class Config:
        from_attributes = True

class MedicalRecordBase(BaseModel):
    pet_id: int
    visit_date: datetime
    diagnosis: str
    treatment: Optional[str] = None
    prescription: Optional[str] = None
    notes: Optional[str] = None
    weight: Optional[Decimal] = None
    temperature: Optional[Decimal] = None

class MedicalRecordCreate(MedicalRecordBase):
    pass

class MedicalRecordResponse(MedicalRecordBase):
    id: int
    created_at: datetime
    
    class Config:
        from_attributes = True

class ServiceBase(BaseModel):
    name: str
    description: Optional[str] = None
    price: Decimal
    duration_minutes: int = 30

class ServiceCreate(ServiceBase):
    pass

class ServiceUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    price: Optional[Decimal] = None
    duration_minutes: Optional[int] = None
    is_active: Optional[bool] = None

class ServiceResponse(ServiceBase):
    id: int
    is_active: bool
    created_at: datetime
    
    class Config:
        from_attributes = True
