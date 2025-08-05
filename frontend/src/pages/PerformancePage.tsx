import PageContainer from "../components/Layout/PageContainer";
import SearchBar from "../components/SearchBar";
import PickCarousel from "../components/PickCarousel";
import Top5List from "../components/Top5List";
import CategoryTabs from "../components/CategoryTabs";
import PerformanceGrid from "../components/PerformanceGrid";
import MoreButton from "../components/MoreButton";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const PerformancePage = () => {
  const [mainTab, setMainTab] = useState<"뮤지컬" | "연극">("뮤지컬");
  const [subTab, setSubTab] = useState("all");
  const navigate = useNavigate();

  const handleSearch = (query: string) => {
    // 공연 페이지에서 검색할 때는 source를 "performance"로 설정
    navigate("/search", { 
      state: { 
        query: query, 
        source: "performance" 
      } 
    });
  };

  return (
    <PageContainer
      userName="OOO님"
      hasNotification={false}
      onNotificationClick={() => navigate("/notifications")}
      onInfoManagementClick={() => navigate("/info-edit")}
      onFavoriteWorksClick={() => navigate("/favorite-works")}
    >
      <SearchBar onSearch={handleSearch} source="performance" />
      <PickCarousel />
      <Top5List />
      <CategoryTabs
        mainTab={mainTab}
        setMainTab={setMainTab}
        subTab={subTab}
        setSubTab={setSubTab}
      />
      <PerformanceGrid />
      <MoreButton />
    </PageContainer>
  );
};

export default PerformancePage;
