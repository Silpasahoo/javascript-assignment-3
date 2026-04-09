import styled from 'styled-components';

const StyledLink = styled.a`
  text-decoration: none;
  color: #333;
  padding: 10px 15px;
  font-size: 16px;
  
  /* Turns red on hover */
  &:hover {
    color: red;
  }

  /* Hides on mobile screens (width < 600px) */
  @media (max-width: 599px) {
    display: none;
  }
`;

const NavLink = () => {
  return (
    <StyledLink href="#">
      click me to check the hover effect
    </StyledLink>
  );
};

export default NavLink;
