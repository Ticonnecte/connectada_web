import styled from "styled-components";

interface SidebarContainerProps {
  $collapsed: boolean;
}

interface MainContentProps {
  $collapsed: boolean;
}

export const MainLayoutContainer = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: ${({ theme }) => theme.loginBg || '#f5f5f5'};
`;

export const ContentContainer = styled.div`
  display: flex;
  flex: 1;
  width: 100%;
  margin-top: ${({ theme }) => theme.appBarHeight || '64px'};
`;

export const MainContent = styled.main<MainContentProps>`
  flex: 1;
  padding: 24px;
  overflow-y: auto;
  background-color: ${({ theme }) => theme.whiteBG};
  margin-left: ${({ $collapsed }) => ($collapsed ? '80px' : '280px')};
  transition: margin-left 0.3s ease;

  @media (max-width: 768px) {
    margin-left: 0;
    padding: 16px;
  }
`;

export const FixedTopbar = styled.header`
  width: 100%;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1100;
  height: ${({ theme }) => theme.appBarHeight || '64px'};
  background-color: ${({ theme }) => theme.appBarBg};
  color: ${({ theme }) => theme.appBarFont};
  box-shadow: ${({ theme }) => theme.floatingShadow || '0 2px 4px rgba(0,0,0,0.1)'};
  display: flex;
  align-items: center;
  padding: 0 24px;
`;

export const SidebarContainer = styled.aside<SidebarContainerProps>`
  width: ${({ $collapsed }) => ($collapsed ? '80px' : '280px')};
  height: calc(100vh - ${({ theme }) => theme.appBarHeight || '64px'});
  position: fixed;
  background-color: ${({ theme }) => theme.appMenuDrawerBg};
  color: ${({ theme }) => theme.appMenuDrawerFont};
  transition: width 0.3s ease;
  overflow: hidden;
  z-index: 1000;
`;

export const SidebarToggleButton = styled.button`
  position: absolute;
  right: 10px;
  top: 10px;
  background: ${({ theme }) => theme.primaryColor};
  color: ${({ theme }) => theme.veryWhiteFont};
  border: none;
  border-radius: 4px;
  padding: 4px 8px;
  cursor: pointer;
  z-index: 1001;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: ${({ theme }) => theme.primaryColorHover};
  }
`;