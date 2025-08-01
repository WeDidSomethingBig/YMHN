import styled from "styled-components";
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import PageContainer from "../components/Layout/PageContainer";
import SearchBar from "../components/SearchBar";
import SearchTabs from "../components/SearchTabs";
import SearchResultCard from "../components/SearchResultCard";
import { searchPerformances, testServerConnection, type SearchQuery } from "../services/api";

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
  const [searchResults, setSearchResults] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  // URL state에서 검색어 가져오기
  useEffect(() => {
    const state = location.state as { query?: string };
    if (state?.query) {
      setSearchQuery(state.query);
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
      // 서버 연결 테스트
      const isConnected = await testServerConnection();
      if (!isConnected) {
        throw new Error('서버에 연결할 수 없습니다. 서버 상태를 확인해주세요.');
      }

      const query: SearchQuery = {
        type: 'name',
        page: 0,
        size: 10,
        genre: 'all',
        state: activeTab === "공연" ? 'active' : 'inactive',
        query: searchQuery.trim()
      };

      console.log('🔍 Performing search with query:', query);
      const response = await searchPerformances(query);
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
      onNotificationClick={() => navigate("/notifications")}
      onInfoManagementClick={() => navigate("/info-edit")}
      onFavoriteWorksClick={() => navigate("/favorite-works")}
    >
      <SearchBar
        placeholder="검색어를 입력해보라냥"
        onSearch={handleSearch}
      />
      <SearchTabs activeTab={activeTab} onTabChange={handleTabChange} />
      <SeparatorLine />
      <SearchResultCard 
        searchResults={searchResults}
        isLoading={isLoading}
        error={error || undefined}
      />
    </PageContainer>
  );
};

export default SearchResultPage;
