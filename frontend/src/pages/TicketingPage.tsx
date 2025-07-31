import styled from "styled-components";
import { useState } from "react";
import PageContainer from "../components/Layout/PageContainer";
import SearchBar from "../components/SearchBar";
import Calendar from "../components/Calendar";
import TicketingEventList from "../components/TicketingEventList";
import { useNavigate } from "react-router-dom";

const TicketingPage = () => {
  const [selectedDate, setSelectedDate] = useState(new Date()); // 현재 날짜
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    // 검색 로직 추가 예정
  };

  const handleNotificationClick = () => {
    console.log("알림 클릭");
    navigate("/notifications");
  };

  const handleInfoManagementClick = () => {
    console.log("정보 관리 클릭 - 페이지 이동 시작");
    try {
      navigate("/info-edit");
      console.log("정보 관리 클릭 - 페이지 이동 완료");
    } catch (error) {
      console.error("페이지 이동 중 오류:", error);
    }
  };

  const handleFavoriteWorksClick = () => {
    console.log("관심 작품 클릭");
    navigate("/favorite-works");
  };

  // 샘플 캘린더 이벤트 데이터
  const sampleCalendarEvents = [{ date: "2025-07-21", count: 2 }];

  return (
    <PageContainer
      userName="OOO님"
      hasNotification={false}
      onNotificationClick={handleNotificationClick}
      onInfoManagementClick={handleInfoManagementClick}
      onFavoriteWorksClick={handleFavoriteWorksClick}
    >
      <SearchBar onSearch={handleSearch} />
      <Calendar
        selectedDate={selectedDate}
        onDateSelect={handleDateSelect}
        events={sampleCalendarEvents}
      />
      <TicketingEventList selectedDate={selectedDate} />
    </PageContainer>
  );
};

export default TicketingPage;
