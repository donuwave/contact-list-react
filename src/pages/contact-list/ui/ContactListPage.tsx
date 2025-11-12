import {
  SContactListPage,
  SMain,
  SWrapperCreateForm,
} from "./contactList.styles";
import { ContactForm } from "@features/contact-form";
import { ContactList } from "@widgets/contact-list";
import { ContactEditProvider, ContactEdit } from "@widgets/contact-edit";
import { useContactListStore } from "@entities/contact";
import { v4 as uuidv4 } from "uuid";
import type { IContactForm } from "@features/contact-form";

export const ContactListPage = () => {
  const { create } = useContactListStore();

  const handleSubmit = (values: IContactForm) => {
    create({
      id: uuidv4(),
      name: values.name,
      position: values.position,
      phone: values.phone,
    });
  };

  return (
    <SContactListPage>
      <ContactEditProvider>
        <div>Фильтр по буквам</div>

        <SMain>
          <SWrapperCreateForm>
            <ContactForm submitText={"Добавить"} onSubmit={handleSubmit} />
          </SWrapperCreateForm>

          <ContactList />
        </SMain>

        <ContactEdit />
      </ContactEditProvider>
    </SContactListPage>
  );
};
