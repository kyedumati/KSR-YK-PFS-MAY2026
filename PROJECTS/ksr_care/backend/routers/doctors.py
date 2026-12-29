from fastapi import APIRouter, Depends, Query
from sqlalchemy import text

from connection import get_db_connection

router = APIRouter(tags=["doctors"])


def serialize_doctor(row, slots):
    rating = row["rating"]
    return {
        "id": row["id"],
        "name": row["name"],
        "speciality": row["speciality"],
        "qualifications": row["qualifications"],
        "experience": row["experience"],
        "fee": float(row["fee"]),
        "rating": float(rating) if rating is not None else None,
        "availableToday": bool(row["available_today"]),
        "slots": [slot["slot"] for slot in slots],
        "bookedSlots": [slot["slot"] for slot in slots if slot["is_booked"]],
    }


@router.get("/api/doctors")
def list_doctors(
    speciality: str | None = Query(default=None),
    conn=Depends(get_db_connection),
):
    params = {}
    query = "SELECT * FROM doctors"
    if speciality and speciality.strip() and speciality.strip().lower() != "all":
        query += " WHERE LOWER(speciality) = LOWER(:speciality)"
        params["speciality"] = speciality.strip()
    query += " ORDER BY id"

    doctors = conn.execute(text(query), params).mappings().all()
    result = []
    for doctor in doctors:
        slots = conn.execute(
            text(
                """
                SELECT slot, is_booked
                FROM doctor_slots
                WHERE doctor_id = :doctor_id
                ORDER BY id
                """
            ),
            {"doctor_id": doctor["id"]},
        ).mappings().all()
        result.append(serialize_doctor(doctor, slots))
    return result


@router.get("/api/specialities")
def list_specialities(conn=Depends(get_db_connection)):
    rows = conn.execute(
        text("SELECT DISTINCT speciality FROM doctors ORDER BY speciality")
    ).mappings().all()
    return [row["speciality"] for row in rows]
