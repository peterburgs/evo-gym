import * as yup from "yup";

export const contactFormValidationSchema = yup.object().shape({
  name: yup
    .string()
    .min(2, " Name must be greater than 1 character")
    .max(512, "Name might be too long?")
    .required("We need your name for greeting"),
  email: yup
    .string()
    .email("Look like this email is invalid")
    .required("We need your email for contacting"),
  phoneNumber: yup
    .string()
    .min(10)
    .max(10)
    .required("We need your number to make a call later on"),
  message: yup.string().optional(),
});
