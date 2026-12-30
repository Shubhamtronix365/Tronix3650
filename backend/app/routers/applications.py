import os
import uuid
import logging
from pathlib import Path
from typing import Optional

from email_validator import EmailNotValidError, validate_email
from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from ..database import get_db
from ..models.models import Application
from ..schemas import ApplicationResponse

logger = logging.getLogger(__name__)
router = APIRouter()

ALLOWED_EXTENSIONS = {".pdf", ".doc", ".docx"}
MAX_RESUME_BYTES = 5 * 1024 * 1024  # 5 MB


@router.post("/applications", response_model=ApplicationResponse, status_code=201)
async def submit_application(
    role_id: str = Form(..., min_length=2, max_length=80),
    role_title: str = Form(..., min_length=2, max_length=120),
    name: str = Form(..., min_length=2, max_length=100),
    email: str = Form(..., max_length=120),
    phone: str = Form(..., min_length=7, max_length=30),
    education: str = Form(..., min_length=2, max_length=200),
    experience: Optional[str] = Form(None, max_length=150),
    portfolio_url: Optional[str] = Form(None, max_length=300),
    cover_note: Optional[str] = Form(None, max_length=2000),
    resume: UploadFile = File(...),
    db: Session = Depends(get_db),
):
    # Validate email format at boundary
    try:
        validated = validate_email(email.strip(), check_deliverability=False)
        normalized_email = validated.normalized
    except EmailNotValidError as exc:
        raise HTTPException(status_code=422, detail=f"Invalid email address: {str(exc)}")

    # Validate portfolio URL if provided
    clean_portfolio = portfolio_url.strip() if portfolio_url else None
    if clean_portfolio and not (
        clean_portfolio.startswith("https://") or clean_portfolio.startswith("http://")
    ):
        raise HTTPException(
            status_code=422, detail="Portfolio URL must start with http:// or https://"
        )

    # Validate resume file extension & size
    original_name = Path(resume.filename or "").name
    ext = Path(original_name).suffix.lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail="Invalid resume file type. Please upload a PDF, DOC, or DOCX file.",
        )

    contents = await resume.read(MAX_RESUME_BYTES + 1)
    if len(contents) == 0:
        raise HTTPException(status_code=400, detail="Uploaded resume file is empty.")
    if len(contents) > MAX_RESUME_BYTES:
        raise HTTPException(
            status_code=400, detail="Resume file exceeds the 5 MB size limit."
        )

    # Safe disk storage outside public/dist
    upload_root = Path(os.getenv("UPLOAD_DIR", "backend/uploads/resumes"))
    upload_root.mkdir(parents=True, exist_ok=True)
    stored_filename = f"{uuid.uuid4().hex}{ext}"
    stored_path = upload_root / stored_filename
    stored_path.write_bytes(contents)

    record = Application(
        role_id=role_id.strip(),
        role_title=role_title.strip(),
        name=name.strip(),
        email=normalized_email,
        phone=phone.strip(),
        education=education.strip(),
        experience=experience.strip() if experience else None,
        portfolio_url=clean_portfolio,
        cover_note=cover_note.strip() if cover_note else None,
        resume_filename=original_name[:255],
        resume_stored_path=str(stored_path),
        status="received",
    )

    try:
        db.add(record)
        db.commit()
        db.refresh(record)
    except SQLAlchemyError as exc:
        db.rollback()
        if stored_path.exists():
            stored_path.unlink(missing_ok=True)
        logger.error("Database error saving application: %s", str(exc))
        raise HTTPException(status_code=500, detail="Could not save application.")

    return ApplicationResponse(
        id=record.id,
        role_id=record.role_id,
        role_title=record.role_title,
        status=record.status,
        submitted_at=record.created_at,
    )
