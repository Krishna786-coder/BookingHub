import * as yup from "yup";

export const bookingSchema = yup.object({
  name: yup.string().required("Name is required"),
  date: yup.string().required("Date is required"),
  service: yup.string().required("Service is required"),
});
