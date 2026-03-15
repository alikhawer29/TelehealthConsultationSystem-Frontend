import * as Yup from "yup";

export const pushNotificationSchema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  message: Yup.string().required("Message is required"),
});

const timeSchema = Yup.object().shape({
  active: Yup.boolean(),
  start: Yup.string().when("active", {
    is: true,
    then: (schema) => schema.required("Start time is required"),
    otherwise: (schema) => schema.nullable(),
  }),
  end: Yup.string().when("active", {
    is: true,
    then: (schema) => schema.required("End time is required"),
    otherwise: (schema) => schema.nullable(),
  }),
});

export const branchValidation = Yup.object().shape({
  name: Yup.string().required("Branch Name is required"),
  manager_name: Yup.string().required("Manager Name is required"),
  phone: Yup.string()
    .matches(/^[0-9]+$/, "Must be only digits")
    .min(10, "Must be greater  then 10 digits")
    .max(15, "Must be less then 16 digits")
    .required("Contact Number is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  lat: Yup.number().required("Latitude is required"),
  lng: Yup.number().required("Longitude is required"),
  // address: Yup.string().required("Address is required"),
  timings: Yup.object()
    .shape({
      monday: timeSchema,
      tuesday: timeSchema,
      wednesday: timeSchema,
      thursday: timeSchema,
      friday: timeSchema,
      saturday: timeSchema,
      sunday: timeSchema,
    })
    .test("atLeastOneDay", "At least one day must be selected", (value) => {
      return Object.values(value).some((day) => day.active);
    }),
});

export const branchEditValidation = Yup.object().shape({
  name: Yup.string().required("Branch Name is required"),
  manager_name: Yup.string().required("Manager Name is required"),
  phone: Yup.string()
    .matches(/^[0-9]+$/, "Must be only digits")
    .min(10, "Must be greater  then 10 digits")
    .max(15, "Must be less then 16 digits")
    .required("Contact Number is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  timings: Yup.object()
    .shape({
      monday: timeSchema,
      tuesday: timeSchema,
      wednesday: timeSchema,
      thursday: timeSchema,
      friday: timeSchema,
      saturday: timeSchema,
      sunday: timeSchema,
    })
    .test("atLeastOneDay", "At least one day must be selected", (value) => {
      return Object.values(value).some((day) => day.active);
    }),
});

export const loyaltyValidation = Yup.object().shape({
  reward: Yup.string().required("Reward is required"),
  limit: Yup.number()
    .required("Limit is required")
    .positive("Limit must be a positive number"),
  number_of_orders: Yup.number()
    .required("No of Orders are required")
    .positive("No of Orders must be a positive number"),
  discount: Yup.number()
    .required("Discount is required")
    .positive("Discount must be a positive number"),
  validity: Yup.number()
    .required("Validity is required")
    .positive("Validity must be a positive number"),
});

export const forgotEmail = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
});

export const forgotCode = Yup.object().shape({
  code: Yup.string()
    .required("Verification code is required")
    .matches(/^\d{4}$/, "Verification code must be 4 digits"),
});

export const forgotPassword = Yup.object().shape({
  password: Yup.string().required("Password is required"),
  password_confirmation: Yup.string()
    .required("Confirm Password is required")
    .oneOf([Yup.ref("password"), null], "Confirm Password must match Password.")
    .label("Confirm Password"),
});

export const changePassword = Yup.object().shape({
  current_password: Yup.string().required("Current Password is required"),
  password: Yup.string().required("New Password is required"),
  password_confirmation: Yup.string()
    .required("Confirm Password is required")
    .oneOf([Yup.ref("password"), null], "Confirm Password must match Password.")
    .label("Confirm Password"),
});

export const loginValidationSchema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string().required("Password is required"),
});

export const contactValidationSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  subject: Yup.string().required("Subject is required"),
  message: Yup.string().required("Query is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  phone: Yup.string()
    .matches(/^[0-9]+$/, "Must be only digits")
    .min(10, "Must be greater  then 10 digits")
    .max(15, "Must be less then 16 digits")
    .required("Contact Number is required"),
});

