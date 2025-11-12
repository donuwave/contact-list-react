import { createContext, useContext } from "react";
import type { IContactEdit } from "../model/contactEdit.types";

export const ContactEditContext = createContext<IContactEdit | null>(null);

export const useContactEdit = () => {
  const context = useContext(ContactEditContext);
  if (!context) {
    throw new Error("useEntityForm must be used within EntityFormProvider");
  }
  return context;
};
