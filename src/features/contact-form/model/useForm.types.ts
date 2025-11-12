import type { IContact } from "@entities/contact";
import type { FormikConfig, FormikProps } from "formik/dist/types";
import type { ChangeEvent } from "react";
import type { FormItemProps } from "antd";

export type IContactForm = Omit<IContact, "id">;

export interface IUseFormParams {
  onSubmit: FormikConfig<IContactForm>["onSubmit"];
  initialValues: Partial<IContactForm>;
}

interface IField {
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  help: string;
  validateStatus: FormItemProps["validateStatus"];
}

export interface IUseFormResponse extends FormikProps<IContactForm> {
  form: {
    name: IField;
    position: IField;
    phone: IField;
  };
}

export interface IUseFormChange {
  value: string;
  key: keyof IContactForm;
}
