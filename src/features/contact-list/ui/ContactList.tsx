import {
  FolderContactsList,
  type IContact,
  type IRemoveParams,
  useContactListStore,
} from "@entities/contact";
import { useContactEdit } from "@widgets/contact-edit";

import { getFilteredItems } from "../lib/filteredItems";

export const ContactList = () => {
  const { data, remove, filter } = useContactListStore();
  const { setOpen, setData } = useContactEdit();

  const filteredItems = getFilteredItems(data, filter);

  const handleClickEdit = (data: IContact) => {
    setOpen(true);
    setData(data);
  };

  const handleClickRemove = (data: IRemoveParams) => {
    remove(data);
  };

  return (
    <FolderContactsList
      onEdit={handleClickEdit}
      onRemove={handleClickRemove}
      people={filteredItems}
    />
  );
};
