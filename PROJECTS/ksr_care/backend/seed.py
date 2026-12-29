from sqlalchemy import text

from connection import engine, ensure_database

DOCTORS = [
    {
        "id": 1,
        "name": "Dr. Asha Rao",
        "speciality": "Cardiologist",
        "qualifications": "MBBS, MD",
        "experience": 14,
        "fee": 600.00,
        "rating": 4.8,
        "available_today": True,
        "slots": ["09:30", "10:00", "11:00", "18:00"],
        "booked_slots": ["10:00", "18:00"],
    },
    {
        "id": 13,
        "name": "Dr. Vikram",
        "speciality": "Cardiologist",
        "qualifications": "MBBS, MD",
        "experience": 14,
        "fee": 600.00,
        "rating": 4.8,
        "available_today": True,
        "slots": ["09:30", "10:00", "11:00"],
        "booked_slots": ["10:00", "18:00"],
    },
    {
        "id": 2,
        "name": "Dr. Ravi Menon",
        "speciality": "Orthopedic",
        "qualifications": "MBBS, MS Ortho",
        "experience": 11,
        "fee": 750.00,
        "rating": None,
        "available_today": True,
        "slots": ["10:00", "11:30", "16:00", "17:30"],
        "booked_slots": ["11:30"],
    },
    {
        "id": 3,
        "name": "Dr. Priya Nair",
        "speciality": "Dermatologist",
        "qualifications": "MBBS, MD Dermatology",
        "experience": 8,
        "fee": 500.00,
        "rating": 4.9,
        "available_today": True,
        "slots": ["09:00", "09:45", "12:00", "15:00"],
        "booked_slots": ["09:00", "15:00"],
    },
    {
        "id": 4,
        "name": "Dr. Suresh Iyer",
        "speciality": "Neurologist",
        "qualifications": "MBBS, DM Neurology",
        "experience": 18,
        "fee": 1200.00,
        "rating": 4.7,
        "available_today": False,
        "slots": ["10:30", "14:00", "16:30"],
        "booked_slots": ["10:30", "14:00", "16:30"],
    },
    {
        "id": 5,
        "name": "Dr. Meera Krishnan",
        "speciality": "Pediatrician",
        "qualifications": "MBBS, MD Pediatrics",
        "experience": 9,
        "fee": 450.00,
        "rating": 4.5,
        "available_today": True,
        "slots": ["08:30", "09:15", "11:00", "13:30"],
        "booked_slots": ["08:30"],
    },
    {
        "id": 6,
        "name": "Dr. Anil Desai",
        "speciality": "General Physician",
        "qualifications": "MBBS, MD Medicine",
        "experience": 22,
        "fee": 400.00,
        "rating": 4.4,
        "available_today": True,
        "slots": ["09:00", "10:00", "11:00", "12:00", "18:00"],
        "booked_slots": ["10:00", "12:00"],
    },
    {
        "id": 7,
        "name": "Dr. Fatima Sheikh",
        "speciality": "Gynecologist",
        "qualifications": "MBBS, MS OBGYN",
        "experience": 13,
        "fee": 800.00,
        "rating": 4.8,
        "available_today": True,
        "slots": ["11:00", "12:30", "15:30", "17:00"],
        "booked_slots": ["17:00"],
    },
    {
        "id": 8,
        "name": "Dr. Vikram Joshi",
        "speciality": "ENT Specialist",
        "qualifications": "MBBS, MS ENT",
        "experience": 7,
        "fee": 550.00,
        "rating": 4.3,
        "available_today": False,
        "slots": ["10:00", "11:00", "16:00"],
        "booked_slots": ["10:00", "11:00", "16:00"],
    },
    {
        "id": 9,
        "name": "Dr. Kavitha Reddy",
        "speciality": "Psychiatrist",
        "qualifications": "MBBS, MD Psychiatry",
        "experience": 10,
        "fee": 900.00,
        "rating": 4.6,
        "available_today": True,
        "slots": ["09:30", "11:30", "14:30", "16:30"],
        "booked_slots": ["11:30", "16:30"],
    },
    {
        "id": 10,
        "name": "Dr. Arjun Patel",
        "speciality": "Gastroenterologist",
        "qualifications": "MBBS, DM Gastroenterology",
        "experience": 15,
        "fee": 1100.00,
        "rating": 4.7,
        "available_today": True,
        "slots": ["10:15", "12:00", "15:45"],
        "booked_slots": [],
    },
    {
        "id": 11,
        "name": "Dr. Neha Gupta",
        "speciality": "Ophthalmologist",
        "qualifications": "MBBS, MS Ophthalmology",
        "experience": 6,
        "fee": 650.00,
        "rating": 4.2,
        "available_today": True,
        "slots": ["09:00", "10:30", "13:00", "17:15"],
        "booked_slots": ["09:00", "13:00"],
    },
    {
        "id": 12,
        "name": "Dr. Mohammed Farooq",
        "speciality": "Pulmonologist",
        "qualifications": "MBBS, MD Pulmonology",
        "experience": 12,
        "fee": 700.00,
        "rating": 4.5,
        "available_today": False,
        "slots": ["11:00", "14:00"],
        "booked_slots": ["11:00"],
    },
]


