import { v4 as uuidv4 } from "uuid";

import { ContactExpandedList } from "@widgets/contact-expanded-list";
import { ContactEditProvider, ContactEdit } from "@widgets/contact-edit";
import { ContactSearch } from "@widgets/contact-search";
import type { IContactForm } from "@features/contact-form";
import { ContactForm } from "@features/contact-form";
import { useContactListStore } from "@entities/contact";

import {
  SButton,
  SContactListPage,
  SFilter,
  SMain,
  SWrapperCreateForm,
} from "./contactList.styles";
import { useState } from "react";

export const ContactListPage = () => {
  const { create, removeAll } = useContactListStore();
  const [openSearch, setOpenSearch] = useState<boolean>(false);

  const handleSubmit = (values: IContactForm) => {
    create({
      id: uuidv4(),
      name: values.name,
      position: values.position,
      phone: values.phone,
    });
  };

  const handleAllDelete = () => {
    removeAll();
  };

  const handleToggle = () => {
    setOpenSearch((prev) => !prev);
  };

  return (
    <SContactListPage>
      <ContactEditProvider>
        <SFilter>
          <ContactSearch open={openSearch} onToggle={handleToggle} />
          <SButton onClick={handleAllDelete}>Удалить всё</SButton>
        </SFilter>

        <SMain>
          <SWrapperCreateForm>
            <ContactForm submitText={"Добавить"} onSubmit={handleSubmit} />
          </SWrapperCreateForm>

          <ContactExpandedList />
        </SMain>

        <ContactEdit />
      </ContactEditProvider>
    </SContactListPage>
  );
};
