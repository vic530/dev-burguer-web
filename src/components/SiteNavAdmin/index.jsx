import { SignOutIcon } from '@phosphor-icons/react';
import { useLocation } from 'react-router-dom';

import Logo from '../../assets/Logo.svg';
import { useUser } from '../../hooks/UserContext';
import { navLinks } from './navLinks';
import { Container, NavLinkContainer, NavLink, Footer } from './styles';

export function SiteNavAdmin() {
  const { logout } = useUser();
  const { pathname } = useLocation();

  return (
    <Container>
      <img src={Logo} alt="Logo DevBurguer" />
      <NavLinkContainer>
        {navLinks.map((link) => (
          <NavLink
            key={link.id}
            to={link.path}
            $isActive={pathname === link.path}
          >
            {link.icon}
            <span>{link.label}</span>
          </NavLink>
        ))}
      </NavLinkContainer>
      <Footer>
        <NavLink onClick={logout} to={'/login'}>
          <SignOutIcon />
          <span>Sair</span>
        </NavLink>
      </Footer>
    </Container>
  );
}
