import type { DefaultTheme } from "styled-components";
import type { ThemeConfig } from "antd";

export const getAntDesignConfig = (theme: DefaultTheme): ThemeConfig => ({
  token: {
    fontFamily: "Roboto",
    fontSize: 14,
  },
  components: {
    Badge: {
      colorError: theme.colors.background.additional,
      colorBorderBg: theme.colors.border.secondary,
    },
    Collapse: {
      colorBorder: "transparent",
      fontSizeIcon: 0,
    },
    Button: {
      defaultBg: theme.colors.surface,
      defaultHoverBg: theme.colors.background.additional,
      defaultActiveBg: theme.colors.background.additional,
      defaultBorderColor: theme.colors.border.main,
      colorText: theme.colors.text.main,
    },
    Input: {
      colorText: theme.colors.text.main,
      colorBgContainer: theme.colors.background.primary,
      colorBorder: theme.colors.border.main,
      colorTextPlaceholder: theme.colors.text.secondary,
    },
    Modal: {
      colorBgElevated: theme.colors.background.secondary,
    },
    Message: {
      colorBgElevated: theme.colors.background.secondary,
      colorText: theme.colors.text.main,
    },
    Drawer: {
      colorBgElevated: theme.colors.background.secondary,
    },
  },
});
