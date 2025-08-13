import styled from "styled-components";
import React, { useState, useEffect } from "react";
import { data, useNavigate } from "react-router-dom";
import PageContainer from "../components/Layout/PageContainer";
import { useSwipeable } from "react-swipeable";
import { useAuth } from "../contexts/AuthContext";

import myCalApiClient from "../services/MyCalendarApi";
import type { DaySchedule, Schedule } from "../services/MyCalendarApi";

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

const CalendarIcon = styled.img`
  width: 28px;
  height: 28px;
  cursor: pointer;
`;

const IconButton = styled.img`
  width: 16px;
  height: 16px;
  cursor: pointer;
`;

// Week View
const WeekContainer = styled.div`
  background: #ffffff;
  transition: transform 0.3s ease-in-out;
  user-select: none;
`;

const WeekDays = styled.div`
  display: flex;
  justify-content: space-between;

  width: 100%;
  border-bottom: 1px solid #8b6852;
`;

const WeekDay = styled.div<{ color?: string }>`
  width: 100%;
  text-align: center;
  font-size: 16px;
  font-weight: bold;
  color: ${(props) => props.color || "#8b6852"};
`;

const WeekRow = styled.div`
  display: flex;
  justify-content: space-between;
`;

const DayCellText = styled.div`
  width: 100%;
  height: 49px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const DayCell = styled.div<{
  selected?: boolean;
  hasEvents?: boolean;
  isOtherMonth?: boolean;
  isLastInRow?: boolean;
  isToday?: boolean;
  isAnimating?: boolean;
  animationDelay?: number;
}>`
  width: 100%;
  height: 60px;
  font-size: 20px;
  font-weight: 500;
  color: ${(props) => (props.isOtherMonth ? "#ccc" : "#8b6852")};
  position: relative;
  transition: transform 0.3s ease-in-out;
  transform: ${(props) =>
    props.isAnimating
      ? `translateX(${props.animationDelay ? props.animationDelay * 30 : 0}px)`
      : "translateX(0)"};
  background: ${(props) => {
    if (props.isToday && props.selected) {
      return `url("/Ellipse 463.svg") no-repeat center 5px, url("/selectedDay.svg") no-repeat center 5px`;
    }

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
      return "52px";
    }
    return "auto";
  }};
  border-right: ${(props) =>
    props.isLastInRow ? "none" : "1px solid #8b6852"};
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
  height: 60px;

  font-size: 20px;
  font-weight: 500;
  color: ${(props) => (props.isOtherMonth ? "#ccc" : "#8b6852")};
  position: relative;
  background: ${(props) => {
    if (props.isToday && props.selected) {
      return `url("/Ellipse 463.svg") no-repeat center 5px, url("/selectedDay.svg") no-repeat center 5px`;
    }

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
      return "52px";
    }
    return "auto";
  }};
  border-bottom: ${(props) => (props.isLastRow ? "none" : "1px solid #8b6852")};
  border-right: ${(props) =>
    props.isLastInRow ? "none" : "1px solid #8b6852"};
`;

const EventWrap = styled.div`
  display: flex;
  flex-flow: row wrap;
  flex-direction: row;
  justify-content: flex-start;
  width: 100%;
  margin-bottom: 1px;
`;

const MonthEventIndicator = styled.div<{ color: string }>`
  height: 10px;
  background: ${(props) => props.color};
  border-radius: 1px;
`;

// Schedule Section
const ScheduleSection = styled.div`
  background: #fffdf7;
  flex: 1;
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

const AddButton = styled.img`
  width: 22px;
  height: 22px;
  cursor: pointer;
`;

const ScheduleList = styled.div`
  display: flex;
  flex-direction: column;
`;

const ScheduleItem = styled.div`
  display: flex;
  align-items: flex-start;
  background: #fffaec;
  height: 78px;
  border-bottom: 1px solid #8b6852;
  cursor: pointer;
`;

