import styled from "styled-components";

export const SFolderListLabel = styled.div`
  display: grid;
  grid-template-columns: 20px 1fr;
  align-items: center;
  gap: 8px;
`;

export const SLetter = styled.span`
  font-weight: 800;
  font-size: 18px;
  color: ${({ theme }) => theme.colors.text.secondary};
`;
