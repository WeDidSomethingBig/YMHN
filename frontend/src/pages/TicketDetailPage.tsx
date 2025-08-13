import styled, { css } from "styled-components";
import HeaderNavigation from "../components/Layout/HeaderNavigation";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import {
  getTicketDetail,
  updateTicket,
  deleteTicket,
} from "../services/ticketApi";
import Modal from "../components/Modal";
import detailTicketGray from "/detail_ticket_gray.svg";
import detailTicketYellow from "/detail_ticket_yellow.svg";
import detailTicketPink from "/detail_ticket_pink.svg";
import ticketButtonYellow from "/ticket_button_yellow.svg";
import ticketButtonGray from "/ticket_button_gray.svg";

// 공통 필드 스타일
const baseFieldStyles = css`
  font-family: "Pretendard";
  font-weight: 400;
  font-size: 14px;
  color: #886852;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 8px;
  border: 1px solid rgba(139, 104, 82, 0.2);
  min-height: 34px;
  overflow-y: auto;
  word-wrap: break-word;
  padding: 0.32rem 0.15rem 0.15rem 0.5rem;
  max-height: 34px;
  &:focus {
    border-color: #8b6852;
    outline: none;
  }
`;

// 읽기/쓰기 가능한 필드 컴포넌트
const Field = styled.input.attrs<{ readOnly?: boolean }>((props) => ({
  as: props.readOnly ? "div" : "input",
  readOnly: props.readOnly,
}))<{ readOnly?: boolean }>`
  ${baseFieldStyles};
  cursor: ${({ readOnly }) => (readOnly ? "default" : "text")};
  padding: ${({ readOnly }) => (readOnly ? "0.32rem" : "0.16rem")} 0.15rem
    0.15rem 0.5rem;
  ${({ readOnly }) =>
    readOnly &&
    `
    &::before {
      content: attr(data-value);
    }
  `}
`;

// textarea용 필드
const FieldTextArea = styled.textarea.attrs<{ readOnly?: boolean }>(
  (props) => ({
    as: props.readOnly ? "div" : "textarea",
    readOnly: props.readOnly,
  })
)<{ readOnly?: boolean }>`
  ${baseFieldStyles};
  resize: none;
  max-height: 34px;
  min-height: 34px;

  ${({ readOnly }) =>
    readOnly &&
    `
    &::before {
      content: attr(data-value);
    }
  `}
`;

// select용 필드 (읽기 전용 시 disabled)
const FieldSelect = styled.select.attrs<{ readOnly?: boolean }>((props) => ({
  disabled: props.readOnly,
}))<{ readOnly?: boolean }>`
  ${baseFieldStyles};
  cursor: pointer;

  option {
    background: rgba(255, 255, 255, 0.9);
    color: #886852;
  }
`;

const TicketContainer = styled.div<{ type: "양도" | "양수" | "직접 예매" }>`
  width: 368px;
  height: 670px;
  margin: 2rem auto;
  background: ${({ type }) => {
    switch (type) {
      case "양도":
        return `url(${detailTicketGray}) no-repeat center/contain`;
      case "양수":
        return `url(${detailTicketYellow}) no-repeat center/contain`;
      case "직접 예매":
        return `url(${detailTicketPink}) no-repeat center/contain`;
      default:
        return `url(${detailTicketYellow}) no-repeat center/contain`;
    }
  }};
  display: flex;
  flex-direction: column;
  padding: 2rem;
`;

const TicketHeader = styled.div`
  text-align: center;
  margin-bottom: 1.5rem;
`;

const EventTitle = styled.h2`
  font-family: "Pretendard";
  font-weight: 700;
  font-size: 20px;
  color: #8b6852;
  margin-bottom: 0.2rem;
`;

const EventDate = styled.div`
  font-family: "Pretendard";
  font-weight: 500;
  font-size: 16px;
  color: #8b6852;
`;

const EventCast = styled.div`
  font-family: "Pretendard";
  font-weight: 400;
  font-size: 14px;
  color: #8b6852;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
`;

const TicketContent = styled.div`
  display: flex;
  flex-direction: column;
`;

const TicketForm = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const InfoField = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 0.25rem;
`;

const Label = styled.label`
  font-family: "Pretendard";
  font-weight: 600;
  font-size: 14px;
  color: #8b6852;