const TimeColumn = styled.div`
  display: flex;
  align-items: center;
  width: 25%;
  height: 100%;
  text-align: center;
  font-weight: 700;
  justify-content: center;
  font-size: 25px;
  color: #8b6852;
  position: relative;

  }
`;

const EventDetails = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 100%;
  width: 60%;
  gap: 4px;
  padding: 0 10px 0 20px;
  border-left: 1px dashed #8b6852;
`;

const EventTitle = styled.div`
  font-size: 15px;
  font-weight: 600;
  color: #8b6852;
  line-height: 1.4;
`;

const EventSubtitle = styled.div`
  font-size: 12px;
  font-weight: 500;
  color: #8b6852;
  line-height: 1.3;
`;

const ActionButtonWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 15%;
  padding-right: 10px;
`;

const ActionButton = styled.img`
  width: 62px;
  height: 40px;
  cursor: pointer;
`;

// Sample data based on the image
const sampleSchedules = [
  {
    id: 1,
    time: "11:00",
    title: "[뮤지컬] 멤피스 - 4차",
    subtitle: "",
    action: "티켓팅",
    actionColor: "#FF6B6B",
  },
  {
    id: 2,
    time: "18:30",
    title: "큰일레슨 저녁 식사",
    subtitle: "장소: 프레퍼스 혜화",
    action: "",
    actionColor: "",
  },
  {
    id: 3,
    time: "19:30",
    title: "[뮤지컬] 위키드 내한 공...",
    subtitle: "코트니 몬스마, 세리든 아담스, ...",
    action: "양도",
    actionColor: "#8B8B8B",
  },
  {
    id: 4,
    time: "20:00",
    title: "[뮤지컬] 와일드 그레이",
    subtitle: "주민진, 김리헌, 박준형",
    action: "관람",
    actionColor: "#A259FF",
  },
];

// 월별 스케쥴 목록 데이터
let dayList: Array<DaySchedule> = [];

// 월별 스케쥴 목록 조회
const getMonthData = async (year: number, month: number) => {
  try {
    const data = await myCalApiClient.getMonthCalendar(
      `${year.toString()}${month.toString().padStart(2, "0")}`
    );
    return data.dayList;
  } catch (error) {
    console.error("Error fetching schedule events:", error);
  }
};

const getCalendarData = (
  i: number,
  year: number,
  month: number,
  startDate: Date
) => {
  const currentDate = new Date(startDate);
  currentDate.setDate(startDate.getDate() + i);

  const date = currentDate.getDate();
  const isOtherMonth = currentDate.getMonth() !== month - 1;

  // API에서 받은 dayList에 있는 날짜에만 이벤트 추가
  const events: Array<{ color: string }> = [];
  if (!isOtherMonth) {
    // dayList에서 해당 날짜의 스케줄 찾기
    const daySchedule = dayList.find((item) => {
      const itemDate = new Date(item.date);
      return (
        itemDate.getDate() === date &&
        itemDate.getMonth() === month - 1 &&
        itemDate.getFullYear() === year
      );
    });

    if (daySchedule) {
      // 스케줄 타입에 따라 다른 색상으로 이벤트 표시
      daySchedule.scheduleList.forEach((schedule) => {
        if (schedule.type === "양도") {
          return;
        }
        let color = "#FFCA08"; // 기본값 (개인)
        if (schedule.type === "티켓팅") {
          color = "#FF6B6B";
        } else if (schedule.type === "관람") {
          color = "#A259FF";
        }
        events.push({ color });
      });
    }
  }

  return {
    date,
    isOtherMonth,
    events,
  };
};

// 동적으로 월 데이터를 생성하는 함수
const generateMonthData = async (year: number, month: number) => {
  const firstDay = new Date(year, month - 1, 1);
  const startDate = new Date(firstDay);
  startDate.setDate(startDate.getDate() - firstDay.getDay());

  const monthData = [];

  dayList = (await getMonthData(year, month)) || [];

  for (let i = 0; i < 42; i++) {
    monthData.push(getCalendarData(i, year, month, startDate));
  }
  return monthData;
};

