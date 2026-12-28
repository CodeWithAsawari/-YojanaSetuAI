from sqlalchemy import (
    Column, Integer, String, Numeric, TIMESTAMP,
    Text, Date, Boolean, ForeignKey
)
from sqlalchemy.sql import func
from database import Base


# =====================================
# CITIZEN MODEL
# =====================================

class Citizen(Base):

    __tablename__ = "citizens"

    citizen_id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String(100), nullable=False)
    age = Column(Integer, nullable=False)
    state = Column(String(100), nullable=False)
    district = Column(String(100), nullable=False)
    occupation = Column(String(100), nullable=False)
    annual_income = Column(Numeric(12, 2), nullable=False)

    created_at = Column(
        TIMESTAMP,
        server_default=func.current_timestamp()
    )


# =====================================
# GOVERNMENT SCHEME MODEL
# =====================================

class Scheme(Base):

    __tablename__ = "schemes"

    scheme_id = Column(Integer, primary_key=True, index=True)
    scheme_name = Column(String(200), nullable=False)
    description = Column(Text)
    state = Column(String(100))
    category = Column(String(100))
    source_name = Column(String(200))
    effective_from = Column(Date)
    effective_to = Column(Date)


# =====================================
# ELIGIBILITY RULE MODEL
# =====================================

class EligibilityRule(Base):

    __tablename__ = "eligibility_rules"

    rule_id = Column(Integer, primary_key=True, index=True)
    scheme_id = Column(Integer, ForeignKey("schemes.scheme_id"))
    field_name = Column(String(100))
    operator = Column(String(20))
    expected_value = Column(String(200))
    explanation = Column(Text)


# =====================================
# REQUIRED DOCUMENT MODEL
# =====================================

class RequiredDocument(Base):

    __tablename__ = "required_documents"

    document_id = Column(Integer, primary_key=True, index=True)
    scheme_id = Column(Integer, ForeignKey("schemes.scheme_id"))
    document_name = Column(String(200))
    is_mandatory = Column(Boolean, default=True)

class Application(Base):
    __tablename__ = "applications"

    application_id = Column(Integer, primary_key=True, index=True)
    citizen_id = Column(Integer, ForeignKey("citizens.citizen_id"))
    scheme_id = Column(Integer, ForeignKey("schemes.scheme_id"))
    eligibility_status = Column(String(50))
    readiness_percentage = Column(Numeric(5, 2), default=0.00)
    application_status = Column(String(50), default="In Progress")
    created_at = Column(TIMESTAMP, server_default=func.current_timestamp())


class DocumentVerification(Base):
    __tablename__ = "document_verification"

    verification_id = Column(Integer, primary_key=True, index=True)
    application_id = Column(Integer, ForeignKey("applications.application_id"))
    document_name = Column(String(200))
    verification_status = Column(String(50))
    remarks = Column(Text)