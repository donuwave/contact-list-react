import type { IContact, IRemoveParams } from "@entities/contact";

export interface IFolderContactsList {
  people: IContact[];
  onEdit: (data: IContact) => void;
  onRemove: (data: IRemoveParams) => void;
}