export const registerValidationSchema = Yup.object().shape({
  first_name: Yup.string().required("First Name is required"),
  last_name: Yup.string().required("Last Name is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string().required("Password is required"),
  password_confirmation: Yup.string()
    .required("Confirm Password is required")
    .oneOf([Yup.ref("password"), null], "Confirm Password must match Password.")
    .label("Confirm Password"),
});

export const registerValidation = Yup.object().shape({
  name: Yup.string().required("Restaurant Name is required"),
  manager_name: Yup.string().required("Manager Name is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  phone: Yup.string()
    .matches(/^[0-9]+$/, "Must be only digits")
    .min(10, "Must be greater  then 10 digits")
    .max(15, "Must be less then 16 digits")
    .required("Contact Number is required"),
  password: Yup.string().required("Password is required"),
  password_confirmation: Yup.string()
    .required("Confirm Password is required")
    .oneOf([Yup.ref("password"), null], "Confirm Password must match Password.")
    .label("Confirm Password"),
});

export const promoCodeValidation = Yup.object().shape({
  code_name: Yup.string().required("Code Name is required"),
  code: Yup.string()
    .matches(/^[a-zA-Z0-9]+$/, "Code must be alphanumeric")
    .required("Code is required"),
  discount: Yup.number().required("Discount is required"),
  min_amount: Yup.number().required("Min Amount is required"),
  start_date: Yup.date().required("Start Date is required"),
  end_date: Yup.date()
    .min(Yup.ref("start_date"), "End Date must be after Start Date")
    .required("End Date is required"),
  branches: Yup.array().min(1, "Please select at least one branch"),
});

export const productValidation = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  price: Yup.number()
    .required("Price is required")
    .min(0, "Price must be a positive number"),
  description: Yup.string().required("Description is required"),
  availability: Yup.array().min(1, "Select at least one availability"),
  // image: Yup.mixed()
  //   .required("Image is required")
  //   .test("fileSize", "Image size should not exceed 1 MB", value => {
  //     return value && value.size <= 1024 * 1024;
  //   })
  //   .test("fileFormat", "Unsupported Format", value => {
  //     return value && ["image/jpg", "image/jpeg", "image/png"].includes(value.type);
  //   }),
  image: Yup.mixed()
    .test("fileSize", "Image size should not exceed 1 MB", (value) => {
      if (typeof value === "string") return true; // If it's a URL, skip this test
      return value && value.size <= 1024 * 1024;
    })
    .test("fileFormat", "Unsupported Format", (value) => {
      if (typeof value === "string") return true; // If it's a URL, skip this test
      return (
        value && ["image/jpg", "image/jpeg", "image/png"].includes(value.type)
      );
    }),
  category: Yup.string().required("Category is required"), // Add this line
});

export const paymentValidationSchema = Yup.object().shape({
  name: Yup.string()
    .required()
    .matches(/^[aA-zZ\s]+$/, "Only alphabets are allowed for Card Holder Name")
    .label("Card Holder Name"),
  cvc: Yup.string()
    .required("CVV Number is required")
    .max(3, "CVV Number must be exactly 3 digits")
    .min(3, "CVV Number must be exactly 3 digits")
    .label("CVV Number"),
  month: Yup.string()
    .test(
      "is-valid-expiration",
      "Expiration date must be greater than current date",
      function (value) {
        if (!value) return false; // if empty, return false
        const currentYear = new Date().getFullYear();
        const currentMonth = new Date().getMonth() + 1; // months are zero-based
        const [inputYear, inputMonth] = value.split("-").map(Number);
        return (
          inputYear > currentYear ||
          (inputYear === currentYear && inputMonth > currentMonth)
        );
      }
    )
    .required()
    .label("Expiration Date"),
  number: Yup.string()
    .required()
    .matches(/^\d{4}-\d{4}-\d{4}-\d{4}$/, "Invalid card number format")
    .label("Card Number"),
});

