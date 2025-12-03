import styled from "@emotion/styled";

const FullSpinnerContainer = styled.div`
    display: grid;
    place-items: center;
    height: 100vh;
`;

export function FullPageSpinner() {
  return (
    <FullSpinnerContainer>
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-dark"></div>
      </div>
    </FullSpinnerContainer>
  );
}
