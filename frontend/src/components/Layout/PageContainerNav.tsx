import styled from "styled-components";
import React from "react";
import Header from "./HeaderNavigation";
import BottomNavigation from "./BottomNavigation";
import {
  PAGE_WIDTH,
  PAGE_MIN_WIDTH,
  PAGE_MAX_WIDTH,
} from "../../styles/constants";

const PageBg = styled.div`
  min-height: 100vh;
  background: #fff;
  position: relative;
  width: 100%;
  overflow-x: hidden;
  padding-bottom: env(safe-area-inset-bottom);
  padding-top: env(safe-area-inset-top);
`;

const MainSection = styled.div`
  width: 100%;
  margin: 0;
  padding-bottom: 30px;
  box-sizing: border-box;
  overflow-x: hidden;
`;

interface PageContainerProps {
  children: React.ReactNode;
  mainSectionStyle?: React.CSSProperties;
  showBackButton?: boolean;
  showUserButton?: boolean;
  onBack?: () => void;
  onUserClick?: () => void;
}

const PageContainer = ({
  children,
  mainSectionStyle,
  showBackButton = true,
  showUserButton = true,
  onBack,
  onUserClick,
}: PageContainerProps) => (
  <PageBg>
    <Header
      showBackButton={showBackButton}
      showUserButton={showUserButton}
      onBack={onBack}
      onUserClick={onUserClick}
    />
    <MainSection style={mainSectionStyle}>{children}</MainSection>
    <BottomNavigation />
  </PageBg>
);

export default PageContainer;
