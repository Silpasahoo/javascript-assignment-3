import styled from "styled-components";

const FooterWrapper = styled.footer`
  background-color: var(--primary-color);
  color: white;
  padding: 15px;
  text-align: center;
  margin-top: auto;
`;

function Footer() {
  return <FooterWrapper>My App Footer</FooterWrapper>;
}

export default Footer;