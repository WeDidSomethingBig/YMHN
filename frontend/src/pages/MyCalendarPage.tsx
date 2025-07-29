import styled from "styled-components";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageContainer from "../components/Layout/PageContainer";
import { useSwipeable } from "react-swipeable";

const MonthNav = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 19px;
  margin-top: 32px;
  width: 100%;
  box-sizing: border-box;
`;
const NavBtn = styled.button`
  background: none;
  border: none;
  font-size: 24px;
  color: #8b6852;
  cursor: pointer;
`;
const MonthTitle = styled.div`
  font-size: 24px;
  font-weight: 500;
  color: #8b6852;
`;
const CalendarIcon = styled.div`
  width: 28px;
  height: 28px;
  background: #8b6852;
  border-radius: 5px;
`;
const AddBtn = styled.button`
  width: 30px;
  height: 30px;
  background: rgba(166, 124, 82, 0.8);
  border: none;
  border-radius: 8px;
  color: #fff;
  font-size: 24px;
  margin-left: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
`;
const WeekDays = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 24px;
  width: 100%;
  box-sizing: border-box;
`;
const WeekDay = styled.div<{ color?: string }>`
  width: 56px;
  text-align: center;
  font-family: "Poppins", "Pretendard", sans-serif;
  font-weight: 700;
  font-size: 16px;
  color: ${(props) => props.color || "#8B6852"};
`;
const WeekRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin: 0;
  width: 100%;
  box-sizing: border-box;
`;
const DayCell = styled.div<{
  hasPersonal?: boolean;
  hasTicketing?: boolean;
  hasView?: boolean;
  selected?: boolean;
}>`
  width: 56px;
  height: 60px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-family: "Poppins", "Pretendard", sans-serif;
  font-weight: 500;
  font-size: 20px;
  color: #8b6852;
  background: ${(props) => (props.selected ? "#FFFDF7" : "#fff")};
  border-radius: 12px;
  border: ${(props) => (props.selected ? "3px solid #FFBD52" : "none")};
  position: relative;
  margin-bottom: 4px;
`;
const DotRow = styled.div`
  display: flex;
  gap: 2px;
  margin-top: 4px;
`;
const Dot = styled.div<{ color: string }>`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${(props) => props.color};
`;
const ScheduleList = styled.div`
  margin-top: 24px;
  width: 100%;
`;
const ScheduleCard = styled.div<{
  type: "PERSONAL" | "TICKETING" | "PERFORMANCE";
}>`
  width: 100%;
  background: ${(props) =>
    props.type === "PERSONAL"
      ? "#FFF9E1"
      : props.type === "TICKETING"
      ? "#FFE4E6"
      : "#E7CAFF"};
  border-radius: 12px;
  padding: 16px 20px;
  margin-bottom: 16px;
  color: #8b6852;
  font-size: 16px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
const ScheduleType = styled.div<{
  type: "PERSONAL" | "TICKETING" | "PERFORMANCE";
}>`
  font-size: 15px;
  font-weight: 700;
  color: #fff;
  background: ${(props) =>
    props.type === "PERSONAL"
      ? "#FFBD52"
      : props.type === "TICKETING"
      ? "#FD6F6E"
      : "#A259FF"};
  border-radius: 8px;
  padding: 4px 16px;
`;

// 모달 스타일
const ModalBg = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;
const ModalBox = styled.div`
  background: #fff;
  border-radius: 16px;
  padding: 32px 24px 24px 24px;
  min-width: 320px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.12);
`;
const ModalTitle = styled.div`
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 16px;
  color: #8b6852;
`;
const ModalInput = styled.input`
  width: 100%;
  padding: 10px;
  border: 1px solid #e0c9b2;
  border-radius: 8px;
  margin-bottom: 12px;
  font-size: 16px;
`;
const ModalSelect = styled.select`
  width: 100%;
  padding: 10px;
  border: 1px solid #e0c9b2;
  border-radius: 8px;
  margin-bottom: 12px;
  font-size: 16px;
`;
const ModalBtnRow = styled.div`
  display: flex;
  gap: 12px;
  justify-content: flex-end;
`;
const ModalBtn = styled.button`
  padding: 8px 18px;
  border-radius: 8px;
  border: none;
  font-size: 16px;
  font-weight: 600;
  background: #ff969e;
  color: #fff;
  cursor: pointer;
`;

