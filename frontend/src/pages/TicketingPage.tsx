import styled from "styled-components";
import { useState, useEffect } from "react";
import SearchBar from "../components/SearchBar";
import { useNavigate } from "react-router-dom";
import PageContainer from "../components/Layout/PageContainer";
import { TicketingService } from "../services/TicketingService";
import type { TicketingPerformanceRO } from "../services/TicketingService";
import { useAuth } from "../contexts/AuthContext";
import { PreferenceService } from "../services/PreferenceService";
import Modal from "../components/Modal";

// Month Navigation
const MonthNav = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 16px 20px;
  background: #ffffff;
`;

const MonthTitle = styled.div`
  font-size: 24px;
  font-weight: 500;
  color: #8b6852;
`;

const IconButton = styled.img`
  width: 16px;
  height: 16px;
  cursor: pointer;
`;

const WeekDays = styled.div`
  display: flex;
  justify-content: space-between;

  width: 100%;
`;

const WeekDay = styled.div<{ color?: string }>`
  width: 100%;
  text-align: center;
  font-size: 16px;
  font-weight: bold;
  color: ${(props) => props.color || "#8b6852"};
`;

const DayCellText = styled.div`
  width: 100%;
  height: 49px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

// Month View
const MonthContainer = styled.div`
  background: #ffffff;
`;

const MonthGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
`;

const MonthDayCell = styled.div<{
  selected?: boolean;
  hasEvents?: boolean;
  isOtherMonth?: boolean;
  isLastRow?: boolean;
  isLastInRow?: boolean;
  isToday?: boolean;
}>`
  width: 100%;
  height: 49px;

  font-size: 20px;
  font-weight: 500;
  color: ${(props) => (props.isOtherMonth ? "#ccc" : "#8b6852")};
  position: relative;
  background: ${(props) => {
    if (props.isToday) {
      return `url("/Ellipse 463.svg") no-repeat center 5px`;
    }
    if (props.selected) {
      return `url("/selectedDay.svg") no-repeat center 0px`;
    }
    return "transparent";
  }};
  background-size: ${(props) => {
    if (props.isToday) {
      return "40px";
    }
    if (props.selected) {
      return "49px";
    }
    return "auto";
  }};
`;

// Schedule Section
const ScheduleSection = styled.div`
  background: #fffcf5;
  flex: 1;
  margin-bottom: 40px;
`;

const ScheduleHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  height: 40px;
  border-top: 1px solid #8b6852;
  border-bottom: 1px solid #8b6852;
`;

const ScheduleTitle = styled.div`
  font-size: 20px;
  font-weight: 600;
  color: #8b6852;
`;

const ScheduleList = styled.div`
  display: flex;
  flex-direction: column;
`;

const ScheduleItem = styled.div`
  display: flex;
  align-items: center;
  background: #fef7cf;
  height: 78px;
  cursor: pointer;
  border-bottom: 1px solid #8b6852;
  padding: 0 16px;
  gap: 12px;
`;

const PosterImage = styled.img`
  width: 44px;
  height: 59px;
  border-radius: 4px;
  object-fit: cover;
  flex-shrink: 0;
`;

const TimeColumn = styled.div`
  display: flex;
  align-items: center;
  font-weight: 700;
  font-size: 25px;
  color: #8b6852;
  min-width: 60px;
`;

const EventDetails = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
`;

const EventTitle = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #8b6852;
  line-height: 1.3;
`;

const HeartIcon = styled.img`
  width: 20px;
  height: 20px;
  cursor: pointer;
  flex-shrink: 0;
`;

// 빈 배열로 초기화 (API에서 데이터를 가져올 예정)
const initialSchedules: TicketingPerformanceRO[] = [];

// 동적으로 월 데이터를 생성하는 함수
const generateMonthData = (year: number, month: number) => {
  const firstDay = new Date(year, month - 1, 1);
  const lastDay = new Date(year, month, 0);
  const startDate = new Date(firstDay);
  startDate.setDate(startDate.getDate() - firstDay.getDay());

  const monthData = [];

  for (let i = 0; i < 42; i++) {
    const currentDate = new Date(startDate);
    currentDate.setDate(startDate.getDate() + i);

    const isOtherMonth = currentDate.getMonth() !== month - 1;
    const date = currentDate.getDate();

    // 샘플 이벤트 데이터 (실제로는 API에서 가져와야 함)
    const events = [];
    if (!isOtherMonth) {
      if (date % 3 === 0) events.push({ color: "#FFCA08" });
      if (date % 5 === 0) events.push({ color: "#FF6B6B" });
      if (date % 7 === 0) events.push({ color: "#A259FF" });
    }

    monthData.push({
      date,
      isOtherMonth,
      events,
    });
  }

  return monthData;
};

