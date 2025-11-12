import styled from "styled-components";

export const SHeader = styled.header`
  color: ${({ theme }) => theme.colors.text.main};
  font-size: 22px;
  display: flex;
  align-items: center;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border.main};
  padding: 0 20px;
  font-weight: 800;
`;

export const SHeaderContent = styled.div`
  max-width: 1140px;
  margin: 0 auto;
  width: 100%;
`;
