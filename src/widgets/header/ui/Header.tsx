import { SHeader, SHeaderContent } from "./header.styles";
import {Button} from '@donu/ui-kit-react';

export const Header = () => {
  return (
    <SHeader>
      <SHeaderContent>Контакты</SHeaderContent>
        <Button color='red'/>
    </SHeader>
  );
};
