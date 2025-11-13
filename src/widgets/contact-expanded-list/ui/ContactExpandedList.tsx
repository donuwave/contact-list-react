import {
  FolderContactsList,
  FolderListLabel,
  type IContact,
  type IRemoveParams,
  useContactListStore,
} from "@entities/contact";

import { SCollapse, SContactList } from "./contactExpandedList.styles";
import { useContactEdit } from "@widgets/contact-edit";

export const ContactExpandedList = () => {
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
  const defaultActiveKey = Object.keys(data);

  return (
    <SContactList>
      <SCollapse defaultActiveKey={defaultActiveKey} items={items} />
    </SContactList>
  );
};
