import styled from "styled-components";

const HeaderWrapper = styled.div`
  background-color: var(--primary-color);
  color: white;
  padding: 15px;
  text-align: center;
`;

function Header() {
  return <HeaderWrapper>Hi Welcome to my cssmodule</HeaderWrapper>;
}

export default Header;