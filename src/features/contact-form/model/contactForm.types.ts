import type { IContactForm } from "@features/contact-form";

export interface IContactFormEntity extends Partial<IContactForm> {
  onSubmit: (values: IContactForm) => void;
  submitText: string;
}
