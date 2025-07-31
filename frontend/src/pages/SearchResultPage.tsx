import styled from "styled-components";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageContainer from "../components/Layout/PageContainer";
import SearchBar from "../components/SearchBar";
import SearchTabs from "../components/SearchTabs";
import SearchResultCard from "../components/SearchResultCard";

const SeparatorLine = styled.div`
  width: 100%;
  height: 1px;
  background-color: #8B6852;
  opacity: 0.4;
  margin: 0 0 8px 0;
`;

// 샘플 데이터
const sampleShows = [
  {
    id: 1,
    title: "[뮤지컬] 위대한 개츠비",
    dateRange: "2025.7.11(월) - 2025.10.7(수)",
    place: "블랙스퀘어 신한카드홀",
    poster: "https://i.imgur.com/8Q2Q5Qp.png",
  },
  {
    id: 2,
    title: "[뮤지컬] 위키드",
    dateRange: "2025.7.11(월) - 2025.10.7(수)",
    place: "블랙스퀘어 신한카드홀",
    poster: "https://i.imgur.com/1Q9Z1ZB.png",
  },
];

const SearchResultPage = () => {
  const [activeTab, setActiveTab] = useState<"공연" | "공연 종료">("공연");
  const [searchQuery, setSearchQuery] = useState("위");
  const navigate = useNavigate();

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
        onSearch={setSearchQuery}
      />
      <SearchTabs activeTab={activeTab} onTabChange={setActiveTab} />
      <SeparatorLine />
      <SearchResultCard shows={sampleShows} />
    </PageContainer>
  );
};

export default SearchResultPage;
