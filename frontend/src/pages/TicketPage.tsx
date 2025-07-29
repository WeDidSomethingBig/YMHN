import styled from "styled-components";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageContainer from "../components/Layout/PageContainer";

const TabRow = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 2rem 0 0 0;
  border-bottom: 1.5px solid #e0e0e0;
  width: 100%;
  box-sizing: border-box;
`;

const Tab = styled.button<{ active?: boolean }>`
  background: none;
  border: none;
  font-size: 1.25rem;
  font-weight: 700;
  color: ${(props) => (props.active ? "#8B6852" : "#BCA89B")};
  border-bottom: ${(props) => (props.active ? "2.5px solid #8B6852" : "none")};
  padding: 0 0.5rem 0.5rem 0.5rem;
  cursor: pointer;

  @media (max-width: 360px) {
    font-size: 1.125rem;
    padding: 0 0.375rem 0.375rem 0.375rem;
  }
`;

const DateTitle = styled.div`
  font-size: 0.9375rem;
  font-weight: 700;
  color: #8b6852;
  margin: 2rem 0 0.5rem 0;
  width: 100%;
`;

const TicketCard = styled.div<{ type: "양수" | "양도" | "직접예매" }>`
  min-height: 11.6875rem;
  background: ${({ type }) =>
    type === "양수" ? "#FFF1C8" : type === "양도" ? "#F0F0F0" : "#FFE4E6"};
  border: 1px solid #8b6852;
  border-radius: 1.5rem;
  box-shadow: 0 0.25rem 0.25rem rgba(139, 104, 82, 0.25);
  display: flex;
  position: relative;
  overflow: visible;
  width: 100%;

  @media (max-width: 360px) {
    min-height: 10rem;
    margin-bottom: 1rem;
  }
`;

const TicketLeft = styled.div`
  width: 6.25rem;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: center;
  padding: 0;
  border-right: 1.5px dashed #8b6852;
  position: relative;

  @media (max-width: 360px) {
    width: 5rem;
  }
`;

const TicketTypeBadge = styled.div<{ type: "양수" | "양도" | "직접예매" }>`
  position: absolute;
  top: 1rem;
  right: 1rem;
  width: 3.9375rem;
  height: 1.5625rem;
  background: ${({ type }) =>
    type === "양수" ? "#FFB338" : type === "양도" ? "#8B8B8B" : "#FF87A7"};
  color: #fff;
  border-radius: 0.9375rem;
  font-size: 0.75rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 360px) {
    width: 3.5rem;
    height: 1.375rem;
    font-size: 0.6875rem;
    top: 0.75rem;
    right: 0.75rem;
  }
`;

const TicketLabel = styled.div`
  font-size: 0.875rem;
  font-weight: 700;
  color: #8b6852;
  margin-bottom: 0.125rem;

  @media (max-width: 360px) {
    font-size: 0.8125rem;
  }
`;

const TicketTitle = styled.div`
  font-size: 1rem;
  font-weight: 900;
  color: #8b6852;
  margin-bottom: 0.125rem;

  @media (max-width: 360px) {
    font-size: 0.9375rem;
  }
`;

const TicketRight = styled.div`
  flex: 1;
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  justify-content: space-between;
  padding: 1.5rem 1rem;
  gap: 0.75rem;

  @media (max-width: 360px) {
    padding: 1rem 0.75rem;
    gap: 0.5rem;
  }
`;

const TicketInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  color: #8b6852;
  font-size: 1rem;
  font-weight: 600;

  @media (max-width: 360px) {
    font-size: 0.9375rem;
    gap: 0.125rem;
  }
`;

const TicketPoster = styled.img`
  width: 3.9375rem;
  height: 5.5625rem;
  border-radius: 0.5rem;
  object-fit: cover;

  @media (max-width: 360px) {
    width: 3.5rem;
    height: 5rem;
  }
`;

// 샘플 데이터
const tickets = [
  {
    id: 1,
    date: "2025년 7월 12일 (토)",
    type: "양수" as const,
    category: "뮤지컬",
    title: "마하고니",
    seat: "R석 1층 B열 9번",
    number: "1000000000",
    name: "이유리",
    phone: "1401",
    poster:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 2,
    date: "2025년 7월 12일 (토)",
    type: "양도" as const,
    category: "뮤지컬",
    title: "마하고니",
    seat: "R석 1층 B열 9번",
    number: "1000000000",
    name: "이유리",
    phone: "1401",
    poster:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 3,
    date: "2025년 7월 13일 (일)",
    type: "직접예매" as const,
    category: "뮤지컬",
    title: "마하고니",
    seat: "R석 1층 B열 9번",
    number: "1000000000",
    name: "이유리",
    phone: "1401",
    poster:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
  },
];

const upcoming = [
  {
    id: 1,
    name: "마하고니",
    cast: ["이아름솔", "홍나현", "김한결"],
    date: "2025년 7월 22일 (화) 20:00",
    isFavorite: true,
  },
  {
    id: 2,
    name: "마하고니",
    cast: ["이아름솔", "홍나현", "김한결"],
    date: "2025년 7월 22일 (화) 20:00",
    isFavorite: false,
  },
  {
    id: 3,
    name: "마하고니",
    cast: ["이아름솔", "홍나현", "김한결"],
    date: "2025년 7월 22일 (화) 20:00",
    isFavorite: false,
  },
  {
    id: 4,
    name: "마하고니",
    cast: ["이아름솔", "홍나현", "김한결"],
    date: "2025년 7월 22일 (화) 20:00",
    isFavorite: true,
  },
  {
    id: 5,
    name: "마하고니",
    cast: ["이아름솔", "홍나현", "김한결"],
    date: "2025년 7월 22일 (화) 20:00",
    isFavorite: false,
  },
];

