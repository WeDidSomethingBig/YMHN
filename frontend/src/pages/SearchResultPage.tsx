import styled from "styled-components";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageContainer from "../components/Layout/PageContainer";
import SearchBar from "../components/SearchBar";

const Tabs = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  margin: 24px 0 16px 0;
`;

const Tab = styled.button<{ active?: boolean }>`
  background: none;
  border: none;
  font-size: 24px;
  font-weight: ${(props) => (props.active ? "700" : "400")};
  color: ${(props) => (props.active ? "#8B6B4A" : "#BCA89B")};
  border-bottom: ${(props) => (props.active ? "3px solid #8B6B4A" : "none")};
  padding: 0 8px 4px 8px;
  cursor: pointer;
`;

const CardList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  width: 100%;
`;

const Card = styled.div`
  display: flex;
  background: #fcf6e8;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  padding: 16px;
  gap: 16px;
  align-items: center;
  width: 100%;
`;

const Poster = styled.img`
  height: 100px;
  border-radius: 8px;
  object-fit: cover;
  background: #e9ecef;
`;

const Info = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
`;

const Title = styled.div`
  font-size: 20px;
  font-weight: bold;
  color: #8b6b4a;
`;

const DateRange = styled.div`
  font-size: 18px;
  color: #bca89b;
`;

const Place = styled.div`
  font-size: 16px;
  color: #bca89b;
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
      <Tabs>
        <Tab active={activeTab === "공연"} onClick={() => setActiveTab("공연")}>
          공연
        </Tab>
        <span style={{ color: "#BCA89B", fontSize: "24px" }}>|</span>
        <Tab
          active={activeTab === "공연 종료"}
          onClick={() => setActiveTab("공연 종료")}
        >
          공연 종료
        </Tab>
      </Tabs>
      <CardList>
        {sampleShows.map((show) => (
          <Card key={show.id}>
            <Poster src={show.poster} alt={show.title} />
            <Info>
              <Title>{show.title}</Title>
              <DateRange>{show.dateRange}</DateRange>
              <Place>{show.place}</Place>
            </Info>
          </Card>
        ))}
      </CardList>
    </PageContainer>
  );
};

export default SearchResultPage;