export const bankValidationSchema = Yup.object().shape({
  account_holder_name: Yup.string()
    .required("Account Holder Name is required")
    .matches(
      /^[aA-zZ\s]+$/,
      "Only alphabets are allowed for Account Holder Name"
    ),
  account_type: Yup.string()
    .required("Account Type is required")
    .matches(/^[aA-zZ\s]+$/, "Only alphabets are allowed for Account Type"),
  bank_name: Yup.string()
    .required("Bank Name is required")
    .matches(/^[aA-zZ\s]+$/, "Only alphabets are allowed for Bank Name"),
  routing_number: Yup.number().required("Routing Number is required"),
  account_number: Yup.number().required("Account Number is required"),
  confirm_account_number: Yup.number()
    .required("Confirm Account Number is required")
    .oneOf(
      [Yup.ref("account_number"), null],
      "Confirm Account Number must match Account Number."
    )
    .label("Confirm Account Number"),
});

export const profileValidationSchema = Yup.object().shape({
  first_name: Yup.string().required("First Name is required"),
  last_name: Yup.string().required("Last Name is required"),
});

export const adminProfileValidation = Yup.object().shape({
  first_name: Yup.string().required("First Name is required"),
  last_name: Yup.string().required("Last Name is required"),
  phone: Yup.string()
    .required("Phone number is required")
    .matches(/^\+?[1-9]\d{1,14}$/, "Phone number is not valid"),
});

export const doctorProfileValidation = Yup.object().shape({
  first_name: Yup.string().required("First Name is required").trim(),
  last_name: Yup.string().required("Last Name is required").trim(),
  phone: Yup.string()
    .required("Phone number is required")
    .matches(/^\+?[1-9]\d{1,14}$/, "Phone number is not valid"),
  about: Yup.string().required("About information is required"),
  experience: Yup.string().required("Experience is required"),
  languages: Yup.array().min(1, "At least one language is required"),
  session_type: Yup.array().test(
    "at-least-one-selected",
    "At least one session type must be selected",
    (arr) => arr && arr.some((session) => session.checked)
  ),
  education: Yup.array().of(
    Yup.object().shape({
      institution_name: Yup.string().required("Institution name is required"),
      degree_title: Yup.string().required("Degree title is required"),
    })
  ),
  authroity: Yup.string().required("License authority is required"),
  number: Yup.string()
    .matches(/^\d{5,8}$/, "License number must be 5 to 8 digits")
    .required("License number is required"),
  expiry: Yup.date().required("License expiry date is required"),
  specialty: Yup.string()
    .required("Specialty is required")
    .notOneOf(["Select Your Speciality"], "Please select a specialty"),
});

export const nurseProfileValidation = Yup.object().shape({
  first_name: Yup.string().required("First Name is required").trim(),
  last_name: Yup.string().required("Last Name is required").trim(),
  phone: Yup.string()
    .required("Phone number is required")
    .matches(/^\+?[1-9]\d{1,14}$/, "Phone number is not valid"),
  about: Yup.string().required("About information is required"),
  experience: Yup.string().required("Experience is required"),
  languages: Yup.array().min(1, "At least one language is required"),
  education: Yup.array().of(
    Yup.object().shape({
      institution_name: Yup.string().required("Institution name is required"),
      degree_title: Yup.string().required("Degree title is required"),
    })
  ),
  authroity: Yup.string().required("License authority is required"),
  number: Yup.string()
    .matches(/^\d{5,8}$/, "License number must be 5 to 8 digits")
    .required("License number is required"),
  expiry: Yup.date().required("License expiry date is required"),
});

export const specialitySchema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  image: Yup.mixed().required("Image is required"),
});

export const addMedicalSchema = Yup.object().shape({
  type: Yup.string().required("Type is required"),
  file: Yup.mixed().required("File is required"),
  file_name: Yup.string().required("File Name is required"),
  patient_id: Yup.string().required("Patient is required"),
  doctor_id: Yup.string().required("Doctor is required"),

});


