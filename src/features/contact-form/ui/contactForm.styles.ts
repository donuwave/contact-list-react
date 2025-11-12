import styled from "styled-components";
import { Form, Input } from "antd";

export const SContactCreate = styled.div``;

export const SFormItem = styled(Form.Item)`
  .ant-form-item-explain {
    color: ${({ theme }) => theme.colors.text.main};
  }
`;

export const SForm = styled(Form)`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
`;

export const SInput = styled(Input)`
  &::placeholder {
    color: ${({ theme }) => theme.colors.text.secondary};
  }
`;