const TicketingPage = () => {
  const navigate = useNavigate();
  const { userId } = useAuth();
  const [modalConfig, setModalConfig] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    type: "success" | "error" | "warning";
  }>({
    isOpen: false,
    title: "",
    message: "",
    type: "success",
  });

  // 모달 닫기 핸들러
  const handleCloseModal = () => {
    setModalConfig((prev) => ({ ...prev, isOpen: false }));
  };

  // 오늘 날짜 계산
  const today = new Date();
  const todayDate = today.getDate();
  const todayMonth = today.getMonth() + 1; // getMonth()는 0부터 시작
  const todayYear = today.getFullYear();

  const [selectedDate, setSelectedDate] = useState(
    new Date(todayYear, todayMonth - 1, todayDate)
  );
  const [currentMonth, setCurrentMonth] = useState(todayMonth);
  const [currentYear, setCurrentYear] = useState(todayYear);
  const [schedules, setSchedules] =
    useState<TicketingPerformanceRO[]>(initialSchedules);
  const [loading, setLoading] = useState(false);
  const [monthData, setMonthData] = useState(() =>
    generateMonthData(todayYear, todayMonth)
  );

  const weekDays = [
    { day: "일", color: "#FF2E3F" },
    { day: "월", color: "#8b6852" },
    { day: "화", color: "#8b6852" },
    { day: "수", color: "#8b6852" },
    { day: "목", color: "#8b6852" },
    { day: "금", color: "#8b6852" },
    { day: "토", color: "#FFCA08" },
  ];

  const handleDayClick = (date: number) => {
    const newSelectedDate = new Date(currentYear, currentMonth - 1, date);
    setSelectedDate(newSelectedDate);
    fetchScheduleData(currentYear, currentMonth, date);
  };

  const handlePreviousMonth = () => {
    let newMonth = currentMonth - 1;
    let newYear = currentYear;

    if (newMonth === 0) {
      newMonth = 12;
      newYear = currentYear - 1;
    }

    setCurrentMonth(newMonth);
    setCurrentYear(newYear);
    setMonthData(generateMonthData(newYear, newMonth));
  };

  const handleNextMonth = () => {
    let newMonth = currentMonth + 1;
    let newYear = currentYear;

    if (newMonth === 13) {
      newMonth = 1;
      newYear = currentYear + 1;
    }

    setCurrentMonth(newMonth);
    setCurrentYear(newYear);
    setMonthData(generateMonthData(newYear, newMonth));
  };

  const handleScheduleItemClick = (schedule: TicketingPerformanceRO) => {
    navigate("/ticketing/" + schedule.roundId);
  };

  const handleSearch = (query: string) => {
    // 티켓팅 페이지에서 검색할 때는 source를 "ticketing"으로 설정
    navigate("/search", {
      state: {
        query: query,
        source: "ticketing",
      },
    });
  };

  const handleHeartClick = async (
    schedule: TicketingPerformanceRO,
    e: React.MouseEvent
  ) => {
    e.stopPropagation(); // 부모 요소의 클릭 이벤트 방지

    try {
      const token = localStorage.getItem("accessToken");
      if (!token) {
        setModalConfig({
          isOpen: true,
          title: "로그인이 필요합니다",
          message: "위시리스트 기능을 사용하려면 로그인이 필요합니다.",
          type: "error",
        });
        return;
      }
      const response = await PreferenceService.togglePreference(
        schedule.performanceId,
        schedule.isPreferred
      );
      console.log(schedule.isPreferred);
      console.log(response.code);
      if (!schedule.isPreferred && Number(response.code) === 1000) {
        setModalConfig({
          isOpen: true,
          title: "좋아요 등록 완료",
          message: "좋아요가 등록되었습니다.",
          type: "success",
        });
        setSchedules((prevSchedules) =>
          prevSchedules.map((s) =>
            s.roundId === schedule.roundId
              ? { ...s, isPreferred: !s.isPreferred }
              : s
          )
        );
      } else if (schedule.isPreferred && Number(response.code) === 1000) {
        setModalConfig({
          isOpen: true,
          title: "좋아요 취소",
          message: "좋아요가 취소되었습니다.",
          type: "success",
        });
        setSchedules((prevSchedules) =>
          prevSchedules.map((s) =>
            s.roundId === schedule.roundId
              ? { ...s, isPreferred: !s.isPreferred }
              : s
          )
        );
      }
      // TODO 선호 공연 이벤트
      // const response = await fetch("/performance/preference", {
      //   method: "POST",
      //   headers: {
      //     "Content-Type": "application/json",
      //   },
      //   body: JSON.stringify({
      //     performanceId: schedule.performanceId,
      //   }),
      // });
      // if (response.ok) {
      //   // 성공적으로 좋아요 상태가 변경되면 스케줄 목록 업데이트
      //   setSchedules((prevSchedules) =>
      //     prevSchedules.map((s) =>
      //       s.roundId === schedule.roundId
      //         ? { ...s, isPreferred: !s.isPreferred }
      //         : s
      //     )
      //   );
      // }
    } catch (error) {
      console.error("Error toggling like:", error);
    }
  };

  // API에서 스케줄 데이터를 가져오는 함수
  const fetchScheduleData = async (
    year: number,
    month: number,
    day: number
  ) => {
    setLoading(true);
    try {
      const data = await TicketingService.getTicketingByDate(year, month, day);
      setSchedules(data);
    } catch (error) {
      console.error("Error fetching schedule data:", error);
      // 에러 발생 시 빈 배열로 설정
      setSchedules([]);
    } finally {
      setLoading(false);
    }
  };

  // 페이지 첫 로딩 시 오늘 날짜의 스케줄 데이터를 가져옴
  useEffect(() => {
    fetchScheduleData(
      selectedDate.getFullYear(),
      selectedDate.getMonth() + 1,
      selectedDate.getDate()
    );
  }, [selectedDate]);

  // 월이 변경될 때마다 달력 데이터 업데이트
  useEffect(() => {
    setMonthData(generateMonthData(currentYear, currentMonth));
  }, [currentYear, currentMonth]);

  return (
    <PageContainer
      userName="OOO님"
      hasNotification={false}
      isLoggedIn={!!userId}
      onNotificationClick={() => navigate("/notifications")}
      onInfoManagementClick={() => navigate("/info-edit")}
      onFavoriteWorksClick={() => navigate("/favorite-works")}
    >
      <Modal
        isOpen={modalConfig.isOpen}
        onClose={handleCloseModal}
        title={modalConfig.title}
        message={modalConfig.message}
        type={modalConfig.type}
      />
      <SearchBar
        placeholder="티켓팅 검색어를 입력해보라냥"
        onSearch={handleSearch}
        source="ticketing"
      />

      {/* Month Navigation */}
      <MonthNav>
        <IconButton
          src="/Vector 3.svg"
          alt="Previous"
          onClick={handlePreviousMonth}
        />
        <MonthTitle>
          {currentYear}년 {currentMonth}월
        </MonthTitle>
        <IconButton src="/Vector 2.svg" alt="Next" onClick={handleNextMonth} />
      </MonthNav>

      {/* Calendar View */}

      <MonthContainer>
        <WeekDays>
          {weekDays.map((day, index) => (
            <WeekDay key={index} color={day.color}>
              {day.day}
            </WeekDay>
          ))}
        </WeekDays>
        <MonthGrid>
          {monthData.map((dayData, index) => (
            <MonthDayCell
              key={index}
              selected={
                !dayData.isOtherMonth &&
                currentMonth === selectedDate.getMonth() + 1 &&
                currentYear === selectedDate.getFullYear() &&
                dayData.date === selectedDate.getDate()
              }
              isOtherMonth={dayData.isOtherMonth}
              isToday={
                !dayData.isOtherMonth &&
                dayData.date === todayDate &&
                currentMonth === todayMonth &&
                currentYear === todayYear
              }
              onClick={() =>
                !dayData.isOtherMonth && handleDayClick(dayData.date)
              }
            >
              <DayCellText>{dayData.date}</DayCellText>
            </MonthDayCell>
          ))}
        </MonthGrid>
      </MonthContainer>

      {/* Schedule Section */}
      <ScheduleSection>
        <ScheduleHeader>
          <ScheduleTitle>
            {selectedDate.getMonth() + 1}/{selectedDate.getDate()}(
            {weekDays[selectedDate.getDay()].day})
          </ScheduleTitle>
        </ScheduleHeader>

        <ScheduleList>
          {loading ? (
            <div
              style={{ padding: "20px", textAlign: "center", color: "#8b6852" }}
            >
              로딩 중...
            </div>
          ) : schedules.length === 0 ? (
            <div
              style={{ padding: "20px", textAlign: "center", color: "#8b6852" }}
            >
              해당 날짜에 티켓팅 일정이 없습니다.
            </div>
          ) : (
            schedules.map((schedule) => {
              // ticketingDatetime에서 시간 추출 (HH:mm 형식)
              const ticketingTime = new Date(schedule.ticketingDatetime);
              const timeString = ticketingTime.toLocaleTimeString("ko-KR", {
                hour: "2-digit",
                minute: "2-digit",
                hour12: false,
              });

              return (
                <ScheduleItem
                  key={schedule.roundId}
                  onClick={() => handleScheduleItemClick(schedule)}
                >
                  <PosterImage src={schedule.poster} alt={schedule.name} />
                  <TimeColumn>{timeString}</TimeColumn>
                  <EventDetails>
                    <EventTitle>{schedule.name}</EventTitle>
                  </EventDetails>
                  <HeartIcon
                    src={
                      schedule.isPreferred
                        ? "/heart-menu.svg"
                        : "/heart-menu2.svg"
                    }
                    alt="Like"
                    onClick={(e) => handleHeartClick(schedule, e)}
                  />
                </ScheduleItem>
              );
            })
          )}
        </ScheduleList>
      </ScheduleSection>
    </PageContainer>
  );
};

export default TicketingPage;