export const professionalSchema = Yup.object().shape({
  first_name: Yup.string()
    .required("First Name is required")
    .min(2, "First Name must be at least 2 characters")
    .max(50, "First Name must not exceed 50 characters"),

  last_name: Yup.string()
    .required("Last Name is required")
    .min(2, "Last Name must be at least 2 characters")
    .max(50, "Last Name must not exceed 50 characters"),

  email: Yup.string()
    .required("Email is required")
    .email("Invalid email format"),

  professional: Yup.string().required("Professional type is required"),

  password: Yup.string().required("Password is required"),

  password_confirmation: Yup.string()
    .required("Confirm Password is required")
    .oneOf([Yup.ref("password"), null], "Passwords must match"),

  phone: Yup.string()
    .required("Contact number is required")
    .matches(/^\+?[1-9]\d{1,14}$/, "Please enter a valid contact number"),

  session_type: Yup.array().when("professional", {
    is: "Consultant",
    then: (schema) =>
      schema.test(
        "at-least-one-selected",
        "At least one session type must be selected",
        (arr) => arr && arr.some((session) => session.checked)
      ),
    otherwise: (schema) => schema.notRequired(),
  }),
});
export const editProfessionalSchema = Yup.object().shape({
  first_name: Yup.string()
    .required("First Name is required")
    .min(2, "First Name must be at least 2 characters")
    .max(50, "First Name must not exceed 50 characters"),

  last_name: Yup.string()
    .required("Last Name is required")
    .min(2, "Last Name must be at least 2 characters")
    .max(50, "Last Name must not exceed 50 characters"),

  phone: Yup.string()
    .required("Contact number is required")
    .matches(/^\+?[1-9]\d{1,14}$/, "Please enter a valid contact number"),

  professional: Yup.string().required("Professional type is required"),

  about: Yup.string().required("About information is required"),

  experience: Yup.string().required("Experience is required"),

  languages: Yup.array().min(1, "At least one language is required"),

  session_type: Yup.array().when("professional", {
    is: "Consultant",
    then: (schema) =>
      schema.test(
        "at-least-one-selected",
        "At least one session type must be selected",
        (arr) => arr && arr.some((session) => session.checked)
      ),
    otherwise: (schema) => schema.notRequired(),
  }),

  education: Yup.array().of(
    Yup.object().shape({
      institution_name: Yup.string().required("Institution name is required"),
      degree_title: Yup.string().required("Degree title is required"),
    })
  ),

  authroity: Yup.string().required("License authority is required"),
  number: Yup.string().required("License number is required"),
  expiry: Yup.string().required("License expiry is required"),
  specialty: Yup.string().required("Specialty is required"),
});
export const serviceValidationSchema1 = Yup.object().shape({
  name: Yup.string()
    .required("Service name is required")
    .min(3, "Service name must be at least 3 characters")
    .max(50, "Service name must not exceed 50 characters"),

  description: Yup.string()
    .required("Description is required")
    .min(10, "Description must be at least 10 characters")
    .max(500, "Description must not exceed 500 characters"),

  price: Yup.number()
    .required("Price is required")
    .min(0, "Price must be greater than or equal to 0")
    .typeError("Price must be a number"),

  status: Yup.string().required("Status is required"),

  image: Yup.mixed()
    .required("Cover image is required")
    .test("fileSize", "File size is too large", (value) => {
      if (!value) return true;
      return value.size <= 5 * 1024 * 1024; // 5MB limit
    })
    .test("fileType", "Unsupported file type", (value) => {
      if (!value) return true;
      return ["image/jpeg", "image/png", "image/jpg"].includes(value.type);
    }),

  // slots: Yup.object().test(
  //   "at-least-one-day",
  //   "At least one day must be enabled with valid time slots",
  //   function (value) {
  //     const hasEnabledDay = Object.values(value).some((day) => day.enabled);
  //     if (!hasEnabledDay) {
  //       return this.createError({
  //         message: "At least one day must be enabled",
  //       });
  //     }

  //     // Check if enabled days have valid time slots
  //     const invalidTimeSlots = Object.entries(value).some(([_, day]) => {
  //       if (!day.enabled) return false;

  //       return day.times.some((slot) => {
  //         if (!slot.startTime || !slot.endTime) return true;

  //         const start = new Date(`1970-01-01T${slot.startTime}`);
  //         const end = new Date(`1970-01-01T${slot.endTime}`);
  //         return start >= end;
  //       });
  //     });

  //     if (invalidTimeSlots) {
  //       return this.createError({
  //         message:
  //           "All enabled days must have valid time slots with end time greater than start time",
  //       });
  //     }

  //     return true;
  //   }
  // ),
});
export const slotValidationSchema = Yup.object().shape({
  slots: Yup.object().test(
    "at-least-one-day",
    "At least one day must be enabled with valid time slots",
    function (value) {
      const hasEnabledDay = Object.values(value).some((day) => day.status);
      if (!hasEnabledDay) {
        return this.createError({
          message: "At least one day must be enabled",
        });
      }

      // Check if enabled days have valid time slots
      const invalidTimeSlots = Object.entries(value).some(([_, day]) => {
        if (!day.status) return false;

        return day.times.some((slot) => {
          if (!slot.start_time || !slot.end_time) return true;

          const start = new Date(`1970-01-01T${slot.start_time}`);
          const end = new Date(`1970-01-01T${slot.end_time}`);
          return start >= end;
        });
      });

      if (invalidTimeSlots) {
        return this.createError({
          message:
            "All enabled days must have valid time slots with end time greater than start time",
        });
      }

      return true;
    }
  ),
});





