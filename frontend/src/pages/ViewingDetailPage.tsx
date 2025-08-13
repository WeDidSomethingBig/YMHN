import styled from "styled-components";
import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import PageContainer from "../components/Layout/PageContainerNav";
import { useAuth } from "../contexts/AuthContext";
import myCalApiClient from "../services/MyCalendarApi";
import type { PerformanceSchedule, ticket } from "../services/MyCalendarApi";

const ViewingTitle = styled.div`
  font-size: 24px;
  font-weight: 600;
  color: #77513a;
  text-align: center;
  margin-bottom: 12px;
  flex-shrink: 0;
`;

// Event Information Section
const EventSection = styled.div`
  padding-left: 20px;
  background: #ffffff;
  flex-shrink: 0;
`;

const EventHeader = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 20px;
`;

const EventPoster = styled.img`
  height: 80px;
  border-radius: 8px;
  object-fit: cover;
`;

const EventInfo = styled.div``;

const EventTitle = styled.div`
  font-size: 20px;
  font-weight: 600;
  color: #77513a;
`;

const EventDateTime = styled.div`
  font-size: 17px;
  font-weight: 400;
  color: #8b6852;
`;

const EventPerformers = styled.div`
  font-size: 14px;
  font-weight: 400;
  color: #8b6852;
`;

// Ticket List Section
const TicketSection = styled.div`
  background: #fffdf7;
  border-top: 1px solid #8b6852;
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const TicketListHeader = styled.div`
  padding: 16px 0px 0px 20px;
`;

const TicketListTitle = styled.div`
  font-size: 18px;
  font-weight: 600;
  color: #8b6852;
`;

const TicketList = styled.div`
  padding: 20px;
  flex: 1;
  overflow-y: auto;
`;

const TicketCard = styled.div<{ type: string }>`
  background: transparent;
  background-image: ${(props) => {
    switch (props.type) {
      case "직접 예매":
        return 'url("/viewing_ticket1.svg")';
      case "양도":
        return 'url("/viewing_ticket3.svg")';
      case "양수":
        return 'url("/viewing_ticket2.svg")';
      default:
        return 'url("/viewing_ticket1.svg")'; // 기본값
    }
  }};
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
  display: flex;
  justify-content: center;
  border-radius: 0 12px 12px 0;
  align-items: center;
  overflow: hidden;
  min-width: 368px;
  min-height: 122px;
  cursor: pointer;
`;

const TicketCardContent = styled.div`
  display: flex;
  min-height: 122px;
  min-width: 368px;
`;

const TicketTypeLabel = styled.div<{ type: string }>`
  position: relative;
  width: 30%;
  min-height: 122px;
  color: #8b6852;
  font-size: 20px;
  font-weight: 600;
  z-index: 1;
`;

const TicketTypeLabelText = styled.div`
  position: absolute;
  text-align: center;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
`;

const TicketInfo = styled.div`
  position: absolute;
  width: 70%;
  height: 100%;
  max-width: 200px;
  left: 50%;
  transform: translateX(-20%);
  padding: 8px 16px 0 0px;
  overflow: hidden;
  z-index: 1;
  line-height: 1.5;
`;

const TicketInfoRow = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 16px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const TicketInfoLabel = styled.span`
  color: #8b6852;
  font-weight: 500;
`;

const TicketInfoValue = styled.span`
  color: #77513a;
  font-weight: 600;
`;

// 초기 티켓 데이터(샘플데이터)
const initialTicketData = [
  {
    id: 1,
    type: "직접 예매",
    seatInfo: "R석 1층 A열 12번",
    reservationNumber: "T00000000",
    bookerName: "이유리",
    phoneLastDigits: "3288",
  },
  {
    id: 2,
    type: "양도",
    seatInfo: "R석 1층 B열 9번",
    reservationNumber: "T00000000",
    bookerName: "이유리",
    phoneLastDigits: "3288",
  },
  {
    id: 3,
    type: "양수",
    seatInfo: "R석 1층 B열 13번",
    reservationNumber: "T00000000",
    bookerName: "이유리",
    phoneLastDigits: "3288",
  },
];

// 컴포넌트에서 사용할 티켓 타입
interface TicketData {
  id: number;
  type: string;
  seatInfo: string;
  reservationNumber: string;
  bookerName: string;
  phoneLastDigits: string;
}

// 컴포넌트에서 사용할 이벤트 데이터 타입
interface EventData {
  performanceTitle: string;
  dateTime: string;
  casts: string;
  poster: string;
}

const ViewingDetailPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { isLoggedIn } = useAuth();
  const [ticketData, setTicketData] = useState<TicketData[]>(initialTicketData);
  const [eventData, setEventData] = useState<EventData>({
    performanceTitle: "와일드 그레이",
    dateTime: "2025.07.23 (수) 20:00",
    casts: "주민진, 김리현, 박준형",
    poster: "/image 22.jpg",
  });
  const [isLoading, setIsLoading] = useState(true);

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

  // API 응답을 컴포넌트에서 사용할 형태로 변환하는 함수
  const transformTicketData = (tickets: ticket[]): TicketData[] => {
    return tickets.map((ticket) => ({
      id: ticket.ticketId,
      type: ticket.ticketType,
      seatInfo: ticket.seat,
      reservationNumber: ticket.code,
      bookerName: ticket.ticketName,
      phoneLastDigits: ticket.phoneTail,
    }));
  };

  const transformEventData = (schedule: PerformanceSchedule): EventData => {
    return {
      performanceTitle: schedule.performanceTitle,
      dateTime: `${schedule.date} ${schedule.time}`,
      casts: schedule.casts,
      poster: schedule.poster || "/image 22.jpg", // API에서 받은 포스터 이미지 사용, 없으면 기본 이미지
    };
  };

  // 티켓 타입을 한글로 변환하는 함수
  const getTicketTypeDisplayName = (type: string): string => {
    switch (type) {
      case "ACCEPT":
        return "양수";
      case "SEND":
        return "양도";
      case "PURCHASE":
        return "직접 예매";
      default:
        return type; // 알 수 없는 타입은 그대로 표시
    }
  };

  // 페이지 로드 시 데이터 가져오기
  useEffect(() => {
    fetchViewingData();
  }, [id]);

  const fetchViewingData = async () => {
    setIsLoading(true);
    try {
      const performanceSchedule = await myCalApiClient.getPerformanceSchedule(
        Number(id)
      );

      // console.log("API 응답 데이터:", performanceSchedule);

      // API에서 받은 실제 데이터로 화면 구성
      if (
        performanceSchedule.tickets &&
        performanceSchedule.tickets.length > 0
      ) {
        setTicketData(transformTicketData(performanceSchedule.tickets));
      }

      setEventData(transformEventData(performanceSchedule));
    } catch (error) {
      console.error("API 요청 오류:", error);
      // 오류 시 기본 데이터 사용
    } finally {
      setIsLoading(false);
    }
  };

  const handleTicketClick = (ticket: TicketData) => {
    navigate("/ticket-detail/" + ticket.id);
  };

  return (
    <PageContainer
      showBackButton={true}
      showUserButton={true}
      onBack={() => navigate(-1)}
      onUserClick={() => navigate("/profile")}
    >
      <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
        <ViewingTitle>관람 일정 상세</ViewingTitle>

        {isLoading ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "200px",
              color: "#8b6852",
              fontSize: "16px",
            }}
          >
            데이터를 불러오는 중...
          </div>
        ) : (
          <>
            {/* Event Information */}
            <EventSection>
              <EventHeader>
                <EventPoster
                  src={eventData.poster}
                  alt={`${eventData.performanceTitle} 포스터`}
                />
                <EventInfo>
                  <EventTitle>{eventData.performanceTitle}</EventTitle>
                  <EventDateTime>{eventData.dateTime}</EventDateTime>
                  <EventPerformers>{eventData.casts}</EventPerformers>
                </EventInfo>
              </EventHeader>
            </EventSection>

            {/* Ticket List */}
            <TicketSection>
              <TicketListHeader>
                <TicketListTitle>티켓 목록</TicketListTitle>
              </TicketListHeader>
              <TicketList>
                {ticketData.map((ticket) => (
                  <TicketCard
                    key={ticket.id}
                    type={ticket.type}
                    onClick={() => handleTicketClick(ticket)}
                  >
                    <TicketCardContent>
                      <TicketTypeLabel type={ticket.type}>
                        <TicketTypeLabelText>
                          {getTicketTypeDisplayName(ticket.type)}
                        </TicketTypeLabelText>
                      </TicketTypeLabel>
                      <TicketInfo>
                        <TicketInfoRow>
                          <TicketInfoLabel>좌석정보</TicketInfoLabel>
                          <TicketInfoValue>{ticket.seatInfo}</TicketInfoValue>
                        </TicketInfoRow>
                        <TicketInfoRow>
                          <TicketInfoLabel>예매번호</TicketInfoLabel>
                          <TicketInfoValue>
                            {ticket.reservationNumber}
                          </TicketInfoValue>
                        </TicketInfoRow>
                        <TicketInfoRow>
                          <TicketInfoLabel>예매자명</TicketInfoLabel>
                          <TicketInfoValue>{ticket.bookerName}</TicketInfoValue>
                        </TicketInfoRow>
                        <TicketInfoRow>
                          <TicketInfoLabel>전화번호 뒷자리</TicketInfoLabel>
                          <TicketInfoValue>
                            {ticket.phoneLastDigits}
                          </TicketInfoValue>
                        </TicketInfoRow>
                      </TicketInfo>
                    </TicketCardContent>
                  </TicketCard>
                ))}
              </TicketList>
            </TicketSection>
          </>
        )}
      </div>
    </PageContainer>
  );
};

export default ViewingDetailPage;
