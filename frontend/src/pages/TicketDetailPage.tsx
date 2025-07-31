import styled, { css } from 'styled-components';
import HeaderNavigation from '../components/Layout/HeaderNavigation';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import detailTicketGray from '/detail_ticket_gray.svg';
import detailTicketYellow from '/detail_ticket_yellow.svg';
import detailTicketPink from '/detail_ticket_pink.svg';
import ticketButtonYellow from '/ticket_button_yellow.svg';
import ticketButtonGray from '/ticket_button_gray.svg';

// 공통 필드 스타일
const baseFieldStyles = css`
  font-family: 'Pretendard';
  font-weight: 400;
  font-size: 14px;
  color: #886852;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 8px;
  border: 1px solid rgba(139, 104, 82, 0.2);
  min-height: 34px;
  overflow-y: auto;
  word-wrap: break-word;
  padding: 0.32rem 0.15rem 0.15rem 0.50rem;
  max-height: 34px;
  &:focus {
    border-color: #8B6852;
    outline: none;
  }
`;

// 읽기/쓰기 가능한 필드 컴포넌트
const Field = styled.input.attrs<{ readOnly?: boolean }>(props => ({
  as: props.readOnly ? 'div' : 'input',
  readOnly: props.readOnly,
}))<{ readOnly?: boolean }>`
  ${baseFieldStyles};
  cursor: ${({ readOnly }) => (readOnly ? 'default' : 'text')};
  padding: ${({ readOnly }) => (readOnly ? '0.32rem' : '0.16rem')} 0.15rem 0.15rem 0.50rem;
  ${({ readOnly }) => readOnly && `
    &::before {
      content: attr(data-value);
    }
  `}
`;

// textarea용 필드
const FieldTextArea = styled.textarea.attrs<{ readOnly?: boolean }>(props => ({
  as: props.readOnly ? 'div' : 'textarea',
  readOnly: props.readOnly,
}))<{ readOnly?: boolean }>`
  ${baseFieldStyles};
  resize: none;
  max-height: 34px;
  min-height: 34px;
  
  ${({ readOnly }) => readOnly && `
    &::before {
      content: attr(data-value);
    }
  `}
`;

// select용 필드 (읽기 전용 시 disabled)
const FieldSelect = styled.select.attrs<{ readOnly?: boolean }>(props => ({
  disabled: props.readOnly,
}))<{ readOnly?: boolean }>`
  ${baseFieldStyles};
  cursor: pointer;

  option {
    background: rgba(255, 255, 255, 0.9);
    color: #886852;
  }
`;

const TicketContainer = styled.div<{ type: '양도' | '양수' | '직접예매' }>`
  width: 368px;
  height: 670px;
  margin: 2rem auto;
  background: ${({ type }) => {
    switch (type) {
      case '양도': return `url(${detailTicketGray}) no-repeat center/contain`;
      case '양수': return `url(${detailTicketYellow}) no-repeat center/contain`;
      case '직접예매': return `url(${detailTicketPink}) no-repeat center/contain`;
      default: return `url(${detailTicketYellow}) no-repeat center/contain`;
    }
  }};
  display: flex;
  flex-direction: column;
  padding: 2rem;

  @media (max-width: 360px) {
    width: 90%;
    height: 500px;
    padding: 1.5rem;
  }
`;

const TicketHeader = styled.div`
  text-align: center;
  margin-bottom: 1.5rem;
`;

const EventTitle = styled.h2`
  font-family: 'Pretendard';
  font-weight: 700;
  font-size: 20px;
  color: #8B6852;
  margin-bottom: 0.2rem;
`;

const EventDate = styled.div`
  font-family: 'Pretendard';
  font-weight: 500;
  font-size: 16px;
  color: #8B6852;
`;

const EventCast = styled.div`
  font-family: 'Pretendard';
  font-weight: 400;
  font-size: 14px;
  color: #8B6852;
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
  margin-bottom: 0.25rem;;
`;