export const labServiceValidationSchemas = Yup.object().shape({
  name: Yup.string()
    .required("Service name is required")
    .min(3, "Service name must be at least 3 characters")
    .max(50, "Service name must not exceed 50 characters"),

  description: Yup.string()
    .required("Description is required")
    .min(10, "Description must be at least 10 characters")
    .max(500, "Description must not exceed 500 characters"),

  price: Yup.number()
    .required("Price is required")
    .min(0, "Price must be greater than or equal to 0")
    .typeError("Price must be a number"),

  status: Yup.string().required("Status is required"),

  image: Yup.mixed()
    .required("Cover image is required")
    .test("fileSize", "File size is too large", (value) => {
      if (!value) return true;
      return value.size <= 5 * 1024 * 1024; // 5MB limit
    })
    .test("fileType", "Unsupported file type", (value) => {
      if (!value) return true;
      return ["image/jpeg", "image/png", "image/jpg"].includes(value.type);
    }),
});
export const bundleValidationSchema = Yup.object().shape({
  bundle_name: Yup.string().required("Bundle name is required"),
  about: Yup.string().required("About is required"),
  parameters_included: Yup.string().required("Parameters included is required"),
  precautions: Yup.string().required("Precautions is required"),
  fasting_requirments: Yup.string().required("Fasting requirments is required"),
  turnaround_time: Yup.string().required("Turnaround time is required"),
  when_to_get_tested: Yup.string().required("When to get tested is required"),
  price: Yup.number()
    .required("Price is required")
    .positive("Price must be positive")
    .typeError("Price must be a number"),
  status: Yup.string().required("Status is required"),

  image: Yup.mixed().required("Image is required"),
  icon: Yup.mixed().required("Icon is required"),
});
export const contactInformationSchema = Yup.object().shape({
  whatsapp_numbers: Yup.array()
    .of(
      Yup.string()
        .matches(/^\+?[0-9]{8,15}$/, "Please enter a valid WhatsApp number")
        .required("WhatsApp number is required")
    )
    .min(1, "At least one WhatsApp number is required"),

  landline_numbers: Yup.array()
    .of(
      Yup.string()
        .matches(/^\+?[0-9]{8,15}$/, "Please enter a valid landline number")
        .required("Landline number is required")
    )
    .min(1, "At least one landline number is required"),

  email: Yup.string()
    .email("Please enter a valid email address")
    .required("Email address is required"),

  website_link: Yup.string()
    .url("Please enter a valid website URL")
    .required("Website link is required"),

  social_media: Yup.array()
    .of(
      Yup.object().shape({
        name: Yup.string().required("Social media site name is required"),
        url: Yup.string()
          .url("Please enter a valid URL")
          .required("Account link is required"),
      })
    )
    .min(1, "At least one social media account is required"),
});
export const restaurantProfileValidation = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  manager_name: Yup.string().required("Manager Name is required"),
  description: Yup.string().required("Description is required"),
  phone: Yup.string()
    .matches(/^[0-9]+$/, "Must be only digits")
    .min(10, "Must be greater  then 10 digits")
    .max(15, "Must be less then 16 digits")
    .required("Contact Number is required"),
  account_holder_name: Yup.string().required("Account Holder Name is required"),
  account_number: Yup.string()
    .matches(/^\d+$/, "Account Number must be only digits")
    .required("Account Number is required"),
});

