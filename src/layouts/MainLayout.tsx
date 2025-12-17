import { useState } from 'react';
import Sidebar from "../components/sidebar/sidebar";
import Topbar from "../components/topbar/topbar";
import { Outlet } from "react-router-dom";
import {
  MainLayoutContainer,
  ContentContainer,
  MainContent,
  FixedTopbar,
  SidebarContainer,
  SidebarToggleButton
} from './mainLayout.styled';

function MainLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <MainLayoutContainer>
      <FixedTopbar>
        <Topbar 
          onMenuClick={toggleSidebar} 
          sidebarCollapsed={sidebarCollapsed}
        />
      </FixedTopbar>
      
      <ContentContainer>
        <SidebarContainer $collapsed={sidebarCollapsed}>
          <Sidebar collapsed={sidebarCollapsed} />
          <SidebarToggleButton onClick={toggleSidebar}>
            {sidebarCollapsed ? '»' : '«'}
          </SidebarToggleButton>
        </SidebarContainer>
        
        <MainContent $collapsed={sidebarCollapsed}>
          <Outlet />
        </MainContent>
      </ContentContainer>
    </MainLayoutContainer>
  );
}

export default MainLayout;