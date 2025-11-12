import * as yup from "yup";

export const validationSchema = yup.object().shape({
  name: yup
    .string()
    .required("Введите имя")
    .min(2, "Слишком коротко")
    .max(30, "Имя не может быть длиннее 50 символов"),

  position: yup
    .string()
    .required("Введите должность")
    .min(2, "Слишком коротко")
    .max(30, "Должность не может быть длиннее 50 символов"),

  phone: yup
    .string()
    .required("Введите номер телефона")
    .matches(
      /^(\+?\d{1,3}[- ]?)?\(?\d{3,4}\)?[- ]?\d{3}[- ]?\d{2,}$/,
      "Введите корректный номер телефона",
    ),
});