`;

const ImageButton = styled.button`
  font-family: "Pretendard";
  font-weight: 500;
  font-size: 14px;
  color: #8b6852;
  width: 100%;
  min-height: 34px;
  padding: 0.32rem 0.15rem 0.15rem 0.5rem;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(139, 104, 82, 0.3);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: left;

  &:hover {
    background: rgba(255, 255, 255, 1);
    border-color: #8b6852;
  }
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 2rem;
`;

const ActionButton = styled.button<{ variant: "delete" | "modify" | "save" }>`
  width: 128px;
  height: 52px;
  background: ${({ variant }) =>
    variant === "delete"
      ? `url(${ticketButtonGray}) no-repeat center/contain`
      : `url(${ticketButtonYellow}) no-repeat center/contain`};
  border: none;
  cursor: pointer;
  font-family: "Pretendard";
  font-weight: 700;
  font-size: 20px;
  line-height: 20px;
  color: #8b6852;
  display: flex;
  justify-content: center;
  transition: transform 0.2s ease;

  &:hover:not(:disabled) {
    transform: scale(1.02);
  }

  &:active:not(:disabled) {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: white;
  border-radius: 12px;
  padding: 2rem;
  max-width: 55%;
  max-height: 60%;
  overflow: auto;
  position: relative;
  min-width: 300px;
  min-height: 400px;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 0.7rem;
  right: 0.6rem;
  background: none;
  border: none;
  font-size: 23px;
  cursor: pointer;
  color: #8b6852;
  width: 30px;
  height: 30px;
  border-radius: 50%;
`;

const ModalTitle = styled.h3`
  font-family: "Pretendard";
  font-weight: 600;
  font-size: 18px;
  color: #8b6852;
  text-align: center;
  margin-bottom: 1rem;
`;

const ModalImage = styled.img`
  width: 100%;
  height: auto;
  object-fit: contain;
  border-radius: 8px;
`;

// API 응답 데이터 타입
interface TicketDetailData {
  ticketId: number;
  seat: string;
  code: string;
  name: string;
  phoneTail: string;
  discountType: string;
  ticketType: string;
  receiptImg: string;
  note: string;
  session: {
    sessionId: number;
    poster: string;
    name: string;
    actorList: string;
    datetime: string;
  };
}

// 티켓 타입 변환 유틸리티 함수
const convertTicketTypeToString = (type: number): string => {
  switch (type) {
    case 0:
      return "직접 예매";
    case 1:
      return "양도";
    case 2:
      return "양수";
    default:
      return "직접 예매";
  }
};

const convertTicketTypeToNumber = (type: string): number => {
  switch (type) {
    case "직접 예매":
      return 0;
    case "양도":
      return 1;
    case "양수":
      return 2;
    default:
      return 0;
  }
};

const TicketDetailPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { isLoggedIn } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [ticketData, setTicketData] = useState<TicketDetailData | null>(null);
  const [originalTicketData, setOriginalTicketData] =
    useState<TicketDetailData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // 삭제 확인 Modal 상태 관리
  const [deleteModalConfig, setDeleteModalConfig] = useState<{
    isOpen: boolean;
  }>({
    isOpen: false
  });

  // 성공 Modal 상태 관리
  const [successModalConfig, setSuccessModalConfig] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
  }>({
    isOpen: false,
    title: '',
    message: ''
  });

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

  // API에서 티켓 상세 데이터 가져오기
  useEffect(() => {
    const fetchTicketDetail = async () => {
      if (!id) return;

      setLoading(true);
      setError(null);

      try {
        const response = await getTicketDetail(parseInt(id));
        // API에서 받아온 데이터에서 티켓 타입이 숫자인 경우 문자열로 변환
        const processedData = {
          ...response.result,
          ticketType:
            typeof response.result.ticketType === "number"
              ? convertTicketTypeToString(response.result.ticketType)
              : response.result.ticketType,
        };
        setTicketData(processedData);
        setOriginalTicketData(processedData); // 원본 데이터 저장
      } catch (error: any) {
        // 401, 403 에러(인증/권한 필요)인 경우 로그인 페이지로 리다이렉트
        if (
          error.status === 401 ||
          error.status === 403 ||
          error.message === "AccessToken이 없습니다."
        ) {
          window.location.href = "https://ymhn.site/login";
          return;
        }

        setError("티켓 상세 정보를 불러오는데 실패했습니다.");
      } finally {
        setLoading(false);
      }
    };

    fetchTicketDetail();
  }, [id]);

  const handleDelete = () => {
    if (!ticketData) return;
    
    // 삭제 확인 Modal 열기
    setDeleteModalConfig({ isOpen: true });
  };

  // 티켓 삭제 실행 함수
  const handleDeleteConfirm = async () => {
    if (!ticketData) return;

    try {
      await deleteTicket(ticketData.ticketId);
      setDeleteModalConfig({ isOpen: false });
      
      // 성공 Modal 표시 후 페이지 이동
      setSuccessModalConfig({
        isOpen: true,
        title: '삭제 완료',
        message: '티켓이 삭제되었습니다.'
      });
      
      navigate("/tickets");
    } catch (error: any) {
      // 401, 403 에러(인증/권한 필요)인 경우 로그인 페이지로 리다이렉트
      if (
        error.status === 401 ||
        error.status === 403 ||
        error.message === "AccessToken이 없습니다."
      ) {
        window.location.href = "https://ymhn.site/login";
        return;
      }
      setError("티켓 삭제에 실패했습니다.");
      setDeleteModalConfig({ isOpen: false });
    }
  };

  // 삭제 Modal 닫기 함수
  const closeDeleteModal = () => {
    setDeleteModalConfig({ isOpen: false });
  };

  const handleModify = () => {
    setIsEditing(true);
  };

  const handleSave = async () => {
    if (!ticketData || !originalTicketData) return;

    setIsSaving(true);

    try {
      // 변경된 필드만 찾아서 업데이트 요청
      const updateData: any = {};

      if (ticketData.seat !== originalTicketData.seat)
        updateData.seat = ticketData.seat;
      if (ticketData.code !== originalTicketData.code)
        updateData.code = ticketData.code;
      if (ticketData.name !== originalTicketData.name)
        updateData.name = ticketData.name;
      if (ticketData.phoneTail !== originalTicketData.phoneTail)
        updateData.phoneTail = ticketData.phoneTail;
      if (ticketData.discountType !== originalTicketData.discountType)
        updateData.discountType = ticketData.discountType;
      if (ticketData.ticketType !== originalTicketData.ticketType) {
        updateData.ticketType = ticketData.ticketType;
      }
      if (ticketData.note !== originalTicketData.note)
        updateData.note = ticketData.note;

      // 변경된 데이터가 있는 경우에만 API 호출
      if (Object.keys(updateData).length > 0) {
        await updateTicket(ticketData.ticketId, updateData);

        // 수정 성공 후 최신 데이터 다시 조회
        const response = await getTicketDetail(ticketData.ticketId);
        // API에서 받아온 데이터에서 티켓 타입이 숫자인 경우 문자열로 변환
        const processedData = {
          ...response.result,
          ticketType:
            typeof response.result.ticketType === "number"
              ? convertTicketTypeToString(response.result.ticketType)
              : response.result.ticketType,
        };
        setTicketData(processedData);
        setOriginalTicketData(processedData);
      } else {
      }

      setIsEditing(false);
    } catch (error: any) {
      // 401, 403 에러(인증/권한 필요)인 경우 로그인 페이지로 리다이렉트
      if (
        error.status === 401 ||
        error.status === 403 ||
        error.message === "AccessToken이 없습니다."
      ) {
        window.location.href = "https://ymhn.site/login";
        return;
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    // 원본 데이터로 되돌리기
    if (originalTicketData) {
      setTicketData(originalTicketData);
    }
    setIsEditing(false);
  };

  const handleInputChange = (field: string, value: string) => {
    if (!ticketData) return;
    setTicketData((prev) => (prev ? { ...prev, [field]: value } : null));
  };

  const handleImageClick = () => {
    if (ticketData?.receiptImg) {
      setIsImageModalOpen(true);
    } else {
    }
  };
  const handleCloseModal = () => setIsImageModalOpen(false);

  // 로딩 중이거나 에러가 있거나 데이터가 없으면 처리
  if (loading) {
    return (
      <>
        <HeaderNavigation />
        <div style={{ textAlign: "center", padding: "2rem", color: "#8B6852" }}>
          로딩 중...
        </div>
      </>
    );
  }

  if (error || !ticketData) {
    return (
      <>
        <HeaderNavigation />
        <div style={{ textAlign: "center", padding: "2rem", color: "#DC3545" }}>
          {error || "티켓 정보를 찾을 수 없습니다."}
        </div>
      </>
    );
  }

  return (
    <>
      <HeaderNavigation />
      <TicketContainer
        type={ticketData.ticketType as "양도" | "양수" | "직접 예매"}
      >
        <TicketHeader>
          <EventTitle>{ticketData.session.name}</EventTitle>
          <EventDate>{ticketData.session.datetime}</EventDate>
          <EventCast>{ticketData.session.actorList}</EventCast>
        </TicketHeader>

        <TicketContent>
          <TicketForm>
            <InfoField>
              <Label>좌석 정보</Label>
              <Field
                readOnly={!isEditing}
                value={ticketData.seat}
                data-value={ticketData.seat}
                onChange={(e) => handleInputChange("seat", e.target.value)}
                placeholder={isEditing ? "좌석 정보를 입력하세요." : ""}
              />
            </InfoField>
            <InfoField>
              <Label>예매 번호</Label>
              <Field
                readOnly={!isEditing}
                value={ticketData.code}
                data-value={ticketData.code}
                onChange={(e) => handleInputChange("code", e.target.value)}
                placeholder={isEditing ? "예매 번호를 입력하세요." : ""}
              />
            </InfoField>
            <InfoField>
              <Label>예매자 명</Label>
              <Field
                readOnly={!isEditing}
                value={ticketData.name}
                data-value={ticketData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                placeholder={isEditing ? "예매자명을 입력하세요." : ""}
              />
            </InfoField>
            <InfoField>
              <Label>전화번호 뒷자리</Label>
              <Field
                readOnly={!isEditing}
                value={ticketData.phoneTail}
                data-value={ticketData.phoneTail}
                onChange={(e) => handleInputChange("phoneTail", e.target.value)}
                placeholder={isEditing ? "뒷자리를 입력하세요." : ""}
              />
            </InfoField>

            <InfoField>
              <Label>할인권종</Label>
              <Field
                readOnly={!isEditing}
                value={ticketData.discountType}
                data-value={ticketData.discountType}
                onChange={(e) =>
                  handleInputChange("discountType", e.target.value)
                }
                placeholder={isEditing ? "할인권종을 입력하세요." : ""}
              />
            </InfoField>

            <InfoField>
              <Label>티켓 유형</Label>
              <FieldSelect
                readOnly={!isEditing}
                value={ticketData.ticketType}
                onChange={(e) =>
                  handleInputChange("ticketType", e.target.value)
                }
              >
                <option value="직접 예매">직접 예매</option>
                <option value="양수">양수</option>
                <option value="양도">양도</option>
              </FieldSelect>
            </InfoField>

            <InfoField>
              <Label>예매 이미지</Label>
              <ImageButton onClick={handleImageClick}>
                {ticketData.receiptImg ? "이미지 보기" : "이미지 없음"}
              </ImageButton>
            </InfoField>

            <InfoField>
              <Label>비고</Label>
              <Field
                readOnly={!isEditing}
                value={ticketData.note}
                data-value={ticketData.note}
                onChange={(e) => handleInputChange("note", e.target.value)}
                placeholder={isEditing ? "비고를 입력하세요." : ""}
              />
            </InfoField>
          </TicketForm>
        </TicketContent>
      </TicketContainer>

      <ActionButtons>
        {isEditing ? (
          <>
            <ActionButton
              variant="save"
              onClick={handleSave}
              disabled={isSaving}
            >
              {isSaving ? "저장" : "저장"}
            </ActionButton>
            <ActionButton
              variant="delete"
              onClick={handleCancel}
              disabled={isSaving}
            >
              취소
            </ActionButton>
          </>
        ) : (
          <>
            <ActionButton variant="delete" onClick={handleDelete}>
              삭제
            </ActionButton>
            <ActionButton variant="modify" onClick={handleModify}>
              수정
            </ActionButton>
          </>
        )}
      </ActionButtons>

      {isImageModalOpen && ticketData?.receiptImg && (
        <ModalOverlay onClick={handleCloseModal}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <CloseButton onClick={handleCloseModal}>×</CloseButton>
            <ModalTitle>예매 이미지</ModalTitle>
            <ModalImage
              src={
                ticketData.receiptImg.startsWith("http")
                  ? ticketData.receiptImg
                  : `http://i13a308.p.ssafy.io:8000/images/${ticketData.receiptImg}`
              }
              alt="예매 이미지"
              onError={(e) => {
                e.currentTarget.src = "/Booking_statement.jpg"; // 기본 이미지로 대체
              }}
            />
          </ModalContent>
        </ModalOverlay>
      )}

      {/* 삭제 확인 Modal 컴포넌트 */}
      <Modal
        isOpen={deleteModalConfig.isOpen}
        onClose={closeDeleteModal}
        title="티켓 삭제"
        message="티켓을 삭제하시겠습니까?"
        type="warning"
        showConfirm={true}
        onConfirm={handleDeleteConfirm}
        confirmText="삭제"
        cancelText="취소"
      />

      {/* 성공 Modal 컴포넌트 */}
      <Modal
        isOpen={successModalConfig.isOpen}
        onClose={() => setSuccessModalConfig({ isOpen: false, title: '', message: '' })}
        title={successModalConfig.title}
        message={successModalConfig.message}
        type="success"
      />
    </>
  );
};

export default TicketDetailPage;
