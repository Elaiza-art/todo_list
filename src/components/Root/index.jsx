import {
  Wrapper,
  Container,
  PageHeading,
  PageTitle,
  PageSubtitle,
} from "./styles";

export const Root = ({ children }) => {
  return (
    <Wrapper>
      <PageHeading>
        <PageTitle>Todo Tracker</PageTitle>
        <PageSubtitle>
          Туду-лист с трекером сложности и фильтрацией.
        </PageSubtitle>
      </PageHeading>
      <Container>{children}</Container>
    </Wrapper>
  );
};
