import styled from "styled-components";
import { useState } from "react";
import PageContainer from "../components/Layout/PageContainer";
import SearchBar from "../components/SearchBar";
import Calendar from "../components/Calendar";
import EventList from "../components/EventList";
import { useNavigate } from "react-router-dom";

const TicketingPage = () => {
  const [selectedDate, setSelectedDate] = useState(new Date(2025, 6, 21)); // 7월 21일
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    // 선택된 날짜에 해당하는 이벤트를 필터링하는 로직 추가 예정
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    // 검색 로직 추가 예정
  };

  const handleEventClick = (event: any) => {
    navigate(`/ticketing/${event.id}`);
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

  // 샘플 이벤트 데이터
  const sampleEvents = [
    {
      id: 1,
      time: "11:00",
      title: "멤피스",
      subtitle: "4차 - [뮤지컬] 멤피스",
      posterUrl: undefined, // 실제 이미지 URL로 교체 예정
      type: "musical" as const,
    },
    {
      id: 2,
      time: "14:00",
      title: "위키드",
      subtitle: "2차 - [연극] 우리 노래방...",
      posterUrl: undefined,
      type: "play" as const,
    },
  ];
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
      <EventList
        date="2025-07-21"
        events={sampleEvents}
        onEventClick={handleEventClick}
      />
    </PageContainer>
  );
};

export default TicketingPage;
