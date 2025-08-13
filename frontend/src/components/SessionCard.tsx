import styled from "styled-components";
import likeImg from "../assets/likeImg.svg";
import ownedTicket from "../assets/ownedTicket.svg";
import unownedTicket from "../assets/unownedTicket.svg";

export type SessionStatus = "liked" | "owned" | "normal";

interface SessionCardProps {
  time: string;
  cast: string;
  status: SessionStatus;
  isSelected?: boolean;
  sessionId?: number;
  onSessionClick?: (sessionId: number, currentStatus: SessionStatus) => void;
  selectedActor?: string;
}

const Card = styled.div<{ status: SessionStatus; isSelected?: boolean }>`
  background: ${(props) => {
    if (props.status === "liked") return "#FFF4F5";
    if (props.status === "owned") return "#FFFAEB";
    return "#FFFFFF";
  }};
  border: ${(props) => {
    if (props.status === "liked") return "1px solid #EC5655";
    if (props.status === "owned") return "1px solid #8B6852";
    return "1px solid #8B6852";
  }};
  box-shadow: 0 2px 4px rgba(139, 104, 82, 0.15);
  border-radius: 15px;
  padding: 16px 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 8px rgba(139, 104, 82, 0.2);
  }
`;

const Icon = styled.img`
  width: 24px;
  height: 24px;
  flex-shrink: 0;
`;

const Content = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const Time = styled.div`
  font-size: 16px;
  font-weight: 700;
  color: #8b6852;
`;

const Cast = styled.div`
  font-size: 14px;
  color: #8b6852;
  font-weight: 500;
`;

const CastText = styled.span<{ isHighlighted: boolean }>`
  color: ${(props) => (props.isHighlighted ? "#ec8501" : "#8b6852")};
  font-weight: ${(props) => (props.isHighlighted ? "700" : "500")};
`;

const SessionCard: React.FC<SessionCardProps> = ({
  time,
  cast,
  status,
  isSelected = false,
  sessionId,
  onSessionClick,
  selectedActor,
}) => {
  const getIcon = () => {
    switch (status) {
      case "liked":
        return "/likeImg.svg";
      case "owned":
        return "/ownedTicket.svg";
      case "normal":
        return "/unownedTicket.svg";
      default:
        return "/unownedTicket.svg";
    }
  };

  const handleClick = () => {
    if (sessionId && onSessionClick) {
      onSessionClick(sessionId, status);
    }
  };

  // cast 문자열을 파싱하여 배우별로 분리하고 하이라이트 처리
  const renderCast = () => {
    if (!selectedActor || !cast) {
      return <Cast>{cast}</Cast>;
    }

    const actors = cast.split(",").map((actor) => actor.trim());

    return (
      <Cast>
        {actors.map((actor, index) => (
          <CastText key={index} isHighlighted={actor === selectedActor}>
            {actor}
            {index < actors.length - 1 ? ", " : ""}
          </CastText>
        ))}
      </Cast>
    );
  };

  return (
    <Card status={status} isSelected={isSelected} onClick={handleClick}>
      <Icon src={getIcon()} alt={status} />
      <Content>
        <Time>{time}</Time>
        {renderCast()}
      </Content>
    </Card>
  );
};

export default SessionCard;
