import { Button, notification } from "antd";
import { useContactListStore } from "@entities/contact";

import { SContactCreate, SForm, SFormItem, SInput } from "./contactForm.styles";
import { useForm } from "../lib/useForm";
import type { FormikConfig } from "formik/dist/types";
import type { IContactForm } from "../model/useForm.types";
import type { FC } from "react";
import type { IContactFormEntity } from "../model/contactForm.types";

export const ContactForm: FC<IContactFormEntity> = ({
  onSubmit,
  submitText,
  ...initialValues
}) => {
  const { data } = useContactListStore();
  const [api, contextHolder] = notification.useNotification();

  const handleFormSubmit: FormikConfig<IContactForm>["onSubmit"] = (
    values,
    formikHelpers,
  ) => {
    const firstLetter = values.name[0].toUpperCase();
    const isExist = data[firstLetter].findIndex(
      (el) => el.name.toLowerCase() === values.name.toLowerCase(),
    );

    if (isExist !== -1) {
      api.warning({
        message: `${values.name} уже существует в списке`,
        placement: "bottomLeft",
      });

      return;
    }

    onSubmit(values);
    formikHelpers.resetForm();
  };

  const { form, handleSubmit } = useForm({
    onSubmit: handleFormSubmit,
    initialValues,
  });

  return (
    <SContactCreate>
      {contextHolder}
      <SForm onFinish={() => handleSubmit()}>
        <SFormItem
          validateStatus={form.name.validateStatus}
          help={form.name.help}
        >
          <SInput
            value={form.name.value}
            onChange={(e) => form.name.onChange(e)}
            size="large"
            placeholder={"Имя"}
          />
        </SFormItem>
        <SFormItem
          validateStatus={form.position.validateStatus}
          help={form.position.help}
        >
          <SInput
            value={form.position.value}
            onChange={(e) => form.position.onChange(e)}
            size="large"
            placeholder="Должность"
          />
        </SFormItem>
        <SFormItem
          validateStatus={form.phone.validateStatus}
          help={form.phone.help}
        >
          <SInput
            value={form.phone.value}
            onChange={(e) => form.phone.onChange(e)}
            size="large"
            placeholder="Телефон"
          />
        </SFormItem>

        <Button htmlType="submit" size="large">
          {submitText}
        </Button>
      </SForm>
    </SContactCreate>
  );
};
