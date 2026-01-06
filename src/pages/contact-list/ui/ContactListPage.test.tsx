import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContactListPage } from "./ContactListPage";
import { WithProviders } from "@app/providers";
import { useContactListStore, getContactList } from "@entities/contact";

jest.mock("uuid", () => ({
  v4: () => "test-id",
}));

const renderPage = () =>
  render(
    <WithProviders>
      <ContactListPage />
    </WithProviders>,
  );

const resetStore = () => {
  useContactListStore.setState({ data: getContactList(), filter: "" });
  useContactListStore.persist?.clearStorage?.();
};

describe("ContactListPage", () => {
  beforeEach(() => {
    resetStore();
  });

  test("добавляет пользователя в store после отправки формы", async () => {
    const user = userEvent.setup();
    renderPage();

    await user.type(screen.getByPlaceholderText("Введите имя"), "Иван");
    await user.type(screen.getByPlaceholderText("Введите должность"), "Dev");
    await user.type(screen.getByPlaceholderText("Введите телефон"), "89001234567");
    await user.click(screen.getByRole("button", { name: "Добавить" }));

    const data = useContactListStore.getState().data;
    expect(data["И"]).toHaveLength(1);
    expect(data["И"][0]).toMatchObject({
      name: "Иван",
      position: "Dev",
      phone: "89001234567",
    });
  });

  test("не добавляет пользователя, если имя уже существует", async () => {
    const user = userEvent.setup();
    useContactListStore.getState().create({
      id: "1",
      name: "Иван",
      position: "Dev",
      phone: "89001234567",
    });

    renderPage();

    await user.type(screen.getByPlaceholderText("Введите имя"), "Иван");
    await user.type(screen.getByPlaceholderText("Введите должность"), "QA");
    await user.type(screen.getByPlaceholderText("Введите телефон"), "89001234567");
    await user.click(screen.getByRole("button", { name: "Добавить" }));

    const data = useContactListStore.getState().data;
    expect(data["И"]).toHaveLength(1);
    expect(data["И"][0]).toMatchObject({
      name: "Иван",
      position: "Dev",
      phone: "89001234567",
    });
  });

  test("редактирует контакт через страницу и обновляет store", async () => {
    const user = userEvent.setup();
    useContactListStore.getState().create({
      id: "1",
      name: "Иван",
      position: "Dev",
      phone: "89001234567",
    });

    renderPage();

    const contactItem = screen.getByText("Иван").closest("li");
    expect(contactItem).not.toBeNull();

    const editButton = within(contactItem as HTMLElement).getByTestId(
      "contact-edit-button",
    );
    await user.click(editButton);

    const dialog = screen.getByRole("dialog");
    const nameInput = within(dialog).getByPlaceholderText("Введите имя");
    const positionInput = within(dialog).getByPlaceholderText(
      "Введите должность",
    );
    const phoneInput = within(dialog).getByPlaceholderText("Введите телефон");

    await user.clear(nameInput);
    await user.type(nameInput, "Павел");
    await user.clear(positionInput);
    await user.type(positionInput, "QA");
    await user.clear(phoneInput);
    await user.type(phoneInput, "89001234568");
    await user.click(screen.getByRole("button", { name: "Изменить" }));

    const data = useContactListStore.getState().data;
    expect(data["И"]).toHaveLength(0);
    expect(data["П"]).toHaveLength(1);
    expect(data["П"][0]).toMatchObject({
      id: "1",
      name: "Павел",
      position: "QA",
      phone: "89001234568",
    });
  });

  test("удаляет контакт через страницу и обновляет store", async () => {
    const user = userEvent.setup();
    useContactListStore.getState().create({
      id: "1",
      name: "Иван",
      position: "Dev",
      phone: "89001234567",
    });

    renderPage();

    const contactItem = screen.getByText("Иван").closest("li");
    expect(contactItem).not.toBeNull();

    const removeButton = within(contactItem as HTMLElement).getByTestId(
      "contact-remove-button",
    );
    await user.click(removeButton);

    const data = useContactListStore.getState().data;
    expect(data["И"]).toHaveLength(0);
  });
});
