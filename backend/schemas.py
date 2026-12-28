from pydantic import BaseModel, Field, ConfigDict
from decimal import Decimal
from typing import Optional
from datetime import date


# =====================================
# CITIZEN SCHEMAS
# =====================================

class CitizenCreate(BaseModel):

    full_name: str = Field(min_length=2, max_length=100)
    age: int = Field(ge=0, le=120)
    state: str
    district: str
    occupation: str
    annual_income: Decimal = Field(ge=0)


class CitizenResponse(CitizenCreate):

    citizen_id: int

    model_config = ConfigDict(from_attributes=True)


# =====================================
# SCHEME SCHEMAS
# =====================================

class SchemeCreate(BaseModel):

    scheme_name: str = Field(min_length=3, max_length=200)
    description: Optional[str] = None
    state: Optional[str] = None
    category: Optional[str] = None
    source_name: Optional[str] = None
    effective_from: Optional[date] = None
    effective_to: Optional[date] = None


class SchemeResponse(SchemeCreate):

    scheme_id: int

    model_config = ConfigDict(from_attributes=True)


# =====================================
# ELIGIBILITY RULE SCHEMAS
# =====================================

class EligibilityRuleCreate(BaseModel):

    scheme_id: int
    field_name: str
    operator: str
    expected_value: str
    explanation: Optional[str] = None


# =====================================
# REQUIRED DOCUMENT SCHEMAS
# =====================================

class RequiredDocumentCreate(BaseModel):

    scheme_id: int
    document_name: str
    is_mandatory: bool = True