export const branchProfileValidation = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  phone: Yup.string()
    .matches(/^[0-9]+$/, "Must be only digits")
    .min(10, "Must be greater  then 10 digits")
    .max(15, "Must be less then 16 digits")
    .required("Contact Number is required"),
});

export const payoutValidation = (prevRate) =>
  Yup.object().shape({
    day: Yup.number()
      .typeError("Day must be a number")
      .required("Day is Required")
      .min(0, "Day must be a positive number")
      .test(
        "is-different",
        "The days have already been taken.",
        function (value) {
          return value !== prevRate;
        }
      ),
  });

export const commissionValidation = (prevRate) =>
  Yup.object().shape({
    rate: Yup.number()
      .typeError("Rate must be a number")
      .required("Rate is Required")
      .min(0, "Rate must be a positive number")
      .test(
        "is-different",
        "The Rate have already been taken.",
        function (value) {
          return value !== prevRate;
        }
      ),
  });

export const loyaltyDataValidation = (preValidity, preLimit) =>
  Yup.object().shape({
    limit: Yup.number()
      .typeError("limit must be a number")
      .required("limit is Required")
      .min(0, "limit must be a positive number")
      .test(
        "is-different",
        "The limit have already been taken.",
        function (value) {
          return value !== preLimit;
        }
      ),
    validity: Yup.number()
      .typeError("validity must be a number")
      .required("validity is Required")
      .min(0, "validity must be a positive number")
      .test(
        "is-different",
        "The validity have already been taken.",
        function (value) {
          return value !== preValidity;
        }
      ),
  });

// Utility function for time slot validation
// const validateTimeSlots = (slots) => {
//   // Check if slots is defined and is an object
//   if (!slots || typeof slots !== "object") return false;

//   // Check if at least one day has status true
//   const hasActiveDays = Object.values(slots).some((day) => day.status === true);

//   // If home service type, validate time slots
//   if (hasActiveDays) {
//     return Object.entries(slots).every(([day, daySlot]) => {
//       // If day is not active, skip validation
//       if (!daySlot.status) return true;

//       // Validate each time slot for the active day
//       return daySlot.times.every((time) => {
//         // Ensure both start and end times are provided for active days
//         if (!time.start_time || !time.end_time) return false;

//         // Convert times to comparable format
//         const startTime = new Date(`1970-01-01T${time.start_time}`);
//         const endTime = new Date(`1970-01-01T${time.end_time}`);

//         // Ensure end time is after start time
//         return startTime < endTime;
//       });
//     });
//   }

//   return false;
// };

const validateTimeSlots = (slots) => {
  if (!slots || typeof slots !== "object") return {};

  let errors = {}; // To store slot-specific errors

  Object.entries(slots).forEach(([day, daySlot]) => {
    if (!daySlot.status) return; // Skip validation for inactive days

    if (!Array.isArray(daySlot.times) || daySlot.times.length === 0) {
      errors[day] = "At least one valid time slot is required.";
      return;
    }

    daySlot.times.forEach((time, index) => {
      if (!time.start_time || !time.end_time) {
        errors[`${day}.${index}`] = "Start time and end time are required.";
      } else {
        const startTime = new Date(`1970-01-01T${time.start_time}`);
        const endTime = new Date(`1970-01-01T${time.end_time}`);

        if (startTime >= endTime) {
          errors[`${day}.${index}`] = "End time must be after start time.";
        }
      }
    });
  });

  return errors;
};

