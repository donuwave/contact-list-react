declare module "styled-components" {
  export interface DefaultTheme {
    colors: {
      background: {
        primary: string;
        secondary: string;
        additional: string;
      };
      text: {
        main: string;
        secondary: string;
        additional: string;
        danger: string;
      };
      border: {
        main: string;
        secondary: string;
      };
      surface: string;
    };
  }
}
