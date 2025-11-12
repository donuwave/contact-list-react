import { ContactEditContext } from "../lib/contactEdit.context";
import { type FC, type PropsWithChildren, useState } from "react";
import type { IContact } from "@entities/contact";

export const ContactEditProvider: FC<PropsWithChildren> = ({ children }) => {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<IContact | null>(null);

  return (
    <ContactEditContext.Provider value={{ open, setOpen, setData, data }}>
      {children}
    </ContactEditContext.Provider>
  );
};
