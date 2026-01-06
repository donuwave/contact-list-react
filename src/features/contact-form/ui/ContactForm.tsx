import { Button, Input, message } from "antd";
import { useContactListStore } from "@entities/contact";

import { SContactCreate, SForm, SFormItem } from "./contactForm.styles";
import { useForm } from "../lib/useForm";
import type { FormikConfig } from "formik/dist/types";
import type { IContactForm } from "../model/useForm.types";
import type { ChangeEvent, FC } from "react";
import type { IContactFormEntity } from "../model/contactForm.types";

export const ContactForm: FC<IContactFormEntity> = ({
  onSubmit,
  submitText,
  ...initialValues
}) => {
  const { data } = useContactListStore();
  const [api, contextHolder] = message.useMessage();

  const handleFormSubmit: FormikConfig<IContactForm>["onSubmit"] = (
    values,
    formikHelpers,
  ) => {
    const firstLetter = values.name[0].toUpperCase();
    const isExistContacts = data[firstLetter].findIndex(
      (el) => el.name.toLowerCase() === values.name.toLowerCase(),
    );

    const isExist =
      initialValues.name?.toLowerCase() !== values.name.toLowerCase() &&
      isExistContacts !== -1;

    if (isExist) {
      api.warning(`${values.name} уже существует в списке`);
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
          <Input
            value={form.name.value}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              form.name.onChange(e)
            }
            size="large"
            placeholder="Введите имя"
          />
        </SFormItem>
        <SFormItem
          validateStatus={form.position.validateStatus}
          help={form.position.help}
        >
          <Input
            value={form.position.value}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              form.position.onChange(e)
            }
            size="large"
            placeholder="Введите должность"
          />
        </SFormItem>
        <SFormItem
          validateStatus={form.phone.validateStatus}
          help={form.phone.help}
        >
          <Input
            value={form.phone.value}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              form.phone.onChange(e)
            }
            size="large"
            placeholder="Введите телефон"
          />
        </SFormItem>

        <Button htmlType="submit" size="large">
          {submitText}
        </Button>
      </SForm>
    </SContactCreate>
  );
};