// API에서 받은 Schedule[]을 sampleSchedules 형태로 변환하는 함수
const convertSchedules = (scheduleList: Schedule[]) => {
  return (
    scheduleList.map((schedule) => ({
      id: schedule.scheduleId,
      time: schedule.time,
      title: schedule.content,
      subtitle: schedule.casts || "", // subtitle 속성 추가
      type: schedule.type,
      casts: schedule.casts || "",
      content: schedule.content,
      note: schedule.note || "",
      sessionId: schedule.sessionId,
      roundId: schedule.roundId,
      action: schedule.type,
      actionColor:
        schedule.type === "티켓팅"
          ? "#FF6B6B"
          : schedule.type === "관람"
          ? "#A259FF"
          : schedule.type === "양도"
          ? "#8B8B8B"
          : "", // 개인일 때는 빈 문자열
    })) || []
  );
};

// 동적으로 주 데이터를 생성하는 함수
const generateWeekData = async (
  year: number,
  month: number,
  selectedDay: number,
  dayScheduleList?: Array<DaySchedule>
) => {
  const selectedDate = new Date(year, month - 1, selectedDay);
  const dayOfWeek = selectedDate.getDay();
  const weekStart = new Date(selectedDate);
  weekStart.setDate(selectedDate.getDate() - dayOfWeek);

  const weekData = [];

  dayList = dayScheduleList || (await getMonthData(year, month)) || [];

  for (let i = 0; i < 7; i++) {
    weekData.push(getCalendarData(i, year, month, weekStart));
  }

  return weekData;
};

