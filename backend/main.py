from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from datetime import timedelta
from typing import List

from database import engine, get_db, Base
from config import settings
import models
import schemas
from auth import (
    verify_password,
    get_password_hash,
    create_access_token,
    get_current_active_user,
    require_role
)

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="VeterinariaWEB API",
    description="Professional Veterinary Clinic Management System",
    version="1.0.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {
        "message": "VeterinariaWEB API",
        "version": "1.0.0",
        "status": "operational"
    }

@app.post("/api/auth/register/client", response_model=schemas.UserResponse, status_code=status.HTTP_201_CREATED)
async def register_client(client_data: schemas.ClientCreate, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.email == client_data.user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    db_user = db.query(models.User).filter(models.User.username == client_data.user.username).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Username already taken")
    
    user = models.User(
        email=client_data.user.email,
        username=client_data.user.username,
        full_name=client_data.user.full_name,
        hashed_password=get_password_hash(client_data.user.password),
        role="client"
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    
    client = models.Client(
        user_id=user.id,
        phone=client_data.client.phone,
        address=client_data.client.address,
        city=client_data.client.city
    )
    db.add(client)
    db.commit()
    
    return user

@app.post("/api/auth/register/veterinarian", response_model=schemas.UserResponse, status_code=status.HTTP_201_CREATED)
async def register_veterinarian(vet_data: schemas.VeterinarianCreate, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.email == vet_data.user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    user = models.User(
        email=vet_data.user.email,
        username=vet_data.user.username,
        full_name=vet_data.user.full_name,
        hashed_password=get_password_hash(vet_data.user.password),
        role="veterinarian"
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    
    veterinarian = models.Veterinarian(
        user_id=user.id,
        license_number=vet_data.veterinarian.license_number,
        specialization=vet_data.veterinarian.specialization,
        phone=vet_data.veterinarian.phone,
        bio=vet_data.veterinarian.bio,
        years_experience=vet_data.veterinarian.years_experience
    )
    db.add(veterinarian)
    db.commit()
    
    return user

@app.post("/api/auth/login", response_model=schemas.Token)
async def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.username == form_data.username).first()
    if not user or not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.username}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

@app.get("/api/auth/me", response_model=schemas.UserResponse)
async def read_users_me(current_user: models.User = Depends(get_current_active_user)):
    return current_user

@app.post("/api/pets", response_model=schemas.PetResponse, status_code=status.HTTP_201_CREATED)
async def create_pet(
    pet: schemas.PetCreate,
    current_user: models.User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    db_pet = models.Pet(**pet.dict())
    db.add(db_pet)
    db.commit()
    db.refresh(db_pet)
    return db_pet

@app.get("/api/pets", response_model=List[schemas.PetResponse])
async def get_pets(
    skip: int = 0,
    limit: int = 100,
    current_user: models.User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    if current_user.role == "client":
        client = db.query(models.Client).filter(models.Client.user_id == current_user.id).first()
        pets = db.query(models.Pet).filter(models.Pet.owner_id == client.id).offset(skip).limit(limit).all()
    else:
        pets = db.query(models.Pet).offset(skip).limit(limit).all()
    return pets

@app.get("/api/pets/{pet_id}", response_model=schemas.PetResponse)
async def get_pet(
    pet_id: int,
    current_user: models.User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    pet = db.query(models.Pet).filter(models.Pet.id == pet_id).first()
    if not pet:
        raise HTTPException(status_code=404, detail="Pet not found")
    return pet

@app.put("/api/pets/{pet_id}", response_model=schemas.PetResponse)
async def update_pet(
    pet_id: int,
    pet_update: schemas.PetUpdate,
    current_user: models.User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    pet = db.query(models.Pet).filter(models.Pet.id == pet_id).first()
    if not pet:
        raise HTTPException(status_code=404, detail="Pet not found")
    
    for key, value in pet_update.dict(exclude_unset=True).items():
        setattr(pet, key, value)
    
    db.commit()
    db.refresh(pet)
    return pet

@app.post("/api/appointments", response_model=schemas.AppointmentResponse, status_code=status.HTTP_201_CREATED)
async def create_appointment(
    appointment: schemas.AppointmentCreate,
    current_user: models.User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    db_appointment = models.Appointment(**appointment.dict())
    db.add(db_appointment)
    db.commit()
    db.refresh(db_appointment)
    return db_appointment

@app.get("/api/appointments", response_model=List[schemas.AppointmentResponse])
async def get_appointments(
    skip: int = 0,
    limit: int = 100,
    current_user: models.User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    appointments = db.query(models.Appointment).offset(skip).limit(limit).all()
    return appointments

@app.put("/api/appointments/{appointment_id}", response_model=schemas.AppointmentResponse)
async def update_appointment(
    appointment_id: int,
    appointment_update: schemas.AppointmentUpdate,
    current_user: models.User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    appointment = db.query(models.Appointment).filter(models.Appointment.id == appointment_id).first()
    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")
    
    for key, value in appointment_update.dict(exclude_unset=True).items():
        setattr(appointment, key, value)
    
    db.commit()
    db.refresh(appointment)
    return appointment

@app.post("/api/medical-records", response_model=schemas.MedicalRecordResponse, status_code=status.HTTP_201_CREATED)
async def create_medical_record(
    record: schemas.MedicalRecordCreate,
    current_user: models.User = Depends(require_role("veterinarian")),
    db: Session = Depends(get_db)
):
    db_record = models.MedicalRecord(**record.dict())
    db.add(db_record)
    db.commit()
    db.refresh(db_record)
    return db_record

@app.get("/api/medical-records/pet/{pet_id}", response_model=List[schemas.MedicalRecordResponse])
async def get_pet_medical_records(
    pet_id: int,
    current_user: models.User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    records = db.query(models.MedicalRecord).filter(models.MedicalRecord.pet_id == pet_id).all()
    return records

@app.post("/api/services", response_model=schemas.ServiceResponse, status_code=status.HTTP_201_CREATED)
async def create_service(
    service: schemas.ServiceCreate,
    current_user: models.User = Depends(require_role("admin")),
    db: Session = Depends(get_db)
):
    db_service = models.Service(**service.dict())
    db.add(db_service)
    db.commit()
    db.refresh(db_service)
    return db_service

@app.get("/api/services", response_model=List[schemas.ServiceResponse])
async def get_services(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    services = db.query(models.Service).filter(models.Service.is_active == True).offset(skip).limit(limit).all()
    return services

@app.get("/api/veterinarians", response_model=List[schemas.VeterinarianResponse])
async def get_veterinarians(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    veterinarians = db.query(models.Veterinarian).filter(models.Veterinarian.is_available == True).offset(skip).limit(limit).all()
    return veterinarians

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
