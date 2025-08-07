import styled from 'styled-components';
import { useState } from 'react';

const TabsContainer = styled.div`
  width: 100%;
  background: #FFF;
  padding: 0 0 16px 0;
`;

const MainTabs = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 24px;
  margin-top: 16px;
`;

const MainTab = styled.button<{ active?: boolean }>`
  background: none;
  border: none;
  font-size: 20px;
  font-weight: 700;
  color: ${props => props.active ? '#8B6852' : '#BCA89B'};
  padding: 0 8px 4px 8px;
  cursor: pointer;
  outline: none;
  
  &:focus {
    outline: none;
    box-shadow: none;
  }
  
  &:focus-visible {
    outline: none;
    box-shadow: none;
  }
`;

const SubTabs = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  margin-bottom: 1px;
  position: relative;
`;

const SubTab = styled.button<{ active?: boolean }>`
  background: none;
  border: none;
  font-size: 14px;
  font-weight: ${props => props.active ? 700 : 600};
  color: ${props => props.active ? '#8B6852' : 'rgba(139, 104, 82, 0.6)'};
  cursor: pointer;
  transition: color 0.2s;
  outline: none;
  
  &:focus {
    outline: none;
    box-shadow: none;
  }
  
  &:focus-visible {
    outline: none;
    box-shadow: none;
  }
`;

const Line = styled.div`
  width: 100%;
  height: 0.5px;
  margin: 0 auto 0.5rem auto;
  border-bottom: 0.5px solid #DDDDDD;
`;

const subTabList = [
  { label: '전체', key: 'all' },
  { label: '요즘 뜨는 🔥', key: 'rank' },
  { label: '최신순', key: 'latest' },
];

interface CategoryTabsProps {
  mainTab: '뮤지컬' | '연극';
  setMainTab: (tab: '뮤지컬' | '연극') => void;
  subTab: string;
  setSubTab: (tab: string) => void;
}

const CategoryTabs = ({ mainTab, setMainTab, subTab, setSubTab }: CategoryTabsProps) => {
  const getActiveTabIndex = () => {
    return subTabList.findIndex(tab => tab.key === subTab);
  };

  return (
    <TabsContainer>
      <MainTabs>
        <MainTab active={mainTab === '뮤지컬'} onClick={() => setMainTab('뮤지컬')}>뮤지컬</MainTab>
        <span style={{color:'#BCA89B', fontSize:'20px'}}>|</span>
        <MainTab active={mainTab === '연극'} onClick={() => setMainTab('연극')}>연극</MainTab>
      </MainTabs>
      <SubTabs>
        {subTabList.map(tab => (
          <SubTab
            key={tab.key}
            active={subTab === tab.key}
            onClick={() => setSubTab(tab.key)}
          >
            {tab.label}
          </SubTab>
        ))}
      </SubTabs>
      <Line />
    </TabsContainer>
  );
};

export default CategoryTabs; 