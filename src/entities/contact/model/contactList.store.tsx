import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { IContactListStore } from "@entities/contact";
import { getContactList } from "../lib/getContactList";

export const useContactListStore = create<IContactListStore>()(
  persist(
    (set) => ({
      data: getContactList(),
      filter: "",
      create: (payload) =>
        set((store) => {
          const letter = payload.name[0].toUpperCase();

          return {
            data: {
              ...store.data,
              [letter]: [...store.data[letter], payload],
            },
          };
        }),
      edit: (payload) =>
        set((store) => {
          const oldLetter = Object.keys(store.data).find((letter) =>
            store.data[letter].some((el) => el.id === payload.id),
          );

          if (!oldLetter) return store;

          const updatedOldList = store.data[oldLetter].filter(
            (el) => el.id !== payload.id,
          );

          const newLetter = payload.name[0].toUpperCase();

          const newData = { ...store.data };

          newData[oldLetter] = updatedOldList;

          if (oldLetter === newLetter) {
            newData[newLetter] = [...updatedOldList, payload];
          } else {
            const newList = newData[newLetter] || [];
            newData[newLetter] = [...newList, payload];
          }

          return { data: newData };
        }),
      remove: ({ id, name }) =>
        set((store) => {
          const letter: string = name[0].toUpperCase();
          const updatedFolder = store.data[letter].filter(
            (person) => person.id !== id,
          );

          return {
            data: {
              ...store.data,
              [letter]: updatedFolder,
            },
          };
        }),
      removeAll: () =>
        set(() => {
          return {
            data: getContactList(),
          };
        }),
      setFilter: (search) =>
        set(() => {
          return {
            filter: search,
          };
        }),
    }),
    {
      name: "contact-list-store",
    },
  ),
);
