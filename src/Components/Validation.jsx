import * as Yup from "yup";

export const signupSchema = Yup.object({
  firstName: Yup.string()
    .min(2, "Too short!")
    .required("First Name is required"),

  lastName: Yup.string()
    .min(2, "Too short!")
    .required("Last Name is required"),

  email: Yup.string()
    .email("Invalid email")
    .required("Email is required"),

  password: Yup.string()
    .min(6, "Minimum 6 characters")
    .required("Password is required"),

  confirmPassword: Yup.string()
    .min(6, "Minimum 6 characters")
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Confirm Password is required"),
});

export const signinSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email")
    .required("Email is required"),

  password: Yup.string()
    .required("Password is required"),
});

export const createPostSchema = Yup.object({
  title: Yup.string()
    .min(1, "Title is required")
    .required("Title is required"),

  content: Yup.string()
    .min(1, "Content is required")
    .required("Content is required"),
});