// Common validation for both home and lab services
const baseServiceValidationSchema = {
  name: Yup.string()
    .required("Service name is required")
    .min(3, "Service name must be at least 3 characters")
    .max(50, "Service name must not exceed 50 characters"),

  // description: Yup.string()
  //   .required("Description is required")
  //   .min(10, "Description must be at least 10 characters")
  //   .max(500, "Description must not exceed 500 characters"),

  price: Yup.number()
    .required("Price is required")
    .min(0, "Price must be greater than or equal to 0")
    .typeError("Price must be a number"),

  status: Yup.number()
    .required("Status is required")
    .oneOf([0, 1], "Status must be either Active or Inactive"),

  image: Yup.mixed()
    .required("Cover image is required")
    .test("fileOrUrl", "Invalid image format", (value) => {
      if (!value) return false;

      // Accept image URL (assuming URLs start with http or https)
      if (typeof value === "string" && value.startsWith("http")) {
        return true;
      }

      // Accept File object
      if (value instanceof File) {
        return ["image/jpeg", "image/png", "image/jpg"].includes(value.type);
      }

      return false;
    })
    .test("fileSize", "File size is too large (max 5MB)", (value) => {
      if (!value) return false;

      // Skip validation for URLs
      if (typeof value === "string" && value.startsWith("http")) {
        return true;
      }

      // Validate File size (max 5MB)
      if (value instanceof File) {
        return value.size <= 5 * 1024 * 1024;
      }

      return false;
    }),

  icon: Yup.mixed()
    .required("Icon is required")
    .test("fileOrUrl", "Invalid icon format", (value) => {
      if (!value) return false;

      // Accept image URL (assuming URLs start with http or https)
      if (typeof value === "string" && value.startsWith("http")) {
        return true;
      }

      // Accept File object
      if (value instanceof File) {
        return ["image/jpeg", "image/png", "image/jpg"].includes(value.type);
      }

      return false;
    })
    .test("fileSize", "File size is too large (max 5MB)", (value) => {
      if (!value) return false;

      // Skip validation for URLs
      if (typeof value === "string" && value.startsWith("http")) {
        return true;
      }

      // Validate File size (max 5MB)
      if (value instanceof File) {
        return value.size <= 5 * 1024 * 1024;
      }

      return false;
    }),
};

const homecareServiceValidationSchema = {
  about: Yup.string().required("About is required"),
  what_to_expect_during_the_sessions: Yup.array()
    .of(Yup.string().required("Session expectation is required"))
    .min(1, "At least one session expectation is required"),
  preparations_and_precautions: Yup.array()
    .of(Yup.string().required("Preparation/precaution is required"))
    .min(1, "At least one preparation/precaution is required"),
  who_should_consider_this_service: Yup.string().required(
    "Who should consider this service is required"
  ),
  conditions_to_treat: Yup.array()
    .of(Yup.string().required("Condition is required"))
    .min(1, "At least one condition is required"),
};

// Home service specific validation schema
export const serviceValidationSchema = Yup.object().shape({
  ...baseServiceValidationSchema,
  ...homecareServiceValidationSchema,

  slots: Yup.object().test(
    "slots-validation",
    "At least one valid time slot is required.",
    function (slots) {
      if (!slots) return true;

      let errors = {};
      let hasError = false;
      let hasActiveSlot = false;
      let hasValidTimeSlot = false;

      Object.entries(slots).forEach(([day, daySlot]) => {
        if (daySlot.status) {
          hasActiveSlot = true;

          daySlot.times.forEach((time, index) => {
            let timeErrors = {};

            if (!time.start_time) {
              timeErrors.start_time = "Start time is required";
              hasError = true;
            }
            if (!time.end_time) {
              timeErrors.end_time = "End time is required";
              hasError = true;
            }

            // Convert times to comparable format
            if (time.start_time && time.end_time) {
              const startTime = new Date(`1970-01-01T${time.start_time}`);
              const endTime = new Date(`1970-01-01T${time.end_time}`);

              if (startTime >= endTime) {
                timeErrors.end_time = "End time must be after start time";
                hasError = true;
              } else {
                // We have a valid time slot!
                hasValidTimeSlot = true;
              }
            }

            if (Object.keys(timeErrors).length > 0) {
              if (!errors[day]) errors[day] = { times: {} };
              errors[day].times[index] = timeErrors;
            }
          });
        }
      });

      // Check if we have at least one active day with valid time slots
      if (!hasActiveSlot || (hasActiveSlot && !hasValidTimeSlot)) {
        return this.createError({
          path: "slots",
          message: "At least one valid time slot is required.",
        });
      }

      if (hasError) {
        return this.createError({
          path: "slots",
          message: errors,
        });
      }

      return true;
    }
  ),
});

