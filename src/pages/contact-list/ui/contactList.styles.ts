import styled from "styled-components";
import { Button } from "antd";

export const SContactListPage = styled.div`
  display: grid;
  grid-template-columns: 250px 1fr;
  grid-template-rows: max-content 1fr;
  gap: 12px;
`;

export const SMain = styled.div`
  background: ${({ theme }) => theme.colors.background.secondary};
  border-radius: 12px;
`;

export const SWrapperCreateForm = styled.div`
  padding: 28px;
`;

export const SFilter = styled.div`
  background: ${({ theme }) => theme.colors.background.secondary};
  border-radius: 12px;
  padding: 28px;
  height: max-content;
  display: grid;
  gap: 12px;
`;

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
