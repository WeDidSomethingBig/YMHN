import styled from 'styled-components';
import PageContainer from '../components/Layout/PageContainer';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ticketYellow from '/ticket_yellow.svg';
import ticketGray from '/ticket_gray.svg';
import ticketPink from '/ticket_pink.svg';
import catGarbage from '/cat_garbage.svg';
import chevronDown from '/Chevron_down.svg';
import CommonButton from '../components/CommonButton';

const TabRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin: 2rem 0 0 0;
  border-bottom: 1px solid rgba(139, 104, 82, 0.4);
  width: 100%;
  box-sizing: border-box;
  padding-bottom: 0.5rem;
`;

const Tab = styled.button<{ active?: boolean }>`
  background: ${({ active }) => active ? '#FEECAA' : 'transparent'};
  color: ${({ active }) => active ? '#8B6852' : '#BCA89B'};
  border: none;
  border-radius: ${({ active }) => active ? '20px' : '0'};
  font-family: 'Pretendard';
  font-style: normal;
  font-weight: 600;
  font-size: 20px;
  line-height: 100%;
  box-shadow: ${({ active }) => active ? '0px 2px 20px rgba(0,0,0,0.06)' : 'none'};
  padding: 3px 10px;
  margin: 2px 2px;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.2s, color 0.2s, box-shadow 0.2s;
  outline: none;

  &:focus {
    outline: none;
  }

  @media (max-width: 360px) {
    font-size: 18px;
    padding: 2px 8px;
  }
`;

const DateTitle = styled.div`
  font-family: 'Pretendard';
  font-style: normal;
  font-weight: 700;
  font-size: 15px;
  line-height: 140%;
  color: #8B6852;
  margin: 2rem 0 0.5rem 0;
  width: 100%;
  text-align: center;
  padding-left: 0;
`;

const TicketCard = styled.div<{ type: '양수' | '양도' | '직접예매' }>`
  position: relative;
  width: 368px;
  height: 187px;
  margin: 0 auto 1rem auto;
  background: ${({ type }) => {
    switch (type) {
      case '양수':
        return `url(${ticketYellow}) no-repeat center/contain`;
      case '양도':
        return `url(${ticketGray}) no-repeat center/contain`;
      case '직접예매':
        return `url(${ticketPink}) no-repeat center/contain`;
      default:
        return '#FFF1C8';
    }
  }};
  border: none;
  box-shadow: none;
  display: flex;
  position: relative;
  overflow: visible;
  cursor: pointer;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.02);
  }

  &:active {
    transform: scale(0.98);
  }

  @media (max-width: 360px) {
    width: 90%;
    height: 160px;
    margin-bottom: 1rem;
  }
`;

const TicketLeft = styled.div`
  position: absolute;
  width: 56px;
  height: 42px;
  left: 25px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  @media (max-width: 360px) {
    left: 20px;
    width: 50px;
  }
`;

const TicketTypeBadge = styled.div<{ type: "양수" | "양도" | "직접예매" }>`
  position: absolute;
  width: 62px;
  height: 25px;
  right: 23px;
  top: 10px;
  background: ${({ type }) =>
    type === "양수" ? "#FFB338" : type === "양도" ? "#8B8B8B" : "#FF87A7"};
  color: #fff;
  border-radius: 15px;
  font-family: 'Pretendard';
  font-style: normal;
  font-weight: 700;
  font-size: 12px;
  line-height: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;

  @media (max-width: 360px) {
    width: 55px;
    height: 22px;
    font-size: 11px;
    top: 15px;
    right: 15px;
  }
`;

const TicketLabel = styled.div`
  font-family: 'Pretendard';
  font-style: normal;
  font-weight: 700;
  font-size: 14px;
  line-height: 140%;
  color: #8B6852;
  margin-bottom: 0.125rem;
  text-align: center;

  @media (max-width: 360px) {
    font-size: 12px;
  }
`;

const TicketTitle = styled.div`
  font-family: 'Pretendard';
  font-style: normal;
  font-weight: 900;
  font-size: 16px;
  line-height: 140%;
  color: #8B6852;
  margin-bottom: 0.125rem;
  text-align: center;

  @media (max-width: 360px) {
    font-size: 14px;
  }
`;

const TicketRight = styled.div`
  position: absolute;
  width: 172px;
  height: 83px;
  left: 112px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  gap: 0.25rem;

  @media (max-width: 360px) {
    left: 80px;
    width: 150px;
  }