const MyCalendarPage = () => {
  const navigate = useNavigate();
  const { isLoggedIn, userId } = useAuth();

  // 로그인 상태 체크 및 리다이렉트
  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }
  }, [isLoggedIn, navigate]);

  // 로그인되지 않은 경우 렌더링하지 않음
  if (!isLoggedIn) {
    return null;
  }

  // 오늘 날짜 계산
  const today = new Date();
  const todayDate = today.getDate();
  const todayMonth = today.getMonth() + 1; // getMonth()는 0부터 시작
  const todayYear = today.getFullYear();

  const [selectedDay, setSelectedDay] = useState(todayDate);
  const [currentMonth, setCurrentMonth] = useState(todayMonth);
  const [currentYear, setCurrentYear] = useState(todayYear);
  const [isExpanded, setIsExpanded] = useState(false);
  const [schedules, setSchedules] = useState(sampleSchedules);
  const [loading, setLoading] = useState(false);
  const [monthData, setMonthData] = useState<
    Array<{
      date: number;
      isOtherMonth: boolean;
      events: Array<{ color: string }>;
    }>
  >([]);
  const [weekDates, setWeekDates] = useState<
    Array<{
      date: number;
      isOtherMonth: boolean;
      events: Array<{ color: string }>;
    }>
  >([]);
  const [isSwiping, setIsSwiping] = useState(false);
  const [swipeDirection, setSwipeDirection] = useState<"left" | "right" | null>(
    null
  );
  // const [swipeProgress, setSwipeProgress] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const weekDays = [
    { day: "일", color: "#FF2E3F" },
    { day: "월", color: "#8b6852" },
    { day: "화", color: "#8b6852" },
    { day: "수", color: "#8b6852" },
    { day: "목", color: "#8b6852" },
    { day: "금", color: "#8b6852" },
    { day: "토", color: "#FFCA08" },
  ];

  const handleCalendarIconClick = () => {
    setIsExpanded(!isExpanded);
  };

  const findSelectedDaySchedule = (
    date: number,
    month: number,
    year: number
  ) => {
    return dayList.find((item) => {
      const itemDate = new Date(item.date);
      return (
        itemDate.getDate() === date &&
        itemDate.getMonth() === month - 1 &&
        itemDate.getFullYear() === year
      );
    });
  };

  const handleDayClick = async (date: number) => {
    setSelectedDay(date);
    const weekData = await generateWeekData(
      currentYear,
      currentMonth,
      date,
      dayList
    );
    setWeekDates(weekData);

    // 선택된 날짜의 스케줄 찾기
    const selectedDaySchedule = findSelectedDaySchedule(
      date,
      currentMonth,
      currentYear
    );

    setSchedules(
      convertSchedules(
        selectedDaySchedule ? selectedDaySchedule.scheduleList : []
      )
    );
  };

  // 주별 뷰에서 이전 주로 이동
  const handlePreviousWeek = async () => {
    if (isAnimating) return;

    setIsAnimating(true);
    setIsSwiping(true);
    setSwipeDirection("right");

    // 즉시 날짜 변경
    const currentDate = new Date(currentYear, currentMonth - 1, selectedDay);
    currentDate.setDate(currentDate.getDate() - 7);
    const newYear = currentDate.getFullYear();
    const newMonth = currentDate.getMonth() + 1;
    const newDay = currentDate.getDate();

    setCurrentYear(newYear);
    setCurrentMonth(newMonth);
    setSelectedDay(newDay);
    const weekData = await generateWeekData(newYear, newMonth, newDay);
    setWeekDates(weekData);

    // 선택된 날짜의 스케줄 찾기
    const selectedDaySchedule = dayList.find((item) => {
      const itemDate = new Date(item.date);
      return (
        itemDate.getDate() === newDay &&
        itemDate.getMonth() === newMonth - 1 &&
        itemDate.getFullYear() === newYear
      );
    });

    if (selectedDaySchedule) {
      setSchedules(convertSchedules(selectedDaySchedule.scheduleList));
    } else {
      // 해당 날짜에 스케줄이 없으면 빈 배열로 설정
      setSchedules([]);
    }

    // 애니메이션 완료
    setTimeout(() => {
      setIsSwiping(false);
      setSwipeDirection(null);
      setIsAnimating(false);
    }, 300);
  };

  // 주별 뷰에서 다음 주로 이동
  const handleNextWeek = async () => {
    if (isAnimating) return;

    setIsAnimating(true);
    setIsSwiping(true);
    setSwipeDirection("left");

    // 즉시 날짜 변경
    const currentDate = new Date(currentYear, currentMonth - 1, selectedDay);
    currentDate.setDate(currentDate.getDate() + 7);
    const newYear = currentDate.getFullYear();
    const newMonth = currentDate.getMonth() + 1;
    const newDay = currentDate.getDate();

    setCurrentYear(newYear);
    setCurrentMonth(newMonth);
    setSelectedDay(newDay);
    const weekData = await generateWeekData(newYear, newMonth, newDay);
    setWeekDates(weekData);

    // 선택된 날짜의 스케줄 찾기
    const selectedDaySchedule = dayList.find((item) => {
      const itemDate = new Date(item.date);
      return (
        itemDate.getDate() === newDay &&
        itemDate.getMonth() === newMonth - 1 &&
        itemDate.getFullYear() === newYear
      );
    });

    if (selectedDaySchedule) {
      setSchedules(convertSchedules(selectedDaySchedule.scheduleList));
    } else {
      // 해당 날짜에 스케줄이 없으면 빈 배열로 설정
      setSchedules([]);
    }

    // 애니메이션 완료
    setTimeout(() => {
      setIsSwiping(false);
      setSwipeDirection(null);
      setIsAnimating(false);
    }, 300);
  };

  // useSwipeable hook을 함수 정의 후에 추가
  const swipeHandlers = useSwipeable({
    onSwipedLeft: handleNextWeek,
    onSwipedRight: handlePreviousWeek,
    trackMouse: true,
  });

  const handlePreviousMonth = async () => {
    let newMonth = currentMonth - 1;
    let newYear = currentYear;

    if (newMonth === 0) {
      newMonth = 12;
      newYear = currentYear - 1;
    }

    // 월 이동 시 선택된 날짜를 1일로 초기화
    setSelectedDay(1);
    setCurrentMonth(newMonth);
    setCurrentYear(newYear);
    const newMonthData = await generateMonthData(newYear, newMonth);
    setMonthData(newMonthData);
    const weekData = await generateWeekData(newYear, newMonth, 1);
    setWeekDates(weekData);

    // 선택된 날짜의 스케줄 찾기
    const selectedDaySchedule = findSelectedDaySchedule(1, newMonth, newYear);

    setSchedules(
      convertSchedules(
        selectedDaySchedule ? selectedDaySchedule.scheduleList : []
      )
    );
  };

  const handleNextMonth = async () => {
    let newMonth = currentMonth + 1;
    let newYear = currentYear;

    if (newMonth === 13) {
      newMonth = 1;
      newYear = currentYear + 1;
    }

    // 월 이동 시 선택된 날짜를 1일로 초기화
    setSelectedDay(1);
    setCurrentMonth(newMonth);
    setCurrentYear(newYear);
    const newMonthData = await generateMonthData(newYear, newMonth);
    setMonthData(newMonthData);
    const weekData = await generateWeekData(newYear, newMonth, 1);
    setWeekDates(weekData);

    // 선택된 날짜의 스케줄 찾기
    const selectedDaySchedule = findSelectedDaySchedule(1, newMonth, newYear);

    setSchedules(
      convertSchedules(
        selectedDaySchedule ? selectedDaySchedule.scheduleList : []
      )
    );
  };

  const handleScheduleItemClick = (schedule: any) => {
    if (schedule.action === "티켓팅") {
      navigate("/ticketing/" + schedule.roundId);
    } else if (schedule.action === "양도") {
      navigate("/viewing/" + schedule.id);
    } else if (schedule.action === "관람") {
      navigate("/viewing/" + schedule.id);
    } else {
      // 개인일정조회
      navigate("/schedule-form/" + schedule.id);
    }
  };

  // 페이지 첫 로딩 시 월 데이터 초기화
  useEffect(() => {
    const initializeMonthData = async () => {
      const newMonthData = await generateMonthData(todayYear, todayMonth);
      setMonthData(newMonthData);

      const weekData = await generateWeekData(
        todayYear,
        todayMonth,
        todayDate,
        dayList
      );
      setWeekDates(weekData);
      const selectedDaySchedule = findSelectedDaySchedule(
        todayDate,
        currentMonth,
        currentYear
      );

      setSchedules(
        convertSchedules(
          selectedDaySchedule ? selectedDaySchedule.scheduleList : []
        )
      );
    };
    initializeMonthData();
  }, []);

  // 월이 변경될 때마다 달력 데이터 업데이트
  useEffect(() => {
    const updateMonthData = async () => {
      const newMonthData = await generateMonthData(currentYear, currentMonth);
      setMonthData(newMonthData);
      const weekData = await generateWeekData(
        currentYear,
        currentMonth,
        selectedDay
      );
      setWeekDates(weekData);
    };
    updateMonthData();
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
        <CalendarIcon
          src="/calendar_icon.svg"
          alt="Calendar"
          onClick={handleCalendarIconClick}
        />
      </MonthNav>

      {/* Calendar View */}
      <div>
        {isExpanded === true ? (
          // Month View - Simple Test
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
                    !dayData.isOtherMonth && dayData.date === selectedDay
                  }
                  isOtherMonth={dayData.isOtherMonth}
                  isToday={
                    !dayData.isOtherMonth &&
                    dayData.date === todayDate &&
                    currentMonth === todayMonth &&
                    currentYear === todayYear
                  }
                  isLastRow={index >= 35} // 마지막 줄 (6번째 주)의 셀들
                  isLastInRow={(index + 1) % 7 === 0} // 7의 배수 번째 셀 (각 줄의 마지막)
                  onClick={() =>
                    !dayData.isOtherMonth && handleDayClick(dayData.date)
                  }
                >
                  <DayCellText>{dayData.date}</DayCellText>
                  <EventWrap>
                    {dayData.events.map((event, eventIndex) => (
                      <MonthEventIndicator
                        key={eventIndex}
                        color={event.color}
                        style={{
                          width: `${100 / dayData.events.length}%`,
                        }}
                      />
                    ))}
                  </EventWrap>
                </MonthDayCell>
              ))}
            </MonthGrid>
          </MonthContainer>
        ) : (
          // Week View
          <WeekContainer>
            <WeekDays>
              {weekDays.map((day, index) => (
                <WeekDay key={index} color={day.color}>
                  {day.day}
                </WeekDay>
              ))}
            </WeekDays>
            <WeekRow
              {...swipeHandlers}
              style={{
                transform: isSwiping
                  ? swipeDirection === "left"
                    ? "translateX(-50px)"
                    : "translateX(50px)"
                  : "translateX(0)",
                opacity: isSwiping ? 0.9 : 1,
              }}
            >
              {weekDates.map((dayData, index) => (
                <DayCell
                  key={index}
                  selected={dayData.date === selectedDay}
                  isToday={
                    dayData.date === todayDate &&
                    currentMonth === todayMonth &&
                    currentYear === todayYear
                  }
                  isLastInRow={index === 6} // 7번째 셀 (마지막)
                  isAnimating={isSwiping}
                  animationDelay={
                    swipeDirection === "left" ? index * 0.1 : (6 - index) * 0.1
                  }
                  onClick={() => handleDayClick(dayData.date)}
                >
                  <DayCellText>{dayData.date}</DayCellText>
                  <EventWrap>
                    {dayData.events.map((event, eventIndex) => (
                      <MonthEventIndicator
                        key={eventIndex}
                        color={event.color}
                        style={{
                          width: `${100 / dayData.events.length}%`,
                        }}
                      />
                    ))}
                  </EventWrap>
                </DayCell>
              ))}
            </WeekRow>
          </WeekContainer>
        )}
      </div>

      {/* Schedule Section */}
      <ScheduleSection>
        <ScheduleHeader>
          <ScheduleTitle>
            {currentMonth}/{selectedDay}(
            {
              weekDays[
                new Date(currentYear, currentMonth - 1, selectedDay).getDay()
              ].day
            }
            )
          </ScheduleTitle>
          <AddButton
            src="/plus_icon.svg"
            alt="Add"
            onClick={() => navigate("/schedule-form")}
          />
        </ScheduleHeader>

        <ScheduleList>
          {loading ? (
            <div
              style={{ padding: "20px", textAlign: "center", color: "#8b6852" }}
            >
              로딩 중...
            </div>
          ) : (
            schedules.map((schedule) => (
              <ScheduleItem
                key={schedule.id}
                onClick={() => handleScheduleItemClick(schedule)}
              >
                <TimeColumn>{schedule.time}</TimeColumn>
                <EventDetails>
                  <EventTitle>{schedule.title}</EventTitle>
                  {schedule.subtitle && (
                    <EventSubtitle>{schedule.subtitle}</EventSubtitle>
                  )}
                </EventDetails>
                {schedule.action && schedule.action !== "개인" && (
                  <ActionButtonWrapper>
                    <ActionButton
                      src={
                        schedule.action === "티켓팅"
                          ? "/MyCal_Tag1.svg"
                          : schedule.action === "관람"
                          ? "/MyCal_Tag2.svg"
                          : "/MyCal_Tag3.svg"
                      }
                      alt={schedule.action}
                    />
                  </ActionButtonWrapper>
                )}
              </ScheduleItem>
            ))
          )}
        </ScheduleList>
      </ScheduleSection>
    </PageContainer>
  );
};

export default MyCalendarPage;
