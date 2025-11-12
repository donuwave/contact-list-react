import styled from "styled-components";
import { Modal } from "antd";

export const SModal = styled(Modal)`
  .ant-modal-close {
    top: 15px;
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

export const STitleModal = styled.span`
  color: ${({ theme }) => theme.colors.text.main};
  font-size: 18px;
`;

export const SWrapperEditForm = styled.div`
  padding: 18px;
`;