`;

const TicketInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  color: #8B6852;
  font-family: 'Pretendard';
  font-style: normal;
  font-weight: 450;
  font-size: 15px;
  line-height: 100%;

  @media (max-width: 360px) {
    font-size: 14px;
    gap: 0.125rem;
  }
`;

const TicketPoster = styled.img`
  position: absolute;
  width: 63px;
  height: 85px;
  left: 169px;
  top: 47%;
  transform: translateY(-50%);
  object-fit: cover;

  @media (max-width: 360px) {
    width: 50px;
    height: 70px;
    right: 15px;
  }
`;

const ChevronButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 1rem auto;
  padding: 0.5rem;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.1);
  }

  &:active {
    transform: scale(0.95);
  }

  img {
    width: 42px;
    height: 42px;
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

// 확장된 예매 예정 데이터
const allUpcoming = [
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
  {
    id: 6,
    name: "와일드 그레이",
    cast: ["주민진", "홍기범", "신수빈"],
    date: "2025년 7월 25일 (금) 19:30",
    isFavorite: true,
  },
  {
    id: 7,
    name: "와일드 그레이",
    cast: ["주민진", "홍기범", "신수빈"],
    date: "2025년 7월 25일 (금) 19:30",
    isFavorite: false,
  },
  {
    id: 8,
    name: "와일드 그레이",
    cast: ["주민진", "홍기범", "신수빈"],
    date: "2025년 7월 25일 (금) 19:30",
    isFavorite: true,
  },
  {
    id: 9,
    name: "와일드 그레이",
    cast: ["주민진", "홍기범", "신수빈"],
    date: "2025년 7월 25일 (금) 19:30",
    isFavorite: false,
  },
  {
    id: 10,
    name: "와일드 그레이",
    cast: ["주민진", "홍기범", "신수빈"],
    date: "2025년 7월 25일 (금) 19:30",
    isFavorite: true,
  },
  {
    id: 11,
    name: "햄릿",
    cast: ["김철수", "이영희", "박민수"],
    date: "2025년 8월 1일 (금) 20:00",
    isFavorite: false,
  },
  {
    id: 12,
    name: "햄릿",
    cast: ["김철수", "이영희", "박민수"],
    date: "2025년 8월 1일 (금) 20:00",
    isFavorite: true,
  },
  {
    id: 13,
    name: "햄릿",
    cast: ["김철수", "이영희", "박민수"],
    date: "2025년 8월 1일 (금) 20:00",
    isFavorite: false,
  },
  {
    id: 14,
    name: "햄릿",
    cast: ["김철수", "이영희", "박민수"],
    date: "2025년 8월 1일 (금) 20:00",
    isFavorite: true,
  },
  {
    id: 15,
    name: "햄릿",
    cast: ["김철수", "이영희", "박민수"],
    date: "2025년 8월 1일 (금) 20:00",
    isFavorite: false,
  },
  {
    id: 16,
    name: "오페라의 유령",
    cast: ["정다은", "최준호", "윤서연"],
    date: "2025년 8월 8일 (금) 19:00",
    isFavorite: true,
  },
  {
    id: 17,
    name: "오페라의 유령",
    cast: ["정다은", "최준호", "윤서연"],
    date: "2025년 8월 8일 (금) 19:00",
    isFavorite: false,
  },
  {
    id: 18,
    name: "오페라의 유령",
    cast: ["정다은", "최준호", "윤서연"],
    date: "2025년 8월 8일 (금) 19:00",
    isFavorite: true,
  },
  {
    id: 19,
    name: "오페라의 유령",
    cast: ["정다은", "최준호", "윤서연"],
    date: "2025년 8월 8일 (금) 19:00",
    isFavorite: false,
  },
  {
    id: 20,
    name: "오페라의 유령",
    cast: ["정다은", "최준호", "윤서연"],
    date: "2025년 8월 8일 (금) 19:00",
    isFavorite: true,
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
  min-height: 30px;
  min-width: 50px;
`;

const UpcomingCard = styled.div<{ isClicked?: boolean }>`
  min-height: 82px;
  background: ${({ isClicked }) => isClicked ? '#FEECAA' : '#fff'};
  border: 1px solid #8B6852;
  box-shadow: 0 4px 4px rgba(139,104,82,0.25);
  border-radius: 15px;
  display: flex;
  align-items: center;
  position: relative;
  padding: 0;
  width: 368px;
  margin: 0 auto 1rem auto;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background: ${({ isClicked }) => isClicked ? '#FEECAA' : '#FFF8E0'};
  }

  @media (max-width: 360px) {
    width: 90%;
  }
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
  background: url(${catGarbage}) no-repeat center/contain;
  position: absolute;
  right: 16px;
  top: 25px;
  opacity: 1;
  cursor: pointer;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.1);
  }

  &:active {
    transform: scale(0.95);
  }
