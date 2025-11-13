import type { IPeopleByLetter } from "@entities/contact";

export const getFilteredItems = (data: IPeopleByLetter, filter: string) => {
  return Object.values(data)
    .flat()
    .filter((el) => {
      return (
        el.name.toLowerCase().includes(filter.toLowerCase()) ||
        el.phone.toLowerCase().includes(filter.toLowerCase()) ||
        el.position.toLowerCase().includes(filter.toLowerCase())
      );
    });
};
