# KSR Care Backend API

FastAPI + MySQL service for the KSR Care React app.

## Setup

```bash
cd PROJECTS/ksr_care/backend
pip install -r requirements.txt
python seed.py
uvicorn main:app --reload --port 8000
```

Default MySQL login matches the local training setup: `root` / `root` on `localhost:3306`.
Override with `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT`, and `DB_NAME` if needed.

The API creates `ksr_care_db` on startup and seeds the current doctors if the table is empty.

## Endpoints

- `GET /api/doctors` — all doctors
- `GET /api/doctors?speciality=Cardiologist` — doctors for one speciality
- `GET /api/specialities` — distinct speciality names
- `POST /api/bookappointment` — book a slot

Example booking body:

```json
{
  "doctorId": 1,
  "slot": "09:30",
  "fullName": "Kasi Yedumati",
  "phone": "9876543210",
  "age": 32,
  "visitType": "first",
  "reason": "Chest pain"
}
```
