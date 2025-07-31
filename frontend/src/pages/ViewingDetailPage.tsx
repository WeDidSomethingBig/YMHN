import styled from "styled-components";
import React from "react";
import { useNavigate } from "react-router-dom";
import PageContainer from "../components/Layout/PageContainer";

// Event Information Section
const EventSection = styled.div`
  padding: 20px;
  background: #ffffff;
`;

const EventHeader = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 20px;
`;

const EventPoster = styled.div`
  width: 80px;
  height: 120px;
  background: #4a4a4a;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 12px;
`;

const EventInfo = styled.div`
  flex: 1;
`;

const EventTitle = styled.h1`
  font-size: 24px;
  font-weight: 700;
  color: #333;
  margin: 0 0 8px 0;
`;

const EventDateTime = styled.div`
  font-size: 16px;
  color: #666;
  margin-bottom: 8px;
`;

const EventPerformers = styled.div`
  font-size: 14px;
  color: #666;
`;

// Ticket List Section
const TicketSection = styled.div`
  background: #ffffff;
  border-top: 1px solid #e0e0e0;
`;

const TicketListHeader = styled.div`
  padding: 16px 20px;
  border-bottom: 1px solid #e0e0e0;
`;

const TicketListTitle = styled.h2`
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
`;

const TicketList = styled.div`
  padding: 20px;
`;

const TicketCard = styled.div<{ type: string }>`
  background: ${(props) => {
    switch (props.type) {
      case "직접 예매":
        return "#FFE5E5";
      case "양도":
        return "#F5F5F5";
      case "양수":
        return "#FFF8E1";
      default:
        return "#ffffff";
    }
  }};
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
  position: relative;
  border-left: 4px solid
    ${(props) => {
      switch (props.type) {
        case "직접 예매":
          return "#FF6B6B";
        case "양도":
          return "#8B8B8B";
        case "양수":
          return "#FFCA08";
        default:
          return "#e0e0e0";
      }
    }};

  &::before {
    content: "";
    position: absolute;
    left: -2px;
    top: 0;
    bottom: 0;
    width: 4px;
    background: ${(props) => {
      switch (props.type) {
        case "직접 예매":
          return "#FF6B6B";
        case "양도":
          return "#8B8B8B";
        case "양수":
          return "#FFCA08";
        default:
          return "#e0e0e0";
      }
    }};
    border-radius: 2px;
  }
`;

const TicketTypeLabel = styled.div<{ type: string }>`
  position: absolute;
  left: -8px;
  top: 50%;
  transform: translateY(-50%);
  background: ${(props) => {
    switch (props.type) {
      case "직접 예매":
        return "#FF6B6B";
      case "양도":
        return "#8B8B8B";
      case "양수":
        return "#FFCA08";
      default:
        return "#e0e0e0";
    }
  }};
  color: white;
  font-size: 12px;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 4px;
  writing-mode: vertical-rl;
  text-orientation: mixed;
`;

const TicketInfo = styled.div`
  margin-left: 20px;
`;

const TicketInfoRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 14px;
`;

const TicketInfoLabel = styled.span`
  color: #666;
  font-weight: 500;
`;

const TicketInfoValue = styled.span`
  color: #333;
  font-weight: 600;
`;

// Sample ticket data
const ticketData = [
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

  return (
    <PageContainer
      userName="OOO님"
      hasNotification={false}
      onNotificationClick={() => navigate("/notifications")}
      onInfoManagementClick={() => navigate("/info-edit")}
      onFavoriteWorksClick={() => navigate("/favorite-works")}
    >
      {/* Event Information */}
      <EventSection>
        <EventHeader>
          <EventPoster>
            <div>WILD</div>
            <div>GREY</div>
          </EventPoster>
          <EventInfo>
            <EventTitle>와일드 그레이</EventTitle>
            <EventDateTime>2025.07.23 (수) 20:00</EventDateTime>
            <EventPerformers>주민진, 김리현, 박준형</EventPerformers>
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
            <TicketCard key={ticket.id} type={ticket.type}>
              <TicketTypeLabel type={ticket.type}>
                {ticket.type}
              </TicketTypeLabel>
              <TicketInfo>
                <TicketInfoRow>
                  <TicketInfoLabel>좌석정보</TicketInfoLabel>
                  <TicketInfoValue>{ticket.seatInfo}</TicketInfoValue>
                </TicketInfoRow>
                <TicketInfoRow>
                  <TicketInfoLabel>예매번호</TicketInfoLabel>
                  <TicketInfoValue>{ticket.reservationNumber}</TicketInfoValue>
                </TicketInfoRow>
                <TicketInfoRow>
                  <TicketInfoLabel>예매자명</TicketInfoLabel>
                  <TicketInfoValue>{ticket.bookerName}</TicketInfoValue>
                </TicketInfoRow>
                <TicketInfoRow>
                  <TicketInfoLabel>전화번호 뒷자리</TicketInfoLabel>
                  <TicketInfoValue>{ticket.phoneLastDigits}</TicketInfoValue>
                </TicketInfoRow>
              </TicketInfo>
            </TicketCard>
          ))}
        </TicketList>
      </TicketSection>
    </PageContainer>
  );
};

export default ViewingDetailPage;
