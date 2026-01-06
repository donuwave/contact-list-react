import type { FC } from "react";
import type { IContactItem } from "../../model/contactItem.types";
import {
  SActions,
  SContactItem,
  SEdit,
  SName,
  SPhone,
  SPosition,
  SRemove,
} from "./contactItem.styles";
import { Pen, Trash } from "@shared/assets";

export const ContactItem: FC<IContactItem> = ({ person, onEdit, onRemove }) => {
  const handleEdit = () => onEdit(person);
  const handleRemove = () => onRemove({ id: person.id, name: person.name });

  return (
    <SContactItem>
      <SName>{person.name}</SName>
      <SPosition>{person.position}</SPosition>
      <SPhone href={`tel:${person.phone}`}>{person.phone}</SPhone>
      <SActions>
        <SEdit
          onClick={handleEdit}
          icon={<Pen />}
          data-testid="contact-edit-button"
        />
        <SRemove
          onClick={handleRemove}
          icon={<Trash />}
          data-testid="contact-remove-button"
        />
      </SActions>
    </SContactItem>
  );
};
