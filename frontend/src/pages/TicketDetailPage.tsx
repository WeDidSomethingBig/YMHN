import styled from 'styled-components';
import PageContainer from '../components/Layout/PageContainer';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import detailTicketGray from '/detail_ticket_gray.svg';
import detailTicketYellow from '/detail_ticket_yellow.svg';
import detailTicketPink from '/detail_ticket_pink.svg';



const TicketContainer = styled.div<{ type: '양도' | '양수' | '직접예매' }>`
  width: 368px;
  height: 600px;
  margin: 2rem auto;
  background: ${({ type }) => {
    switch (type) {
      case '양도':
        return `url(${detailTicketGray}) no-repeat center/contain`;
      case '양수':
        return `url(${detailTicketYellow}) no-repeat center/contain`;
      case '직접예매':
        return `url(${detailTicketPink}) no-repeat center/contain`;
      default:
        return `url(${detailTicketYellow}) no-repeat center/contain`;
    }
  }};
  position: relative;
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
  margin-bottom: 2rem;
`;

const EventTitle = styled.h2`
  font-family: 'Pretendard';
  font-weight: 700;
  font-size: 20px;
  color: #8B6852;
  margin-bottom: 0.5rem;
`;

const EventDate = styled.div`
  font-family: 'Pretendard';
  font-weight: 500;
  font-size: 16px;
  color: #8B6852;
  margin-bottom: 0.5rem;
`;

const EventCast = styled.div`
  font-family: 'Pretendard';
  font-weight: 400;
  font-size: 14px;
  color: #8B6852;
`;

const TicketContent = styled.div`
  flex: 1;
  display: flex;
  gap: 1rem;
`;

const TicketLeft = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const TicketRight = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const InfoField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const Label = styled.label`
  font-family: 'Pretendard';
  font-weight: 600;
  font-size: 14px;
  color: #8B6852;
`;

const Value = styled.div`
  font-family: 'Pretendard';
  font-weight: 400;
  font-size: 14px;
  color: #8B6852;
  padding: 0.5rem;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 8px;
  border: 1px solid rgba(139, 104, 82, 0.2);
`;

const Input = styled.input`
  font-family: 'Pretendard';
  font-weight: 400;
  font-size: 14px;
  color: #8B6852;
  padding: 0.5rem;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 8px;
  border: 1px solid rgba(139, 104, 82, 0.2);
  outline: none;

  &:focus {
    border-color: #8B6852;
  }
`;

const TextArea = styled.textarea`
  font-family: 'Pretendard';
  font-weight: 400;
  font-size: 14px;
  color: #8B6852;
  padding: 0.5rem;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 8px;
  border: 1px solid rgba(139, 104, 82, 0.2);
  outline: none;
  resize: vertical;
  min-height: 60px;

  &:focus {
    border-color: #8B6852;
  }
`;

const ImageButton = styled.button`
  font-family: 'Pretendard';
  font-weight: 500;
  font-size: 14px;
  color: #8B6852;
  padding: 0.5rem 1rem;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(139, 104, 82, 0.3);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;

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
  font-family: 'Pretendard';
  font-weight: 600;
  font-size: 16px;
  padding: 0.75rem 2rem;
  border: 2px dashed ${({ variant }) => 
    variant === 'delete' ? '#BCA89B' : '#8B6852'
  };
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  background: ${({ variant }) => {
    switch (variant) {
      case 'delete':
        return 'transparent';
      case 'modify':
      case 'save':
        return '#FEECAA';
      default:
        return 'transparent';
    }
  }};
  color: ${({ variant }) => 
    variant === 'delete' ? '#BCA89B' : '#8B6852'
  };

  &:hover {
    transform: scale(1.02);
  }

  &:active {
    transform: scale(0.98);
  }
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



  const handleDelete = () => {
    // 삭제 로직
    console.log('티켓 삭제');
    navigate('/ticket');
  };

  const handleModify = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    // 저장 로직
    console.log('티켓 저장', formData);
    setIsEditing(false);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev: any) => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <PageContainer>
      <TicketContainer type={formData.type}>
        <TicketHeader>
          <EventTitle>{formData.eventTitle}</EventTitle>
          <EventDate>{formData.eventDate}</EventDate>
          <EventCast>{formData.eventCast}</EventCast>
        </TicketHeader>

        <TicketContent>
          <TicketLeft>
            <InfoField>
              <Label>좌석 정보</Label>
              {isEditing ? (
                <Input
                  value={formData.seatInfo}
                  onChange={(e) => handleInputChange('seatInfo', e.target.value)}
                />
              ) : (
                <Value>{formData.seatInfo}</Value>
              )}
            </InfoField>

            <InfoField>
              <Label>예매 번호</Label>
              {isEditing ? (
                <Input
                  value={formData.reservationNumber}
                  onChange={(e) => handleInputChange('reservationNumber', e.target.value)}
                />
              ) : (
                <Value>{formData.reservationNumber}</Value>
              )}
            </InfoField>

            <InfoField>
              <Label>예매자 명</Label>
              {isEditing ? (
                <Input
                  value={formData.reservatorName}
                  onChange={(e) => handleInputChange('reservatorName', e.target.value)}
                />
              ) : (
                <Value>{formData.reservatorName}</Value>
              )}
            </InfoField>

            <InfoField>
              <Label>전화번호 뒷자리</Label>
              {isEditing ? (
                <Input
                  value={formData.phoneLastDigits}
                  onChange={(e) => handleInputChange('phoneLastDigits', e.target.value)}
                />
              ) : (
                <Value>{formData.phoneLastDigits}</Value>
              )}
            </InfoField>
          </TicketLeft>

          <TicketRight>
            <InfoField>
              <Label>할인권종</Label>
              {isEditing ? (
                <Input
                  value={formData.discountType}
                  onChange={(e) => handleInputChange('discountType', e.target.value)}
                />
              ) : (
                <Value>{formData.discountType}</Value>
              )}
            </InfoField>

            <InfoField>
              <Label>티켓 유형</Label>
              <Value>{formData.type}</Value>
            </InfoField>

            <InfoField>
              <Label>예매 이미지</Label>
              <ImageButton onClick={() => console.log('이미지 보기')}>
                이미지 보기
              </ImageButton>
            </InfoField>

            <InfoField>
              <Label>비고</Label>
              {isEditing ? (
                <TextArea
                  value={formData.notes}
                  onChange={(e) => handleInputChange('notes', e.target.value)}
                  placeholder="비고를 입력하세요..."
                />
              ) : (
                <Value>{formData.notes || '비고 없음'}</Value>
              )}
            </InfoField>
          </TicketRight>
        </TicketContent>
      </TicketContainer>

      <ActionButtons>
        {isEditing ? (
          <ActionButton variant="save" onClick={handleSave}>
            저장
          </ActionButton>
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
    </PageContainer>
  );
};

export default TicketDetailPage; 