const labcareServiceValidation = {
  about: Yup.string().required("About is required"),
  parameters_included: Yup.string().required("parameters included is required"),
  precautions: Yup.string().required("precautions is required"),
  fasting_requirments: Yup.string().required("fasting requirments is required"),
  turnaround_time: Yup.string().required("turnaround time is required"),
  when_to_get_tested: Yup.string().required("when to get tested is required"),
};

const nursingCareServiceValidation = {
  about: Yup.string().required("About is required"),
  what_to_expect_during_the_sessions: Yup.array()
    .of(Yup.string().required("Session expectation is required"))
    .min(1, "At least one session expectation is required"),
  who_should_consider_this_service: Yup.string().required(
    "Who should consider this service is required"
  ),
  conditions_to_treat: Yup.array()
    .of(Yup.string().required("Condition is required"))
    .min(1, "At least one condition is required"),
  preparations_and_precautions: Yup.array()
    .of(Yup.string().required("Preparation/precaution is required"))
    .min(1, "At least one preparation/precaution is required"),
};

const ivDripsServiceValidation = {
  general_information: Yup.string().required("general information is required"),
  ingredients: Yup.array()
    .of(Yup.string().required("Ingredient is required"))
    .min(1, "At least one ingredient is required"),
  preparations: Yup.string().required("preparations is required"),
  administration_time: Yup.string().required("administration time is required"),
  restriction: Yup.array()
    .of(Yup.string().required("Restriction is required"))
    .min(1, "At least one restriction is required"),
};

// Lab service validation schema (without slots)
export const labServiceValidationSchema = Yup.object().shape({
  ...baseServiceValidationSchema,
  ...labcareServiceValidation,
});

export const nursingCareServiceValidationSchema = Yup.object().shape({
  ...baseServiceValidationSchema,
  ...nursingCareServiceValidation,
});

export const ivpDripsServiceValidationSchema = Yup.object().shape({
  ...baseServiceValidationSchema,
  ...ivDripsServiceValidation,
});

export const bannerValidationSchema = Yup.object().shape({
  status: Yup.string().required("Status is required"),
  image: Yup.mixed().required("Image is required"),
});

export const aboutUsValidationSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  title: Yup.string().required("Title is required"),
  slug: Yup.string().required("Slug is required"),
  description: Yup.string().required("Description is required"),
  status: Yup.number().required("Status is required"),
  banner_image: Yup.mixed()
    .test("fileOrUrl", "Banner image is required", (value) => {
      if (!value) return false;

      // Accept image URL (for edit mode with existing image)
      if (typeof value === "string" && value.startsWith("http")) {
        return true;
      }

      // Accept File object (for new uploads)
      if (value instanceof File) {
        return ["image/jpeg", "image/png", "image/jpg"].includes(value.type);
      }

      return false;
    })
    .test("fileSize", "File size is too large (max 5MB)", (value) => {
      if (!value) return false;

      // Skip validation for URLs
      if (typeof value === "string" && value.startsWith("http")) {
        return true;
      }

      // Validate File size (max 5MB)
      if (value instanceof File) {
        return value.size <= 5 * 1024 * 1024;
      }

      return false;
    }),
});
