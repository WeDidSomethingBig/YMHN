import PageContainer from '../components/Layout/PageContainer';
import SearchBar from '../components/SearchBar';
import PickCarousel from '../components/PickCarousel';
import Top5List from '../components/Top5List';
import CategoryTabs from '../components/CategoryTabs';
import PerformanceGrid from '../components/PerformanceGrid';
import MoreButton from '../components/MoreButton';
import { useState } from 'react';

const PerformancePage = () => {
  const [mainTab, setMainTab] = useState<'뮤지컬' | '연극'>('뮤지컬');
  const [subTab, setSubTab] = useState('all');
  return (
    <PageContainer>
      <SearchBar />
      <PickCarousel />
      <Top5List />
      <CategoryTabs mainTab={mainTab} setMainTab={setMainTab} subTab={subTab} setSubTab={setSubTab} />
      <PerformanceGrid />
      <MoreButton />
    </PageContainer>
  );
};

export default PerformancePage; 