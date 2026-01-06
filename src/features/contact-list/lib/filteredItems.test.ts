import { getFilteredItems } from "./filteredItems";
import { ALPHABET, type IContact, type IPeopleByLetter } from "@entities/contact";

const makeEmptyPeopleByLetter = (): IPeopleByLetter =>
  Object.fromEntries(ALPHABET.map((ch) => [ch, []])) as IPeopleByLetter;

const person = (data: Partial<IContact> & Pick<IContact, "id">): IContact => ({
  id: data.id,
  name: data.name ?? "",
  position: data.position ?? "",
  phone: data.phone ?? "",
});

describe("getFilteredItems", () => {
  test("возвращает все элементы при пустом фильтре", () => {
    const data = makeEmptyPeopleByLetter();
    data["А"] = [person({ id: "1", name: "Иван", phone: "123" })];
    data["Б"] = [person({ id: "2", name: "Мария", position: "QA" })];

    expect(getFilteredItems(data, "")).toEqual([data["А"][0], data["Б"][0]]);
  });

  test("находит по имени, телефону или должности без учета регистра", () => {
    const data = makeEmptyPeopleByLetter();
    data["А"] = [
      person({ id: "1", name: "Иван Петров", phone: "123" }),
      person({ id: "2", name: "Sergey", phone: "+7-000" }),
    ];
    data["В"] = [person({ id: "3", name: "Анна", position: "Designer" })];

    expect(getFilteredItems(data, "иван")).toEqual([data["А"][0]]);
    expect(getFilteredItems(data, "000")).toEqual([data["А"][1]]);
    expect(getFilteredItems(data, "sign")).toEqual([data["В"][0]]);
  });

  test("возвращает пустой массив, когда совпадений нет", () => {
    const data = makeEmptyPeopleByLetter();
    data["А"] = [person({ id: "1", name: "Иван" })];

    expect(getFilteredItems(data, "zzz")).toEqual([]);
  });
});
