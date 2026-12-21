import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  padding: 25.5px 0;
  background-color: #323d25;
  border-radius: 16px;
  align-items: center;
  gap: 12px;
  margin-top: 12px;
  &::before {
    content: "";
    display: block;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background-color: #e3ecdb;
    margin-left: 16px;
  }
`;

export const Input = styled.input`
  flex: 1;
  outline: none;
  background: none;
  border: none;
  color: #d2cf9a;
  font-size: 14px;
  &::placeholder {
    color: #8a9a7a;
  }
`;
