import styled from "styled-components";
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import PageContainer from "../components/Layout/PageContainer";
import SearchBar from "../components/SearchBar";
import SearchTabs from "../components/SearchTabs";
import SearchResultCard from "../components/SearchResultCard";
import { TicketingService, type TicketingPerformanceRO } from "../services/TicketingService";
import { useAuth } from "../contexts/AuthContext";

const SeparatorLine = styled.div`
  width: 100%;
  height: 1px;
  background-color: #8B6852;
  opacity: 0.4;
  margin: 0 0 8px 0;
`;

const SearchResultPage = () => {
  const [activeTab, setActiveTab] = useState<"공연" | "공연 종료">("공연");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<TicketingPerformanceRO[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchSource, setSearchSource] = useState<"ticketing" | "performance">("performance");
  const navigate = useNavigate();
  const location = useLocation();
  const { userId } = useAuth();

  // URL state에서 검색어와 검색 소스 가져오기
  useEffect(() => {
    const state = location.state as { query?: string; source?: "ticketing" | "performance" };
    
    if (state?.query) {
      setSearchQuery(state.query);
    }
    if (state?.source) {
      setSearchSource(state.source);
    }
  }, [location.state]);

  // 검색어가 변경될 때 API 호출
  useEffect(() => {
    if (searchQuery.trim()) {
      performSearch();
    }
  }, [searchQuery, activeTab]);

  const performSearch = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const state = activeTab === "공연" ? 'active' : 'inactive';
      
      const response = await TicketingService.getTicketingByName(searchQuery.trim(), state);
      setSearchResults(response);
    } catch (err) {
      console.error('Search failed:', err);
      setError(err instanceof Error ? err.message : '검색 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleTabChange = (tab: "공연" | "공연 종료") => {
    setActiveTab(tab);
  };

  return (
    <PageContainer
      userName="OOO님"
      hasNotification={false}
      isLoggedIn={!!userId}
      onNotificationClick={() => navigate("/notifications")}
      onInfoManagementClick={() => navigate("/info-edit")}
      onFavoriteWorksClick={() => navigate("/favorite-works")}
    >
      <SearchBar
        placeholder="검색어를 입력해보라냥"
        onSearch={handleSearch}
        source={searchSource}
      />
      <SearchTabs activeTab={activeTab} onTabChange={handleTabChange} />
      <SeparatorLine />
      <SearchResultCard 
        searchResults={searchResults}
        isLoading={isLoading}
        error={error || undefined}
        searchSource={searchSource}
      />
    </PageContainer>
  );
};

export default SearchResultPage;