const Label = styled.label`
  font-family: 'Pretendard';
  font-weight: 600;
  font-size: 14px;
  color: #8B6852;
`;

const ImageButton = styled.button`
  font-family: 'Pretendard';
  font-weight: 500;
  font-size: 14px;
  color: #8B6852;
  width: 100%;
  min-height: 34px;
  padding: 0.32rem 0.15rem 0.15rem 0.50rem;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(139, 104, 82, 0.3);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: left;

  &:hover {
    background: rgba(255, 255, 255, 1);
    border-color: #8B6852;
  }
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 2rem;
`;

const ActionButton = styled.button<{ variant: 'delete' | 'modify' | 'save' }>`
  width: 128px;
  height: 52px;
  background: ${({ variant }) => 
    variant === 'delete' 
      ? `url(${ticketButtonGray}) no-repeat center/contain`
      : `url(${ticketButtonYellow}) no-repeat center/contain`
  };
  border: none;
  cursor: pointer;
  font-family: 'Pretendard';
  font-weight: 700;
  font-size: 20px;
  line-height: 20px;
  color: #8B6852;
  display: flex;
  justify-content: center;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.02);
  }

  &:active {
    transform: scale(0.98);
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
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  font-size: 14px;
  cursor: pointer;
  color: #8B6852;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background-color: rgba(139, 104, 82, 0.1);

  &:hover {
    background-color: rgba(139, 104, 82, 0.2);
  }
`;

const ModalTitle = styled.h3`
  font-family: 'Pretendard';
  font-weight: 600;
  font-size: 18px;
  color: #8B6852;
  text-align: center;
  margin-bottom: 1rem;
`;

const ModalImage = styled.img`
  width: 100%;
  height: auto;
  object-fit: contain;
  border-radius: 8px;
`;

// 샘플 데이터 - 실제 티켓 데이터와 매칭
const getTicketData = (id: string) => {
  const ticketId = parseInt(id);
  
  // 실제 티켓 데이터에서 찾기
  const tickets = [
    {
      id: 1,
      type: '양수' as const,
      eventTitle: '마하고니',
      eventDate: '2025년 7월 12일 (토)',
      eventCast: '이아름솔, 홍나현, 김한결',
      seatInfo: 'R석 1층 B열 9번',
      reservationNumber: '1000000000',
      reservatorName: '이유리',
      phoneLastDigits: '1401',
      discountType: '재관람 할인',
      notes: '',
      hasImage: true
    },
    {
      id: 2,
      type: '양도' as const,
      eventTitle: '마하고니',
      eventDate: '2025년 7월 12일 (토)',
      eventCast: '이아름솔, 홍나현, 김한결',
      seatInfo: 'R석 1층 B열 9번',
      reservationNumber: '1000000000',
      reservatorName: '이유리',
      phoneLastDigits: '1401',
      discountType: '재관람 할인',
      notes: '',
      hasImage: true
    },
    {
      id: 3,
      type: '직접예매' as const,
      eventTitle: '마하고니',
      eventDate: '2025년 7월 13일 (일)',
      eventCast: '이아름솔, 홍나현, 김한결',
      seatInfo: 'R석 1층 B열 9번',
      reservationNumber: '1000000000',
      reservatorName: '이유리',
      phoneLastDigits: '1401',
      discountType: '재관람 할인',
      notes: '',
      hasImage: true
    }
  ];
  
  return tickets.find(ticket => ticket.id === ticketId) || tickets[0];
};

const TicketDetailPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(() => getTicketData(id || '1'));
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);

  const handleDelete = () => {
    console.log('티켓 삭제');
    navigate('/ticket');
  };

  const handleModify = () => setIsEditing(true);

  const handleSave = () => {
    console.log('티켓 저장', formData);
    setIsEditing(false);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleImageClick = () => setIsImageModalOpen(true);
  const handleCloseModal = () => setIsImageModalOpen(false);

  return (
    <>  
      <HeaderNavigation />
      <TicketContainer type={formData.type}>
        <TicketHeader>
          <EventTitle>{formData.eventTitle}</EventTitle>
          <EventDate>{formData.eventDate}</EventDate>
          <EventCast>{formData.eventCast}</EventCast>
        </TicketHeader>

        <TicketContent>
          <TicketForm>
            <InfoField>
              <Label>좌석 정보</Label>
              <Field
                readOnly={!isEditing}
                value={formData.seatInfo}
                data-value={formData.seatInfo}
                onChange={e => handleInputChange('seatInfo', e.target.value)}
                placeholder={isEditing ? '좌석 정보를 입력하세요.' : ''}
              />
            </InfoField>
            <InfoField>
              <Label>예매 번호</Label>
              <Field
                readOnly={!isEditing}
                value={formData.reservationNumber}
                data-value={formData.reservationNumber}
                onChange={e => handleInputChange('reservationNumber', e.target.value)}
                placeholder={isEditing ? '예매 번호를 입력하세요.' : ''}
              />
            </InfoField>
            <InfoField>
              <Label>예매자 명</Label>
              <Field
                readOnly={!isEditing}
                value={formData.reservatorName}
                data-value={formData.reservatorName}
                onChange={e => handleInputChange('reservatorName', e.target.value)}
                placeholder={isEditing ? '예매자명을 입력하세요.' : ''}
              />
            </InfoField>
            <InfoField>
              <Label>전화번호 뒷자리</Label>
              <Field
                readOnly={!isEditing}
                value={formData.phoneLastDigits}
                data-value={formData.phoneLastDigits}
                onChange={e => handleInputChange('phoneLastDigits', e.target.value)}
                placeholder={isEditing ? '뒷자리를 입력하세요.' : ''}
              />
            </InfoField>
            
            <InfoField>
              <Label>할인권종</Label>
              <Field
                readOnly={!isEditing}
                value={formData.discountType}
                data-value={formData.discountType}
                onChange={e => handleInputChange('discountType', e.target.value)}
                placeholder={isEditing ? '할인권종을 입력하세요.' : ''}
              />
            </InfoField>

            <InfoField>
              <Label>티켓 유형</Label>
              <FieldSelect
                readOnly={!isEditing}
                value={formData.type}
                onChange={e => handleInputChange('type', e.target.value)}
              >
                <option value="직접예매">직접예매</option>
                <option value="양수">양수</option>
                <option value="양도">양도</option>
              </FieldSelect>
            </InfoField>

            <InfoField>
              <Label>예매 이미지</Label>
              <ImageButton onClick={handleImageClick}>이미지 보기</ImageButton>
            </InfoField>

            <InfoField>
              <Label>비고</Label>
              <Field
                readOnly={!isEditing}
                value={formData.notes}
                data-value={formData.notes}
                onChange={e => handleInputChange('notes', e.target.value)}
                placeholder={isEditing ? '비고를 입력하세요.' : ''}
              />
            </InfoField>
          </TicketForm>
        </TicketContent>
      </TicketContainer>

      <ActionButtons>
        {isEditing ? (
          <ActionButton variant="save" onClick={handleSave}>저장</ActionButton>
        ) : (
          <>  
            <ActionButton variant="delete" onClick={handleDelete}>삭제</ActionButton>
            <ActionButton variant="modify" onClick={handleModify}>수정</ActionButton>
          </>
        )}
      </ActionButtons>

      {isImageModalOpen && (
        <ModalOverlay onClick={handleCloseModal}>
          <ModalContent onClick={e => e.stopPropagation()}>
            <CloseButton onClick={handleCloseModal}>×</CloseButton>
            <ModalTitle>예매 이미지</ModalTitle>
            <ModalImage src="/Booking_statement.jpg" alt="예매 이미지" />
          </ModalContent>
        </ModalOverlay>
      )}
    </>
  );
};

export default TicketDetailPage;
