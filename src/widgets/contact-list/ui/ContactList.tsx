import {
  FolderContactsList,
  FolderListLabel,
  type IContact,
  type IRemoveParams,
  useContactListStore,
} from "@entities/contact";

import { SCollapse, SContactList } from "./contactList.styles";
import { useContactEdit } from "@widgets/contact-edit";

export const ContactList = () => {
  const { data, remove } = useContactListStore();
  const { setOpen, setData } = useContactEdit();

  const handleClickEdit = (data: IContact) => {
    setOpen(true);
    setData(data);
  };

  const handleClickRemove = (data: IRemoveParams) => {
    remove(data);
  };

  const items = Object.entries(data).map(([letter, people]) => ({
    key: letter,
    label: <FolderListLabel letter={letter} peopleCount={people.length} />,
    children: (
      <FolderContactsList
        onEdit={handleClickEdit}
        onRemove={handleClickRemove}
        people={people}
      />
    ),
  }));

  return (
    <SContactList>
      <SCollapse defaultActiveKey={"А"} items={items} />
    </SContactList>
  );
};
