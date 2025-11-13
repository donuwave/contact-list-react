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
      /^(\+7|7|8)?[\s-]?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}$/,
      "Введите корректный номер",
    ),
});
