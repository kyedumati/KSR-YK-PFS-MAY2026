

export function validateBooking(values) { // values : abc, 130, false

    const errors = {};

    if (values.fullName.trim().length < 3) {
       errors.fullName = "Enter the Patients full name atleast 3 letters";
    }

    const age = Number(values.age);
    if(age === "" || !Number.isInteger(age) || age<1 || age>120) {
        errors.age= "Enter age between 1 and 120";
    }

    if(!values.consent) {
        errors.consent = "Please confirm the details before booking";
    }

    return errors;
}