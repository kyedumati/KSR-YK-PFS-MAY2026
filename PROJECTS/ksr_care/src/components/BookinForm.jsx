import { useId, useState } from "react";
import Field from "./Field.jsx";
import { validateBooking } from "../utils/bookformvalidate.js";
import { bookAppointment } from "../apiClient.js";

const initialValues = {
  fullName: "",
  phone: "",
  age: "",
  visitType: "first",
  reason: "",
  consent: false,
};

const MAX_REASON = 200;

function BookingForm({ doctorId, doctorName, slot, onCancel, onBooked }) {
  const [values, setValues] = useState(initialValues);
  const [wasSubmitted, setWasSubmitted] = useState(false);
  const [isBooked, setIsBooked] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const id = useId();

  const errors = wasSubmitted ? validateBooking(values) : {};

  function handleChange(event) {
    const { name, type, value, checked } = event.target;
    setValues({ ...values, [name]: type === "checkbox" ? checked : value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setWasSubmitted(true);
    setSubmitError("");

    const problems = validateBooking(values);
    if (Object.keys(problems).length > 0) {
      return;
    }

    setIsSaving(true);
    try {
      await bookAppointment({ //calling backend api
        doctorId,
        slot,
        fullName: values.fullName.trim(),
        phone: values.phone.trim(),
        age: Number(values.age),
        visitType: values.visitType,
        reason: values.reason.trim(),
      });
      setIsBooked(true); // we are setting frontend state variable as booked 
      if (onBooked) {
        onBooked();
      }
    } catch (error) {
      setSubmitError(error.message || "Could not book this appointment");
    } finally {
      setIsSaving(false);
    }
  }

  if (isBooked) {
    return (
      <div className="slot-picker">
        <p className="notice" role="status">
          Booked: {values.fullName.trim()} with {doctorName} at {slot}
        </p>
      </div>
    );
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate>
      <h4>Patient details for {slot}</h4>

      <Field label="Full name" htmlFor={`${id}-fullName`} error={errors.fullName}>
        <input
          id={`${id}-fullName`}
          name="fullName"
          type="text"
          autoComplete="name"
          value={values.fullName}
          onChange={handleChange}
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? `${id}-fullName-error` : undefined}
        />
      </Field>

      <Field label="Mobile number" htmlFor={`${id}-phone`} error={errors.phone}>
        <input
          id={`${id}-phone`}
          name="phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          value={values.phone}
          onChange={handleChange}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? `${id}-phone-error` : undefined}
        />
      </Field>

      <Field label="Age" htmlFor={`${id}-age`} error={errors.age}>
        <input
          id={`${id}-age`}
          name="age"
          type="number"
          min="1"
          max="120"
          value={values.age}
          onChange={handleChange}
          aria-invalid={Boolean(errors.age)}
          aria-describedby={errors.age ? `${id}-age-error` : undefined}
        />
      </Field>

      <Field label="Visit type" htmlFor={`${id}-visitType`}>
        <select id={`${id}-visitType`} name="visitType" value={values.visitType} onChange={handleChange}>
          <option value="first">First visit</option>
          <option value="follow-up">Follow-up</option>
        </select>
      </Field>

      <Field label="Reason for visit (optional)" htmlFor={`${id}-reason`}>
        <textarea
          id={`${id}-reason`}
          name="reason"
          rows="2"
          maxLength={MAX_REASON}
          value={values.reason}
          onChange={handleChange}
        />
        <p className="field-hint">{MAX_REASON - values.reason.length} characters left</p>
      </Field>

      <div className="field">
        <label className="checkbox-row">
          <input
            name="consent"
            type="checkbox"
            checked={values.consent}
            onChange={handleChange}
            aria-invalid={Boolean(errors.consent)}
          />
          I confirm these details are correct.
        </label>
        {errors.consent && <p className="field-error">{errors.consent}</p>}
      </div>

      {submitError && <p className="field-error">{submitError}</p>}

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={isSaving}>
          {isSaving ? "Booking..." : `Book ${slot}`}
        </button>
        <button type="button" className="btn btn-outline" onClick={onCancel}>
          Back
        </button>
      </div>
    </form>
  );
}

export default BookingForm;
