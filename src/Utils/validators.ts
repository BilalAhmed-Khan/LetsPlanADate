import * as Yup from 'yup';

export const loginValidation = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});

export const forgotEmailValidation = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Email is required'),
});
export const forgotPhoneValidation = Yup.object().shape({
  phone: Yup.string().required('Phone Number is required'),
});

export const verificationSchema = Yup.object().shape({
  otp: Yup.string().length(4).required('Invalid code please try again'),
});

export const recoverSchema = Yup.object().shape({
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  password_confirmation: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match')
    .required('Confirm Password is required'),
});

export const signupValidator = Yup.object().shape({
  name: Yup.string()
    .matches(/^[A-Za-z\s]+$/, 'name can only contain letters')
    .required('First Name is required'),
  sur_name: Yup.string()
    .matches(/^[A-Za-z\s]+$/, 'Surname can only contain letters')
    .required('Last Name is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  // dialing_code: Yup.string(),
  // country_code: Yup.string(),
  phone: Yup.string()
    .matches(/^\d+$/, 'Phone Number must contain only digits')
    .required('Phone number is required')
    .max(15, 'Phone Number can be of maximum 15 digits'),
  dob: Yup.string().required('Date Of Birth is required'),
  country: Yup.string().required('Country is required'),
  city: Yup.string().required('City is required'),
  location: Yup.string().required('Location is required'),
  weight: Yup.string().required('Weight is required'),
  length: Yup.string().required('Length is required'),
  delivery: Yup.string().required('Date is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  password_confirmation: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match')
    .required('Confirm Password is required'),
});

export const mothersSchema = Yup.object().shape({
  pregnancy: Yup.number(),
  children: Yup.number(),
  miscarriages: Yup.number(),
  births: Yup.number(),
  cSections: Yup.number(),
  birthGender: Yup.string().required('Gender Required'),
  birthStatus: Yup.string().required('Status Required'),
  birthYear: Yup.string().required('Year Required'),
  cGender: Yup.string().required('Gender Required'),
  cStatus: Yup.string().required('Status Required'),
  cYear: Yup.string().required('Year Required'),
  medicalHistory: Yup.array().of(
    Yup.object().shape({
      diagnosis: Yup.string().required('Diagnosis is required'),
      since: Yup.number().required('Since is required'),
    }),
  ),
  drugs: Yup.array(),
  Occupation: Yup.array().of(Yup.string().required('Occupation is required')),
  // allergies: Yup.array().of(Yup.string().required('Allergy is required')),
});
