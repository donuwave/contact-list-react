import {
  SWrapperSearchForm,
  SButton,
  STitleModal,
  SDrawer,
} from "./contactSearch.styles";
import type { ChangeEvent, FC } from "react";
import { Button, Input } from "antd";
import { Search } from "@shared/assets";

import type { IContactSearch } from "../model/contacntSearch.types";
import { useContactListStore } from "@entities/contact";
import { ContactList } from "@features/contact-list";

export const ContactSearch: FC<IContactSearch> = ({ onToggle, open }) => {
  const { setFilter, filter } = useContactListStore();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) =>
    setFilter(e.target.value);

  const handleClose = () => {
    setFilter("");
    onToggle();
  };

  return (
    <>
      <SButton onClick={onToggle} icon={<Search />}>
        Поиск
      </SButton>

      <SDrawer
        title={<STitleModal>Поиск по контактам</STitleModal>}
        open={open}
        onClose={handleClose}
        closeIcon={<Button>Закрыть</Button>}
      >
        <SWrapperSearchForm>
          <Input
            size="large"
            value={filter}
            onChange={handleChange}
            placeholder={"Имя, должность или телефон"}
          />

          <ContactList />
        </SWrapperSearchForm>
      </SDrawer>
    </>
  );
};
