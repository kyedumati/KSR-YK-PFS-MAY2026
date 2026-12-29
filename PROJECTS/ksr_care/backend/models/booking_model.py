from pydantic import BaseModel, Field


class BookAppointmentRequest(BaseModel):
    doctorId: int | None = Field(default=None, alias="doctorid")
    slot: str | None = None
    fullName: str | None = None
    phone: str | None = None
    age: int | None = None
    visitType: str | None = "first"
    reason: str | None = None

    model_config = {"populate_by_name": True}
