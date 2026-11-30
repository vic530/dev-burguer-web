import styled from 'styled-components';

export const Container = styled.div`
  background-color: ${(props) => props.theme.darkPurple};
  width: 100%;
  height: 50px;
  padding: 10px;
  display: flex;
  align-items: center;
  justify-content: center;

  p {
    color: ${(props) => props.theme.white};
    font-size: 14px;
    font-weight: lighter;
  }
`;
