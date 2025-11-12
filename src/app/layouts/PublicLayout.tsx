import { SContent, SLayout } from "./publicLayout.styles";
import { Header } from "@widgets/header";
import type { FC, PropsWithChildren } from "react";

export const PublicLayout: FC<PropsWithChildren> = ({ children }) => {
  return (
    <SLayout>
      <Header />

      <SContent>{children}</SContent>
    </SLayout>
  );
};