def create_tables(conn):
    conn.execute(
        text(
            """
            CREATE TABLE IF NOT EXISTS doctors (
                id INT PRIMARY KEY AUTO_INCREMENT,
                name VARCHAR(120) NOT NULL,
                speciality VARCHAR(80) NOT NULL,
                qualifications VARCHAR(120) NOT NULL,
                experience INT NOT NULL,
                fee DECIMAL(10, 2) NOT NULL,
                rating DECIMAL(2, 1) NULL,
                available_today TINYINT(1) NOT NULL DEFAULT 1
            )
            """
        )
    )
    conn.execute(
        text(
            """
            CREATE TABLE IF NOT EXISTS doctor_slots (
                id INT PRIMARY KEY AUTO_INCREMENT,
                doctor_id INT NOT NULL,
                slot VARCHAR(8) NOT NULL,
                is_booked TINYINT(1) NOT NULL DEFAULT 0,
                UNIQUE KEY uniq_doctor_slot (doctor_id, slot),
                CONSTRAINT fk_slots_doctor
                    FOREIGN KEY (doctor_id) REFERENCES doctors(id)
            )
            """
        )
    )
    conn.execute(
        text(
            """
            CREATE TABLE IF NOT EXISTS appointments (
                id INT PRIMARY KEY AUTO_INCREMENT,
                doctor_id INT NOT NULL,
                slot VARCHAR(8) NOT NULL,
                full_name VARCHAR(120) NOT NULL,
                phone VARCHAR(20) NULL,
                age INT NOT NULL,
                visit_type VARCHAR(20) NOT NULL,
                reason VARCHAR(200) NULL,
                created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
                UNIQUE KEY uniq_appointment_slot (doctor_id, slot),
                CONSTRAINT fk_appointments_doctor
                    FOREIGN KEY (doctor_id) REFERENCES doctors(id)
            )
            """
        )
    )


def seed_doctors(conn):
    existing = conn.execute(text("SELECT COUNT(*) FROM doctors")).scalar()
    if existing:
        return

    for doctor in DOCTORS:
        conn.execute(
            text(
                """
                INSERT INTO doctors
                    (id, name, speciality, qualifications, experience, fee, rating, available_today)
                VALUES
                    (:id, :name, :speciality, :qualifications, :experience, :fee, :rating, :available_today)
                """
            ),
            {
                "id": doctor["id"],
                "name": doctor["name"],
                "speciality": doctor["speciality"],
                "qualifications": doctor["qualifications"],
                "experience": doctor["experience"],
                "fee": doctor["fee"],
                "rating": doctor["rating"],
                "available_today": 1 if doctor["available_today"] else 0,
            },
        )
        booked = set(doctor["booked_slots"])
        for slot in doctor["slots"]:
            conn.execute(
                text(
                    """
                    INSERT INTO doctor_slots (doctor_id, slot, is_booked)
                    VALUES (:doctor_id, :slot, :is_booked)
                    """
                ),
                {
                    "doctor_id": doctor["id"],
                    "slot": slot,
                    "is_booked": 1 if slot in booked else 0,
                },
            )


def prepare_database():
    ensure_database()
    with engine.begin() as conn:
        create_tables(conn)
        seed_doctors(conn)


if __name__ == "__main__":
    prepare_database()
    print("ksr_care_db is ready")
