const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000";

async function readJson(response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }
  return data;
}

export async function fetchDoctors(speciality) {
  const params = new URLSearchParams();
  if (speciality && speciality !== "All") {
    params.set("speciality", speciality); // ?speciality=Cardiologist
  }
  const query = params.toString();
  const response = await fetch(`${API_BASE}/api/doctors${query ? `?${query}` : ""}`); //http://127.0.0.1:8000/api/doctors?speciality=Cardiologist
  
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }
  return data;
}

export async function bookAppointment(payload) {
  const response = await fetch(`${API_BASE}/api/bookappointment`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return readJson(response);
}