function getWeeksOfMonth(year: number, month: number, schedules: any[]) {
  // month: 0-indexed
  const first = new Date(year, month, 1);
  const last = new Date(year, month + 1, 0);
  const firstDay = first.getDay();
  const daysInMonth = last.getDate();
  const weeks: any[][] = [];
  let week: any[] = [];
  let dayNum = 1 - firstDay;
  for (let i = 0; i < 6; i++) {
    week = [];
    for (let j = 0; j < 7; j++) {
      const d = new Date(year, month, dayNum);
      const isThisMonth = d.getMonth() === month;
      const daySchedules = isThisMonth
        ? schedules.filter((s) => {
            const [y, m, dd] = s.date.split("-").map(Number);
            return y === year && m === month + 1 && dd === d.getDate();
          })
        : [];
      week.push({
        day: d.getDate(),
        isThisMonth,
        hasPersonal: !!daySchedules.find((s) => s.type === "PERSONAL"),
        hasTicketing: !!daySchedules.find((s) => s.type === "TICKETING"),
        hasView: !!daySchedules.find((s) => s.type === "PERFORMANCE"),
        dateStr: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
          2,
          "0"
        )}-${String(d.getDate()).padStart(2, "0")}`,
      });
      dayNum++;
    }
    weeks.push(week);
  }
  return weeks;
}

const initialSchedules = [
  {
    id: 1,
    type: "TICKETING" as const,
    content: "뮤지컬 마하고니 티켓팅",
    date: "2025-07-22",
  },
  {
    id: 2,
    type: "PERSONAL" as const,
    content: "친구랑 약속",
    date: "2025-07-22",
  },
  {
    id: 3,
    type: "PERFORMANCE" as const,
    content: "뮤지컬 마하고니 관람",
    date: "2025-07-24",
  },
];

const MyCalendarPage = () => {
  const navigate = useNavigate();
  // 날짜 상태
  const today = new Date();
  const [year, setYear] = useState(2025);
  const [month, setMonth] = useState(6); // 0-indexed (7월)
  const [showAll, setShowAll] = useState(false);
  const [selectedDay, setSelectedDay] = useState(22);
  const [schedules, setSchedules] = useState(initialSchedules);
  // 일정 추가 모달
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<
    "PERSONAL" | "TICKETING" | "PERFORMANCE"
  >("PERSONAL");
  const [modalContent, setModalContent] = useState("");
  const [modalDate, setModalDate] = useState(
    `${year}-${String(month + 1).padStart(2, "0")}-${String(
      selectedDay
    ).padStart(2, "0")}`
  );

  // 주간 데이터
  const week = getWeeksOfMonth(year, month, schedules)[
    Math.floor((selectedDay - 1) / 7)
  ];
  // 월간 데이터
  const monthWeeks = getWeeksOfMonth(year, month, schedules);

  // 현재 주차 인덱스 계산
  const weekIndex = Math.floor((selectedDay - 1) / 7);

  // 주차 이동 함수
  const moveWeek = (diff: number) => {
    let newWeek = weekIndex + diff;
    let newMonth = month;
    let newYear = year;
    if (newWeek < 0) {
      // 이전 달 마지막 주로 이동
      newMonth = month - 1;
      if (newMonth < 0) {
        newMonth = 11;
        newYear--;
      }
      const prevMonthWeeks = getWeeksOfMonth(newYear, newMonth, schedules);
      newWeek = prevMonthWeeks.length - 1;
      setYear(newYear);
      setMonth(newMonth);
      setSelectedDay(
        prevMonthWeeks[newWeek].find((d) => d.isThisMonth)?.day || 1
      );
      return;
    }
    if (newWeek >= monthWeeks.length) {
      // 다음 달로 넘어갈 때, 현재 요일(week에서의 index)을 유지
      newMonth = month + 1;
      if (newMonth > 11) {
        newMonth = 0;
        newYear++;
      }
      const nextMonthWeeks = getWeeksOfMonth(newYear, newMonth, schedules);
      // 현재 요일 인덱스
      const currentDayIndex = week.findIndex(
        (d) => d.day === selectedDay && d.isThisMonth
      );
      // 다음 달의 첫 번째 isThisMonth가 true인 주
      const firstValidWeek =
        nextMonthWeeks.find((week) => week.some((d) => d.isThisMonth)) ||
        nextMonthWeeks[0];
      // 해당 주에서 현재 요일 인덱스의 날짜(없으면 첫 번째 isThisMonth true인 날짜)
      let targetDay = firstValidWeek[currentDayIndex];
      if (!targetDay || !targetDay.isThisMonth) {
        targetDay =
          firstValidWeek.find((d) => d.isThisMonth) || firstValidWeek[0];
      }
      setYear(newYear);
      setMonth(newMonth);
      setSelectedDay(targetDay.day);
      return;
    }
    // 같은 달 내에서 주차 이동
    setSelectedDay(monthWeeks[newWeek].find((d) => d.isThisMonth)?.day || 1);
  };

  const swipeHandlers = useSwipeable({
    onSwipedLeft: () => moveWeek(1),
    onSwipedRight: () => moveWeek(-1),
    trackMouse: true,
    trackTouch: true,
    preventScrollOnSwipe: true,
  });

  // 월 이동
  const moveMonth = (diff: number) => {
    let newMonth = month + diff;
    let newYear = year;
    if (newMonth < 0) {
      newMonth = 11;
      newYear--;
    }
    if (newMonth > 11) {
      newMonth = 0;
      newYear++;
    }
    setYear(newYear);
    setMonth(newMonth);
    setSelectedDay(1);
  };

  // 일정 추가
  const handleAddSchedule = () => {
    if (!modalContent.trim()) return;
    setSchedules((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        type: modalType,
        content: modalContent,
        date: modalDate,
      },
    ]);
    setShowModal(false);
    setModalContent("");
  };

  return (
    <PageContainer
      userName="OOO님"
      hasNotification={false}
      onNotificationClick={() => navigate("/notifications")}
      onInfoManagementClick={() => navigate("/info-edit")}
      onFavoriteWorksClick={() => navigate("/favorite-works")}
    >
      <MonthNav>
        <NavBtn onClick={() => moveMonth(-1)}>{"<"}</NavBtn>
        <MonthTitle>
          {year}년 {month + 1}월
        </MonthTitle>
        <NavBtn onClick={() => moveMonth(1)}>{">"}</NavBtn>
        <CalendarIcon />
        <AddBtn onClick={() => setShowAll((v) => !v)}>
          {showAll ? "-" : "+"}
        </AddBtn>
        <AddBtn
          style={{ background: "#FFCA08", marginLeft: 4 }}
          onClick={() => {
            setShowModal(true);
            setModalDate(
              `${year}-${String(month + 1).padStart(2, "0")}-${String(
                selectedDay
              ).padStart(2, "0")}`
            );
          }}
        >
          일정
        </AddBtn>
      </MonthNav>
      <WeekDays>
        <WeekDay color="#FF2E3F">일</WeekDay>
        <WeekDay color="#7F604C">월</WeekDay>
        <WeekDay>화</WeekDay>
        <WeekDay>수</WeekDay>
        <WeekDay>목</WeekDay>
        <WeekDay>금</WeekDay>
        <WeekDay color="#FFCA08">토</WeekDay>
      </WeekDays>
      {showAll ? (
        // 월간 달력
        <>
          {monthWeeks.map((w, wi) => (
            <WeekRow key={wi}>
              {w.map((d, i) => (
                <DayCell
                  key={d.dateStr}
                  hasPersonal={d.hasPersonal}
                  hasTicketing={d.hasTicketing}
                  hasView={d.hasView}
                  selected={d.isThisMonth && d.day === selectedDay}
                  style={{
                    opacity: d.isThisMonth ? 1 : 0.3,
                    cursor: d.isThisMonth ? "pointer" : "default",
                  }}
                  onClick={() => d.isThisMonth && setSelectedDay(d.day)}
                >
                  {d.day}
                  <DotRow>
                    {d.hasPersonal && <Dot color="#FFBD52" />}
                    {d.hasTicketing && <Dot color="#FD6F6E" />}
                    {d.hasView && <Dot color="#A259FF" />}
                  </DotRow>
                </DayCell>
              ))}
            </WeekRow>
          ))}
        </>
      ) : (
        // 주간 달력
        <div {...swipeHandlers}>
          <WeekRow>
            {week.map((d, i) => (
              <DayCell
                key={d.dateStr}
                hasPersonal={d.hasPersonal}
                hasTicketing={d.hasTicketing}
                hasView={d.hasView}
                selected={d.isThisMonth && d.day === selectedDay}
                style={{
                  opacity: d.isThisMonth ? 1 : 0.3,
                  cursor: d.isThisMonth ? "pointer" : "default",
                }}
                onClick={() => d.isThisMonth && setSelectedDay(d.day)}
              >
                {d.day}
                <DotRow>
                  {d.hasPersonal && <Dot color="#FFBD52" />}
                  {d.hasTicketing && <Dot color="#FD6F6E" />}
                  {d.hasView && <Dot color="#A259FF" />}
                </DotRow>
              </DayCell>
            ))}
          </WeekRow>
        </div>
      )}
      <ScheduleList>
        {schedules
          .filter((s) => {
            const [y, m, d] = s.date.split("-").map(Number);
            return y === year && m === month + 1 && d === selectedDay;
          })
          .map((s) => (
            <ScheduleCard key={s.id} type={s.type}>
              <div>{s.content}</div>
              <ScheduleType type={s.type}>
                {s.type === "PERSONAL"
                  ? "개인"
                  : s.type === "TICKETING"
                  ? "티켓팅"
                  : "관람"}
              </ScheduleType>
            </ScheduleCard>
          ))}
      </ScheduleList>
      {showModal && (
        <ModalBg>
          <ModalBox>
            <ModalTitle>일정 추가</ModalTitle>
            <ModalInput
              placeholder="일정 내용을 입력하세요"
              value={modalContent}
              onChange={(e) => setModalContent(e.target.value)}
            />
            <ModalSelect
              value={modalType}
              onChange={(e) => setModalType(e.target.value as any)}
            >
              <option value="PERSONAL">개인</option>
              <option value="TICKETING">티켓팅</option>
              <option value="PERFORMANCE">관람</option>
            </ModalSelect>
            <ModalInput
              type="date"
              value={modalDate}
              onChange={(e) => setModalDate(e.target.value)}
            />
            <ModalBtnRow>
              <ModalBtn
                style={{ background: "#E0C9B2", color: "#8B6852" }}
                onClick={() => setShowModal(false)}
              >
                취소
              </ModalBtn>
              <ModalBtn onClick={handleAddSchedule}>추가</ModalBtn>
            </ModalBtnRow>
          </ModalBox>
        </ModalBg>
      )}
    </PageContainer>
  );
};

export default MyCalendarPage;
