from fastapi import FastAPI, Depends, HTTPException
import os
from dotenv import load_dotenv
from google import genai
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

import models
import schemas

from database import engine, get_db
from eligibility_engine import evaluate_eligibility

# =====================================
# DATABASE INITIALIZATION
# =====================================

models.Base.metadata.create_all(bind=engine)

# =====================================
# GEMINI AI CONFIGURATION
# =====================================

load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if not GEMINI_API_KEY:
    raise RuntimeError("GEMINI_API_KEY not found in .env file")

gemini_client = genai.Client(api_key=GEMINI_API_KEY)

# =====================================
# FASTAPI APPLICATION
# =====================================

app = FastAPI(
    title="YojanaSetu AI",
    description="Government Scheme Discovery and Application Readiness Assistant",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173",
        "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


@app.get("/")
def home():

    return {
        "message": "Welcome to YojanaSetu AI",
        "status": "Running successfully"
    }


# =====================================
# CITIZEN APIs
# =====================================

@app.post("/citizens/", response_model=schemas.CitizenResponse)
def create_citizen(
    citizen: schemas.CitizenCreate,
    db: Session = Depends(get_db)
):

    new_citizen = models.Citizen(**citizen.model_dump())

    db.add(new_citizen)
    db.commit()
    db.refresh(new_citizen)

    return new_citizen


@app.get("/citizens/")
def get_citizens(db: Session = Depends(get_db)):

    return db.query(models.Citizen).all()


@app.get("/citizens/{citizen_id}")
def get_citizen(
    citizen_id: int,
    db: Session = Depends(get_db)
):

    citizen = db.query(models.Citizen).filter(
        models.Citizen.citizen_id == citizen_id
    ).first()

    if not citizen:
        raise HTTPException(
            status_code=404,
            detail="Citizen not found"
        )

    return citizen


# =====================================
# GOVERNMENT SCHEME APIs
# =====================================

@app.post("/schemes/")
def create_scheme(
    scheme: schemas.SchemeCreate,
    db: Session = Depends(get_db)
):

    new_scheme = models.Scheme(**scheme.model_dump())

    db.add(new_scheme)
    db.commit()
    db.refresh(new_scheme)

    return new_scheme


@app.get("/schemes/")
def get_schemes(db: Session = Depends(get_db)):

    return db.query(models.Scheme).all()


@app.get("/schemes/{scheme_id}")
def get_scheme(
    scheme_id: int,
    db: Session = Depends(get_db)
):

    scheme = db.query(models.Scheme).filter(
        models.Scheme.scheme_id == scheme_id
    ).first()

    if not scheme:
        raise HTTPException(
            status_code=404,
            detail="Scheme not found"
        )

    return scheme


# =====================================
# ELIGIBILITY RULE APIs
# =====================================

@app.post("/eligibility-rules/")
def create_eligibility_rule(
    rule: schemas.EligibilityRuleCreate,
    db: Session = Depends(get_db)
):

    scheme = db.query(models.Scheme).filter(
        models.Scheme.scheme_id == rule.scheme_id
    ).first()

    if not scheme:
        raise HTTPException(
            status_code=404,
            detail="Scheme not found"
        )

    new_rule = models.EligibilityRule(**rule.model_dump())

    db.add(new_rule)
    db.commit()
    db.refresh(new_rule)

    return new_rule


@app.get("/eligibility-rules/{scheme_id}")
def get_eligibility_rules(
    scheme_id: int,
    db: Session = Depends(get_db)
):

    return db.query(models.EligibilityRule).filter(
        models.EligibilityRule.scheme_id == scheme_id
    ).all()


# =====================================
# REQUIRED DOCUMENT APIs
# =====================================

@app.post("/documents/")
def create_document(
    document: schemas.RequiredDocumentCreate,
    db: Session = Depends(get_db)
):

    scheme = db.query(models.Scheme).filter(
        models.Scheme.scheme_id == document.scheme_id
    ).first()

    if not scheme:
        raise HTTPException(
            status_code=404,
            detail="Scheme not found"
        )

    new_document = models.RequiredDocument(**document.model_dump())

    db.add(new_document)
    db.commit()
    db.refresh(new_document)

    return new_document


@app.get("/documents/{scheme_id}")
def get_documents(
    scheme_id: int,
    db: Session = Depends(get_db)
):

    return db.query(models.RequiredDocument).filter(
        models.RequiredDocument.scheme_id == scheme_id
    ).all()

    # =====================================
# ELIGIBILITY MATCHING ENGINE
# =====================================

@app.get("/check-eligibility/{citizen_id}/{scheme_id}")
def check_eligibility(
    citizen_id: int,
    scheme_id: int,
    db: Session = Depends(get_db)
):

    citizen = db.query(models.Citizen).filter(
        models.Citizen.citizen_id == citizen_id
    ).first()

    if not citizen:
        raise HTTPException(
            status_code=404,
            detail="Citizen not found"
        )

    scheme = db.query(models.Scheme).filter(
        models.Scheme.scheme_id == scheme_id
    ).first()

    if not scheme:
        raise HTTPException(
            status_code=404,
            detail="Scheme not found"
        )

    rules = db.query(models.EligibilityRule).filter(
        models.EligibilityRule.scheme_id == scheme_id
    ).all()

    if not rules:
        return {
            "scheme_name": scheme.scheme_name,
            "overall_status": "INSUFFICIENT_RULES",
            "message": "No eligibility rules are available for this scheme."
        }

    result = evaluate_eligibility(citizen, rules)

    return {
        "citizen_name": citizen.full_name,
        "scheme_name": scheme.scheme_name,
        "eligibility_result": result
    }
@app.post("/applications/create/{citizen_id}/{scheme_id}")
def create_application(
    citizen_id: int,
    scheme_id: int,
    db: Session = Depends(get_db)
):
    # Check citizen
    citizen = db.query(models.Citizen).filter(
        models.Citizen.citizen_id == citizen_id
    ).first()

    if not citizen:
        raise HTTPException(status_code=404, detail="Citizen not found")

    # Check scheme
    scheme = db.query(models.Scheme).filter(
        models.Scheme.scheme_id == scheme_id
    ).first()

    if not scheme:
        raise HTTPException(status_code=404, detail="Scheme not found")

    # Check eligibility
    rules = db.query(models.EligibilityRule).filter(
        models.EligibilityRule.scheme_id == scheme_id
    ).all()

    if not rules:
        raise HTTPException(
            status_code=400,
            detail="Eligibility rules are not available."
        )

    eligibility_result = evaluate_eligibility(citizen, rules)
    eligibility_status = eligibility_result["overall_status"]

    # Create application
    new_application = models.Application(
        citizen_id=citizen_id,
        scheme_id=scheme_id,
        eligibility_status=eligibility_status,
        readiness_percentage=0,
        application_status="In Progress"
    )

    db.add(new_application)
    db.flush()

    # Add required documents
    required_documents = db.query(models.RequiredDocument).filter(
        models.RequiredDocument.scheme_id == scheme_id
    ).all()

    for document in required_documents:
        verification = models.DocumentVerification(
            application_id=new_application.application_id,
            document_name=document.document_name,
            verification_status="PENDING",
            remarks="Document not submitted yet."
        )
        db.add(verification)

    db.commit()
    db.refresh(new_application)

    return {
        "message": "Application created successfully",
        "application_id": new_application.application_id,
        "citizen_name": citizen.full_name,
        "scheme_name": scheme.scheme_name,
        "eligibility_status": eligibility_status,
        "readiness_percentage": 0,
        "required_documents": [
            document.document_name for document in required_documents
        ]
    }
@app.put("/documents/verify/{verification_id}")
def update_document_status(
    verification_id: int,
    status: str,
    remarks: str = "",
    db: Session = Depends(get_db)
):
    allowed_statuses = ["VERIFIED", "PENDING", "MISMATCH"]

    status = status.upper()

    if status not in allowed_statuses:
        raise HTTPException(
            status_code=400,
            detail="Invalid status. Use VERIFIED, PENDING or MISMATCH."
        )

    document = db.query(models.DocumentVerification).filter(
        models.DocumentVerification.verification_id == verification_id
    ).first()

    if not document:
        raise HTTPException(status_code=404, detail="Document not found")

    document.verification_status = status
    document.remarks = remarks

    db.commit()
    db.refresh(document)

    return {
        "message": "Document status updated successfully",
        "verification_id": document.verification_id,
        "document_name": document.document_name,
        "verification_status": document.verification_status,
        "remarks": document.remarks
    }
@app.get("/applications/{application_id}/readiness")
def calculate_readiness(
    application_id: int,
    db: Session = Depends(get_db)
):
    application = db.query(models.Application).filter(
        models.Application.application_id == application_id
    ).first()

    if not application:
        raise HTTPException(status_code=404, detail="Application not found")

    documents = db.query(models.DocumentVerification).filter(
        models.DocumentVerification.application_id == application_id
    ).all()

    total_documents = len(documents)

    if total_documents == 0:
        readiness = 0
    else:
        verified_documents = sum(
            1 for doc in documents
            if doc.verification_status == "VERIFIED"
        )

        readiness = round(
            (verified_documents / total_documents) * 100, 2
        )

    application.readiness_percentage = readiness

    if readiness == 100:
        application.application_status = "Ready for Review"
    else:
        application.application_status = "In Progress"

    db.commit()

    return {
        "application_id": application_id,
        "readiness_percentage": readiness,
        "total_documents": total_documents,
        "verified_documents": sum(
            1 for doc in documents
            if doc.verification_status == "VERIFIED"
        ),
        "pending_documents": [
            doc.document_name for doc in documents
            if doc.verification_status == "PENDING"
        ],
        "mismatched_documents": [
            doc.document_name for doc in documents
            if doc.verification_status == "MISMATCH"
        ],
        "application_status": application.application_status
    }
    # =====================================
# GEMINI AI CHATBOT API
# =====================================

from pydantic import BaseModel


class ChatRequest(BaseModel):
    message: str
    language: str = "English"


@app.post("/ai-chat/")
def ai_chat(request: ChatRequest, db: Session = Depends(get_db)):

    try:
        schemes = db.query(models.Scheme).all()

        scheme_context = ""

        for scheme in schemes:
            rules = db.query(models.EligibilityRule).filter(
                models.EligibilityRule.scheme_id == scheme.scheme_id
            ).all()

            documents = db.query(models.RequiredDocument).filter(
                models.RequiredDocument.scheme_id == scheme.scheme_id
            ).all()

            scheme_context += f"""
            Scheme: {scheme.scheme_name}
            Category: {scheme.category}
            State: {scheme.state}
            Description: {scheme.description}

            Eligibility Rules:
            {[rule.explanation for rule in rules]}

            Required Documents:
            {[doc.document_name for doc in documents]}
            """

        prompt = f"""
        
        You are YojanaSetu AI, an intelligent, friendly and helpful AI assistant.

You can answer general questions on almost any topic, including:
- Artificial Intelligence and technology
- Education and careers
- Science and general knowledge
- Programming and computers
- Everyday life questions

You are also a specialized government scheme assistant.

Answer in {request.language}.

Available scheme database:
{scheme_context}

Important instructions:
1. Answer general questions directly and naturally.
2. Explain concepts in simple language with examples.
3. Do not unnecessarily redirect general questions to government schemes.
4. For government scheme questions, use the available database.
5. Never invent eligibility rules or required documents.
6. If scheme information is unavailable, clearly say so.
7. Do not claim that an application has been submitted.
8. Clearly identify available schemes as demonstration data, not verified official government schemes.

User question:
{request.message}
"""
 


        response = gemini_client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=prompt
        )

        return {
            "reply": response.text
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"AI assistant error: {str(e)}"
        )