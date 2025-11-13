import styled from "styled-components";
import { Button, Drawer } from "antd";

export const SButton = styled(Button)`
  & .ant-btn-icon {
    display: grid;
    align-items: center;
    width: 14px;
    height: 14px;
  }

  & > svg {
    color: ${({ theme }) => theme.colors.text.main} !important;
  }
`;

export const SDrawer = styled(Drawer).attrs({
  width: "800px",
  footer: null,
})`
  position: relative;

  .ant-drawer-header {
    border-bottom: 1px solid ${({ theme }) => theme.colors.border.main};
  }

  .ant-drawer-close {
    position: absolute;
    top: 18px;
    right: 0;
    inset-inline-end: 49px;
  }
  .ant-modal-title {
    border-radius: 12px 12px 0 0;
    padding: 18px;
    background: ${({ theme }) => theme.colors.background.primary};
  }

  .ant-modal-content {
    padding: 0;
    border-radius: 12px;
  }
`;

export const SWrapperSearchForm = styled.div`
  display: grid;
  gap: 28px;
`;

export const STitleModal = styled.span`
  color: ${({ theme }) => theme.colors.text.main};
  font-size: 18px;
`;
