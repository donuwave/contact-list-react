import styled from "styled-components";
import { Collapse } from "antd";

export const SContactList = styled.div`
  display: grid;
  gap: 18px;
  border-top: 2px dashed ${({ theme }) => theme.colors.border.main};
`;

export const SCollapse = styled(Collapse)`
  padding: 12px;

  .ant-collapse-content {
    border: 0;
  }

  &.ant-collapse .ant-collapse-content > .ant-collapse-content-box {
    padding: 0;
  }

  &.ant-collapse
    > .ant-collapse-item
    > .ant-collapse-header
    .ant-collapse-expand-icon {
    padding-inline-end: 0;
  }
`;
