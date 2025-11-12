import { useFormik } from "formik";

import { initialValues } from "./initialValues";
import type {
  IContactForm,
  IUseFormChange,
  IUseFormParams,
  IUseFormResponse,
} from "../model/useForm.types";
import { validationSchema } from "./validationSchema";

export const useForm = ({
  onSubmit,
  initialValues: initial = initialValues,
}: IUseFormParams): IUseFormResponse => {
  const formik = useFormik<IContactForm>({
    initialValues: {
      name: initial?.name ?? initialValues.name,
      position: initial?.position ?? initialValues.position,
      phone: initial?.phone ?? initialValues.phone,
    },
    onSubmit,
    validationSchema,
  });

  const handleChange = ({ key, value }: IUseFormChange) => {
    formik.setValues({ ...formik.values, [key]: value });
  };

  const validateStatusName =
    formik.touched.name && formik.errors.name ? "error" : "";
  const helpName =
    formik.touched.name && formik.errors.name ? formik.errors.name : "Имя";

  const validateStatusPosition =
    formik.touched.position && formik.errors.position ? "error" : "";
  const helpNamePosition =
    formik.touched.position && formik.errors.position
      ? formik.errors.position
      : "Должность";

  const validateStatusPhone =
    formik.touched.phone && formik.errors.phone ? "error" : "";
  const helpPhone =
    formik.touched.phone && formik.errors.phone
      ? formik.errors.phone
      : "Телефон";

  return {
    ...formik,
    form: {
      name: {
        value: formik.values.name,
        onChange: (e) => handleChange({ key: "name", value: e.target.value }),
        help: helpName,
        validateStatus: validateStatusName,
      },
      phone: {
        value: formik.values.phone,
        onChange: (e) => handleChange({ key: "phone", value: e.target.value }),
        validateStatus: validateStatusPhone,
        help: helpPhone,
      },
      position: {
        value: formik.values.position,
        onChange: (e) =>
          handleChange({ key: "position", value: e.target.value }),
        help: helpNamePosition,
        validateStatus: validateStatusPosition,
      },
    },
  };
};
