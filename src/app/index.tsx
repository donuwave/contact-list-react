import { WithProviders } from "@app/providers";
import { ContactListPage } from "@pages/contact-list";
import { PublicLayout } from "@app/layouts";

export const App = () => {
  return (
    <WithProviders>
      <PublicLayout>
        <ContactListPage />
      </PublicLayout>
    </WithProviders>
  );
};
