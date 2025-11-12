import styled from "styled-components";

export const SLayout = styled.main`
  display: grid;
  grid-template-rows: 60px 1fr;
  background: ${({ theme }) => theme.colors.background.primary};
  min-height: 100dvh;
`;

export const SContent = styled.div`
  padding: 15px 20px;
  max-width: 1140px;
  margin: 0 auto;
  width: 100%;
`;
