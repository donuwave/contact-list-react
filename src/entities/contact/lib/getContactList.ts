import { ALPHABET, type IPeopleByLetter } from "@entities/contact";

export const getContactList = (): IPeopleByLetter => {
  return Object.fromEntries(ALPHABET.map((ch) => [ch, []]));
};
