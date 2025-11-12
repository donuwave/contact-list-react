import type { FC } from "react";

import { SFolderContactsList } from "./folderContactsList.styles";
import type { IFolderContactsList } from "../../model/folderContactsList.types";
import { ContactItem } from "@entities/contact";

export const FolderContactsList: FC<IFolderContactsList> = ({
  people,
  onEdit,
  onRemove,
}) => {
  return (
    <SFolderContactsList>
      {people.map((person) => (
        <ContactItem
          key={person.name}
          onEdit={onEdit}
          onRemove={onRemove}
          person={person}
        />
      ))}
    </SFolderContactsList>
  );
};
