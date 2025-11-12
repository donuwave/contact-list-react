import type { IContact, IRemoveParams } from "@entities/contact";

export interface IContactItem {
  person: IContact;
  onEdit: (data: IContact) => void;
  onRemove: (data: IRemoveParams) => void;
}