`;



const TicketPage = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState<'보유 티켓' | '예매 예정'>('보유 티켓');
  const [sort, setSort] = useState<'날짜순' | '공연명순'>('날짜순');
  const [clickedCard, setClickedCard] = useState<number | null>(null);
  const [upcomingPage, setUpcomingPage] = useState(1);
  const itemsPerPage = 5;

  // 날짜별 그룹핑
  const grouped = tickets.reduce((acc, t) => {
    if (!acc[t.date]) acc[t.date] = [];
    acc[t.date].push(t);
    return acc;
  }, {} as Record<string, typeof tickets>);
  const dateKeys = Object.keys(grouped);

  // 예매예정 정렬 및 페이지네이션
  const sortedUpcoming = [...allUpcoming].sort((a, b) => {
    if (sort === "날짜순") return a.date.localeCompare(b.date);
    return a.name.localeCompare(b.name);
  });

  const displayedUpcoming = sortedUpcoming.slice(0, upcomingPage * itemsPerPage);
  const hasMoreUpcoming = displayedUpcoming.length < sortedUpcoming.length;

  // 카드 클릭 핸들러
  const handleCardClick = (id: number, isUpcoming: boolean = false) => {
    setClickedCard(id);
    // 0.2초 후 페이지 이동
    setTimeout(() => {
      if (isUpcoming) {
        // 예매 예정 탭에서는 공연 상세 페이지로 이동
        navigate(`/performances/${id}`);
      } else {
        // 보유 티켓 탭에서는 티켓 상세 페이지로 이동
        navigate(`/ticket-detail/${id}`);
      }
    }, 200);
  };

  // 고양이 아이콘 클릭 핸들러 (삭제 확인)
  const handleCatIconClick = (e: React.MouseEvent, itemId: number) => {
    e.stopPropagation(); // 카드 클릭 이벤트 전파 방지
    if (window.confirm('정말로 삭제하시겠습니까?')) {
      console.log('삭제할 아이템 ID:', itemId);
      // 여기에 실제 삭제 로직 구현
      alert('삭제되었습니다.');
    }
  };

  // 티켓 등록 버튼 클릭 핸들러
  const handleRegisterTicket = () => {
    navigate('/register-ticket');
  };

  // 더보기 버튼 클릭 핸들러
  const handleLoadMore = () => {
    setUpcomingPage(prev => prev + 1);
  };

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
      {tab === '보유 티켓' && dateKeys.map(date => (
        <div key={date}>
          <DateTitle>{date}</DateTitle>
          {grouped[date].map(ticket => (
            <TicketCard 
              key={ticket.id} 
              type={ticket.type}
              onClick={() => handleCardClick(ticket.id)}
              style={{ cursor: 'pointer' }}
            >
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
              <TicketTypeBadge type={ticket.type}>{ticket.type}</TicketTypeBadge>
            </TicketCard>
          ))}
        </div>
      ))}
      {tab === '예매 예정' && (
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
          {displayedUpcoming.map(item => (
            <UpcomingCard 
              key={item.id} 
              isClicked={clickedCard === item.id}
              onClick={() => handleCardClick(item.id, true)}
            >
              <UpcomingInfo>
                <UpcomingTitle>이름 : {item.name}</UpcomingTitle>
                <UpcomingCast>캐스트 : {item.cast.join(", ")}</UpcomingCast>
                <UpcomingDate>날짜 : {item.date}</UpcomingDate>
              </UpcomingInfo>
              <CatIcon 
                active={item.isFavorite} 
                onClick={(e) => handleCatIconClick(e, item.id)}
              />
            </UpcomingCard>
          ))}
          {hasMoreUpcoming && (
            <ChevronButton onClick={handleLoadMore}>
              <img src={chevronDown} alt="더보기" />
            </ChevronButton>
          )}
          <CommonButton size="large" variant="secondary" onClick={handleRegisterTicket}>
            티켓 등록
          </CommonButton>
        </>
      )}
    </PageContainer>
  );
};

export default TicketPage;
