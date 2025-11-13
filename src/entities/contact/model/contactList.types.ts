export interface IContact {
  id: string;
  name: string;
  position: string;
  phone: string;
}
export const ALPHABET = [..."АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ"] as const;
export type RussianLetter = (typeof ALPHABET)[number];

export type IPeopleByLetter = Record<RussianLetter, IContact[]>;

export interface IRemoveParams {
  id: string;
  name: string;
}

export interface IContactListStore {
  data: IPeopleByLetter;
  filter: string;
  create: (data: IContact) => void;
  edit: (data: IContact) => void;
  remove: (id: IRemoveParams) => void;
  removeAll: () => void;
  setFilter: (search: string) => void;
}
