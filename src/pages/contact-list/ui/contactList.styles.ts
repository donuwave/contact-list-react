import styled from "styled-components";

export const SContactListPage = styled.div`
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 12px;
`;

export const SMain = styled.div`
  background: ${({ theme }) => theme.colors.background.secondary};
  border-radius: 12px;
`;

export const SWrapperCreateForm = styled.div`
  padding: 28px;
`;
