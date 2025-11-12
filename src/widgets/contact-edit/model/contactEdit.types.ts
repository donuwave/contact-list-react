import type { IContact } from "@entities/contact";

export interface IContactEdit {
  open: boolean;
  setOpen: (open: boolean) => void;
  data: IContact | null;
  setData: (data: IContact | null) => void;
}