const SegmentedControl = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgba(139, 104, 82, 0.2);
  border-radius: 100px;
  width: 138px;
  height: 34px;
  margin: 24px auto 16px auto;
`;
const SegBtn = styled.button<{ active?: boolean }>`
  background: ${(props) => (props.active ? "#FEECAA" : "transparent")};
  color: #000;
  border: none;
  border-radius: 20px;
  font-size: 11px;
  font-weight: ${(props) => (props.active ? 600 : 500)};
  padding: 3px 10px;
  margin: 2px 2px;
  box-shadow: ${(props) =>
    props.active ? "0px 2px 20px rgba(0,0,0,0.06)" : "none"};
  cursor: pointer;
`;
const UpcomingCard = styled.div`
  min-height: 82px;
  background: #fff;
  border: 1px solid #8b6852;
  box-shadow: 0 4px 4px rgba(139, 104, 82, 0.25);
  border-radius: 15px;
  display: flex;
  align-items: center;
  position: relative;
  padding: 0;
  width: 100%;
`;
const UpcomingInfo = styled.div`
  flex: 1;
  padding: 16px 0 16px 24px;
`;
const UpcomingTitle = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #8b6852;
  margin-bottom: 2px;
`;
const UpcomingCast = styled.div`
  font-size: 16px;
  color: #8b6852;
  margin-bottom: 2px;
`;
const UpcomingDate = styled.div`
  font-size: 16px;
  color: #8b6852;
`;
const CatIcon = styled.div<{ active?: boolean }>`
  width: 36px;
  height: 54px;
  background: url("https://cdn-icons-png.flaticon.com/512/616/616408.png")
    no-repeat center/cover;
  position: absolute;
  right: 16px;
  top: 14px;
  opacity: ${(props) => (props.active ? 1 : 0.3)};
`;

const TicketPage = () => {
  const [tab, setTab] = useState<"보유 티켓" | "예매 예정">("보유 티켓");
  const [sort, setSort] = useState<"날짜순" | "공연명순">("날짜순");
  const navigate = useNavigate();

  // 날짜별 그룹핑
  const grouped = tickets.reduce((acc, t) => {
    if (!acc[t.date]) acc[t.date] = [];
    acc[t.date].push(t);
    return acc;
  }, {} as Record<string, typeof tickets>);
  const dateKeys = Object.keys(grouped);

  // 예매예정 정렬
  const sortedUpcoming = [...upcoming].sort((a, b) => {
    if (sort === "날짜순") return a.date.localeCompare(b.date);
    return a.name.localeCompare(b.name);
  });

  return (
    <PageContainer
      userName="OOO님"
      hasNotification={false}
      onNotificationClick={() => navigate("/notifications")}
      onInfoManagementClick={() => navigate("/info-edit")}
      onFavoriteWorksClick={() => navigate("/favorite-works")}
    >
      <TabRow>
        <Tab active={tab === "보유 티켓"} onClick={() => setTab("보유 티켓")}>
          보유 티켓
        </Tab>
        <Tab active={tab === "예매 예정"} onClick={() => setTab("예매 예정")}>
          예매 예정
        </Tab>
      </TabRow>
      {tab === "보유 티켓" &&
        dateKeys.map((date) => (
          <div key={date}>
            <DateTitle>{date}</DateTitle>
            {grouped[date].map((ticket) => (
              <TicketCard key={ticket.id} type={ticket.type}>
                <TicketLeft>
                  <TicketLabel>{ticket.category}</TicketLabel>
                  <TicketTitle>{ticket.title}</TicketTitle>
                </TicketLeft>
                <TicketRight>
                  <TicketInfo>
                    <div>좌석정보 : {ticket.seat}</div>
                    <div>예매번호 : {ticket.number}</div>
                    <div>예매자명 : {ticket.name}</div>
                    <div>전화번호 뒷자리 : {ticket.phone}</div>
                  </TicketInfo>
                  <TicketPoster src={ticket.poster} alt={ticket.title} />
                </TicketRight>
                <TicketTypeBadge type={ticket.type}>
                  {ticket.type}
                </TicketTypeBadge>
              </TicketCard>
            ))}
          </div>
        ))}
      {tab === "예매 예정" && (
        <>
          <SegmentedControl>
            <SegBtn
              active={sort === "날짜순"}
              onClick={() => setSort("날짜순")}
            >
              날짜순
            </SegBtn>
            <SegBtn
              active={sort === "공연명순"}
              onClick={() => setSort("공연명순")}
            >
              공연명순
            </SegBtn>
          </SegmentedControl>
          {sortedUpcoming.map((item) => (
            <UpcomingCard key={item.id}>
              <UpcomingInfo>
                <UpcomingTitle>이름 : {item.name}</UpcomingTitle>
                <UpcomingCast>캐스트 : {item.cast.join(", ")}</UpcomingCast>
                <UpcomingDate>날짜 : {item.date}</UpcomingDate>
              </UpcomingInfo>
              <CatIcon active={item.isFavorite} />
            </UpcomingCard>
          ))}
        </>
      )}
    </PageContainer>
  );
};

export default TicketPage;
