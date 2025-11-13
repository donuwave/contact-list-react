import styled from "styled-components";
import { Button } from "antd";
import { motion } from "framer-motion";

export const SContactItem = styled(motion.li).attrs({
  layout: true,
  initial: { opacity: 0, y: -4 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 4 },
  transition: { duration: 0.2 },
})`
  display: grid;
  align-items: center;
  justify-content: center;
  align-content: center;
  color: ${({ theme }) => theme.colors.text.main};
  grid-template-columns: 1fr 1fr max-content 150px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border.main};
  padding: 12px 15px;
  border-radius: 12px;
`;

export const SName = styled.span`
  font-weight: 700;
`;

export const SPosition = styled.span`
  color: ${({ theme }) => theme.colors.text.secondary};
`;

export const SPhone = styled.a`
  border: 1px solid ${({ theme }) => theme.colors.border.main};
  border-radius: 12px;
  display: grid;
  align-items: center;
  justify-content: center;
  padding: 3px 5px;
  width: 100%;
  color: ${({ theme }) => theme.colors.text.main};
`;

export const SActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: end;
  gap: 12px;
`;

export const SEdit = styled(Button)`
  & .ant-btn-icon {
    width: 16px;
    height: 16px;
    color: ${({ theme }) => theme.colors.text.main};
  }
`;

export const SRemove = styled(Button)`
  & .ant-btn-icon {
    width: 14px;
    height: 14px;
    color: ${({ theme }) => theme.colors.text.danger};
  }
`;
