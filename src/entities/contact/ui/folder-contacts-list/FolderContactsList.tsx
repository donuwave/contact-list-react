import type { FC } from "react";

import { SFolderContactsList } from "./folderContactsList.styles";
import type { IFolderContactsList } from "../../model/folderContactsList.types";
import { ContactItem } from "@entities/contact";
import { AnimatePresence } from "framer-motion";

export const FolderContactsList: FC<IFolderContactsList> = ({
  people,
  onEdit,
  onRemove,
}) => {
  return (
    <SFolderContactsList>
      <AnimatePresence>
        {people.map((person) => (
          <ContactItem
            key={person.name}
            onEdit={onEdit}
            onRemove={onRemove}
            person={person}
          />
        ))}
      </AnimatePresence>
    </SFolderContactsList>
  );
};
