from datetime import datetime

from fastapi import APIRouter, Depends
from fastapi.responses import JSONResponse
from sqlalchemy import text

from connection import get_db_connection
from models.booking_model import BookAppointmentRequest

router = APIRouter(tags=["appointments"])

ALLOWED_VISIT_TYPES = {"first", "follow-up"}


def reject(message: str, status_code: int = 400):
    return JSONResponse(status_code=status_code, content={"message": message})


@router.post("/api/bookappointment")
def book_appointment(body: BookAppointmentRequest, conn=Depends(get_db_connection)):
    if body.doctorId is None:
        return reject("Doctor id is required")
    if not body.slot or not body.slot.strip():
        return reject("Slot is required")

    full_name = (body.fullName or "").strip()
    if len(full_name) < 3:
        return reject("Enter the patient's full name, at least 3 letters")

    if body.age is None or not isinstance(body.age, int) or body.age < 1 or body.age > 120:
        return reject("Enter age between 1 and 120")

    visit_type = (body.visitType or "first").strip()
    if visit_type not in ALLOWED_VISIT_TYPES:
        return reject("Visit type is not valid")

    reason = (body.reason or "").strip()
    if len(reason) > 200:
        return reject("Reason must be 200 characters or less")

    phone = (body.phone or "").strip() or None
    slot = body.slot.strip()

    doctor = conn.execute(
        text("SELECT id, name, available_today FROM doctors WHERE id = :id"),
        {"id": body.doctorId},
    ).mappings().first()
    if doctor is None:
        return reject("Doctor not found", 404)

    slot_row = conn.execute(
        text(
            """
            SELECT id, is_booked
            FROM doctor_slots
            WHERE doctor_id = :doctor_id AND slot = :slot
            FOR UPDATE
            """
        ),
        {"doctor_id": body.doctorId, "slot": slot},
    ).mappings().first()
    if slot_row is None:
        return reject("This slot is not available for the selected doctor")
    if slot_row["is_booked"]:
        return reject("This slot is already booked", 409)

    try:
        result = conn.execute(
            text(
                """
                INSERT INTO appointments
                    (doctor_id, slot, full_name, phone, age, visit_type, reason, created_at)
                VALUES
                    (:doctor_id, :slot, :full_name, :phone, :age, :visit_type, :reason, :created_at)
                """
            ),
            {
                "doctor_id": body.doctorId,
                "slot": slot,
                "full_name": full_name,
                "phone": phone,
                "age": body.age,
                "visit_type": visit_type,
                "reason": reason or None,
                "created_at": datetime.now(),
            },
        )
        conn.execute(
            text(
                """
                UPDATE doctor_slots
                SET is_booked = 1
                WHERE doctor_id = :doctor_id AND slot = :slot
                """
            ),
            {"doctor_id": body.doctorId, "slot": slot},
        )

        remaining = conn.execute(
            text(
                """
                SELECT COUNT(*) FROM doctor_slots
                WHERE doctor_id = :doctor_id AND is_booked = 0
                """
            ),
            {"doctor_id": body.doctorId},
        ).scalar()
        if remaining == 0:
            conn.execute(
                text("UPDATE doctors SET available_today = 0 WHERE id = :id"),
                {"id": body.doctorId},
            )

        conn.commit()
    except Exception:
        conn.rollback()
        raise

    return JSONResponse(
        status_code=201,
        content={
            "id": result.lastrowid,
            "doctorId": body.doctorId,
            "doctorName": doctor["name"],
            "slot": slot,
            "fullName": full_name,
            "phone": phone,
            "age": body.age,
            "visitType": visit_type,
            "reason": reason or None,
            "message": "Appointment booked",
        },
    )
