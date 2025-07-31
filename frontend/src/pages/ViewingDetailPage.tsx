import styled from "styled-components";
import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import PageContainer from "../components/Layout/PageContainer";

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
  width: 80px;
  height: 120px;
  border-radius: 8px;
  object-fit: cover;
`;

const EventInfo = styled.div`
  padding-top: 10px;
`;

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
        return "none";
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

const ViewingDetailPage = () => {
  const navigate = useNavigate();
  const { viewingId } = useParams();

  const [ticketData, setTicketData] = useState(initialTicketData);
  const [eventData, setEventData] = useState({
    title: "와일드 그레이",
    dateTime: "2025.07.23 (수) 20:00",
    performers: "주민진, 김리현, 박준형",
    poster: "/image 22.jpg",
  });

  // 페이지 로드 시 데이터 가져오기
  useEffect(() => {
    fetchViewingData();
  }, [viewingId]);

  const fetchViewingData = async () => {
    // TODO: 데이터 가져오기
    try {
      const response = await fetch(`URL?id=${viewingId}`);

      if (response.ok) {
        const data = await response.json();
        setTicketData(data.tickets || initialTicketData);
        setEventData(
          data.event || {
            title: "와일드 그레이",
            dateTime: "2025.07.23 (수) 20:00",
            performers: "주민진, 김리현, 박준형",
            poster: "/image 22.jpg",
          }
        );
      } else {
        console.error("데이터 가져오기 실패");
        // 실패 시 기본 데이터 사용
      }
    } catch (error) {
      console.error("API 요청 오류:", error);
      // 오류 시 기본 데이터 사용
    }
  };

  const handleTicketClick = (ticket: any) => {
    // 티켓 상세 페이지로 이동
    // console.log(ticket);
    navigate("/ticket-detail/" + ticket.id);
  };

  return (
    <PageContainer
      userName="OOO님"
      hasNotification={false}
      onNotificationClick={() => navigate("/notifications")}
      onInfoManagementClick={() => navigate("/info-edit")}
      onFavoriteWorksClick={() => navigate("/favorite-works")}
    >
      <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
        <ViewingTitle>관람 일정 상세</ViewingTitle>
        {/* Event Information */}
        <EventSection>
          <EventHeader>
            <EventPoster
              src={eventData.poster}
              alt={`${eventData.title} 포스터`}
            />
            <EventInfo>
              <EventTitle>{eventData.title}</EventTitle>
              <EventDateTime>{eventData.dateTime}</EventDateTime>
              <EventPerformers>{eventData.performers}</EventPerformers>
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
                    <TicketTypeLabelText>{ticket.type}</TicketTypeLabelText>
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
      </div>
    </PageContainer>
  );
};

export default ViewingDetailPage;
