import styled from "styled-components";

export const Track = styled.div`
  height: 4px;
  background-color: #323d25;
  border-radius: 2px;
  margin-top: 27px;
  overflow: hidden;
`;

export const Fill = styled.div`
  height: 100%;
  width: ${(props) => props.$percent}%;
  background-color: #9a7e3b;
  border-radius: 2px;
  transition: width 0.3s ease;
`;
