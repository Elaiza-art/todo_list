import styled from "styled-components";

export const Wrapper = styled.div`
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
  background: #f0f0f0;
  padding: 20px;
`;

export const Container = styled.div`
  width: 390px;
  background-color: #28301c;
  border-radius: 20px;
  padding: 80px 24px 88px 24px;
  min-height: 600px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
  display: flex;
  flex-direction: column;
`;
export const PageHeading = styled.div`
  width: 500px;
  margin-bottom: 16px;
  text-align: center;
`;

export const PageTitle = styled.h2`
  color: #5e8128;
  font-weight: 600;
  font-size: 30px;
  margin: 0 0 4px;
`;

export const PageSubtitle = styled.p`
  color: #5a6b4a;
  font-weight: 300;
  font-size: 16px;
  margin: 0;
  line-height: 1.4;
`;
