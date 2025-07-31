import styled from 'styled-components';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import HeaderNavigation from '../components/Layout/HeaderNavigation';
import catImage from '/CAT.svg';
import catGarbage from '/cat_garbage.svg';
import ticketButton from '/ticket_button.svg';

const PageContainer = styled.div`
  min-height: 100vh;
  background:rgb(255, 255, 255);
  display: flex;
  flex-direction: column;
`;

const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 368px;
  margin: 0 auto;
  padding: 1rem 1rem;
  min-height: calc(100vh - 68px);
  justify-content: space-between;
`;

const HeaderRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  max-width: 368px;
  margin-bottom: 2rem;
`;

const PageTitle = styled.div`
  font-family: 'Pretendard';
  font-style: normal;
  font-weight: 600;
  font-size: 20px;
  line-height: 140%;
  color: #8B6852;
`;

const UploadButton = styled.button`
  background: #FFF2C1;
  border: 1px solid #8B6852;
  border-radius: 10px;
  padding: 8px 12px;
  font-family: 'Pretendard';
  font-style: normal;
  font-weight: 700;
  font-size: 13px;
  line-height: 16px;
  color: #8B6852;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #FFF8E0;
  }

  &:focus {
    outline: none;
    border-color: #FFB338;
  }
`;

const TicketFormContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const TicketFormCard = styled.div`
  background: #FFFFFF;
  border: 1px solid #8B6852;
  border-radius: 15px;
  padding: 1.5rem;
  box-shadow: 0px 4px 4px rgba(139, 104, 82, 0.25);
  width: 100%;
`;

const TicketOverview = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(139, 104, 82, 0.2);
`;

const TicketPoster = styled.img`
  width: 60px;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;
  background: #F0F0F0;
`;

const TicketInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const TicketTitle = styled.div`
  font-family: 'Pretendard';
  font-style: normal;
  font-weight: 700;
  font-size: 16px;
  line-height: 140%;
  color: #8B6852;
`;

const TicketDate = styled.div`
  font-family: 'Pretendard';
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 140%;
  color: #8B6852;
`;

const TicketCast = styled.div`
  font-family: 'Pretendard';
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 140%;
  color: #8B6852;
`;

const CatIcon = styled.div`
  width: 36px;
  height: 54px;
  background: url(${catGarbage}) no-repeat center/contain;
  cursor: pointer;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.1);
  }

  &:active {
    transform: scale(0.95);
  }
`;

const CatIllustration = styled.div`
  width: 100px;
  height: 135px;
  background: url(${catImage}) no-repeat center/contain;
  margin: 5rem 0 0 0;
`;

const InstructionText = styled.div`
  font-family: 'Pretendard';
  font-style: normal;
  font-weight: 400;
  font-size: 20px;
  line-height: 100%;
  color: #8B6852;
  text-align: center;
  margin-bottom: 3rem;
`;

const FormFields = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const FormField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const FieldLabel = styled.label`
  font-family: 'Pretendard';
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 140%;
  color: #8B6852;
`;

const FieldInput = styled.input`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #8B6852;
  border-radius: 8px;
  font-family: 'Pretendard';
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  line-height: 140%;
  color: #8B6852;
  background: #FFFFFF;
  box-sizing: border-box;

  &:focus {
    outline: none;
    border-color: #FFB338;
  }
`;

const FieldTextArea = styled.textarea`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #8B6852;
  border-radius: 8px;
  font-family: 'Pretendard';
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  line-height: 140%;
  color: #8B6852;
  background: #FFFFFF;
  box-sizing: border-box;
  height: auto;
  min-height: 80px;
  resize: vertical;
  overflow-y: auto;

  &:focus {
    outline: none;
    border-color: #FFB338;
  }
`;

const FieldSelect = styled.select`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #8B6852;
  border-radius: 8px;
  font-family: 'Pretendard';
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  line-height: 140%;
  color: #8B6852;
  background: #FFFFFF;
  box-sizing: border-box;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: #FFB338;
  }

  option {
    background: #FFFFFF;
    color: #8B6852;
  }
`;

const ImagePreview = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem;
  border: 1px solid #8B6852;
  border-radius: 8px;
  background: #FFFFFF;
`;

const ImagePreviewText = styled.span`
  font-family: 'Pretendard';
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  line-height: 140%;
  color: #8B6852;
`;

const SaveButton = styled.button`
  width: 222px;
  height: 66px;
  background: url(${ticketButton}) no-repeat center/contain;
  border: none;
  cursor: pointer;
  font-family: 'Pretendard';
  font-style: normal;
  font-weight: 700;
  font-size: 24px;
  line-height: 29px;
  color: #8B6852;
  display: flex;
  justify-content: center;
  transition: transform 0.2s ease;
  margin-top: auto;
  margin-bottom: 2rem;

  &:hover {
    transform: scale(1.02);
  }

  &:active {
    transform: scale(0.98);
  }
`;

interface TicketFormData {
  id: string;
  image: File;
  imagePreview: string;
  imageSaveLink: string;
  seatInfo: string;
  reservationNumber: string;
  buyerName: string;
  phoneLastDigits: string;
  discountType: string;
  ticketType: string;
  notes: string;
}

const RegisterTicketPage = () => {
  const navigate = useNavigate();
  const [ticketForms, setTicketForms] = useState<TicketFormData[]>([]);

  // 텍스트 영역 자동 높이 조정 함수
  const autoResize = (element: HTMLTextAreaElement) => {
    element.style.height = 'auto';
    element.style.height = element.scrollHeight + 'px';
  };

  const handleFileUpload = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.multiple = true;
    input.onchange = (e) => {
      const files = (e.target as HTMLInputElement).files;
      if (files) {
        const newTicketForms: TicketFormData[] = Array.from(files).map((file, index) => {
          const imagePreview = URL.createObjectURL(file);
          const imageSaveLink = `https://tickets/${file.name}`;
          return {
            id: `ticket-${Date.now()}-${index}`,
            image: file,
            imagePreview,
            imageSaveLink,
            seatInfo: '1층 A열 11번',
            reservationNumber: 'T7102873689',
            buyerName: '이유리',
            phoneLastDigits: '3288',
            discountType: '재관람 할인',
            ticketType: '직접 예매',
            notes: ''
          };
        });
        
        setTicketForms(prev => [...prev, ...newTicketForms]);
      }
    };
    input.click();
  };

  const handleFormChange = (formId: string, field: keyof TicketFormData, value: string) => {
    setTicketForms(prev => prev.map(form => 
      form.id === formId ? { ...form, [field]: value } : form
    ));
  };

  // 비고란 변경 핸들러
  const handleNotesChange = (formId: string, value: string, element: HTMLTextAreaElement) => {
    handleFormChange(formId, 'notes', value);
    autoResize(element);
  };

  // 고양이 아이콘 클릭 핸들러 (삭제 확인)
  const handleCatIconClick = (e: React.MouseEvent, formId: string) => {
    e.stopPropagation(); // 이벤트 전파 방지
    if (window.confirm('정말로 이 티켓을 삭제하시겠습니까?')) {
      setTicketForms(prev => prev.filter(form => form.id !== formId));
      alert('티켓이 삭제되었습니다.');
    }
  };

  const handleSave = () => {
    if (ticketForms.length === 0) {
      alert('이미지를 업로드해주세요!');
      return;
    }
    
    console.log('티켓 등록 저장:', ticketForms);
    // 저장 로직 구현
    navigate('/tickets');
  };

  const handleUserClick = () => {
    navigate('/profile');
  };

  return (
    <PageContainer>
      <HeaderNavigation onUserClick={handleUserClick} />
      <ContentContainer>
        <HeaderRow>
          <PageTitle>티켓 등록</PageTitle>
          <UploadButton onClick={handleFileUpload}>
            이미지 업로드
          </UploadButton>
        </HeaderRow>
        
        {ticketForms.length === 0 ? (
          <>
            <CatIllustration />
            <InstructionText>
              예매내역서 이미지를 업로드하라냥
            </InstructionText>
          </>
        ) : (
          <TicketFormContainer>
            {ticketForms.map((form) => (
              <TicketFormCard key={form.id}>
                <TicketOverview>
                  <TicketPoster src={form.imagePreview} alt="티켓 이미지" />
                  <TicketInfo>
                    <TicketTitle>와일드 그레이</TicketTitle>
                    <TicketDate>2025년 7월 18일 (금) 20:00</TicketDate>
                    <TicketCast>주민진, 홍기범, 신수빈, ...</TicketCast>
                  </TicketInfo>
                  <CatIcon onClick={(e) => handleCatIconClick(e, form.id)} />
                </TicketOverview>
                
                <FormFields>
                  <FormField>
                    <FieldLabel>좌석 정보</FieldLabel>
                    <FieldInput
                      type="text"
                      value={form.seatInfo}
                      onChange={(e) => handleFormChange(form.id, 'seatInfo', e.target.value)}
                      placeholder="좌석 정보를 입력하세요"
                    />
                  </FormField>
                  
                  <FormField>
                    <FieldLabel>예매 번호</FieldLabel>
                    <FieldInput
                      type="text"
                      value={form.reservationNumber}
                      onChange={(e) => handleFormChange(form.id, 'reservationNumber', e.target.value)}
                      placeholder="예매 번호를 입력하세요"
                    />
                  </FormField>
                  
                  <FormField>
                    <FieldLabel>예매자 명</FieldLabel>
                    <FieldInput
                      type="text"
                      value={form.buyerName}
                      onChange={(e) => handleFormChange(form.id, 'buyerName', e.target.value)}
                      placeholder="예매자 이름을 입력하세요"
                    />
                  </FormField>
                  
                  <FormField>
                    <FieldLabel>전화번호 뒷자리</FieldLabel>
                    <FieldInput
                      type="text"
                      value={form.phoneLastDigits}
                      onChange={(e) => handleFormChange(form.id, 'phoneLastDigits', e.target.value)}
                      placeholder="전화번호 뒷자리를 입력하세요"
                    />
                  </FormField>
                  
                  <FormField>
                    <FieldLabel>할인권종</FieldLabel>
                    <FieldInput
                      type="text"
                      value={form.discountType}
                      onChange={(e) => handleFormChange(form.id, 'discountType', e.target.value)}
                      placeholder="할인권종을 입력하세요"
                    />
                  </FormField>
                  
                  <FormField>
                    <FieldLabel>티켓 유형</FieldLabel>
                    <FieldSelect
                      value={form.ticketType}
                      onChange={(e) => handleFormChange(form.id, 'ticketType', e.target.value)}
                    >
                      <option value="">티켓 유형을 선택하세요</option>
                      <option value="직접예매">직접예매</option>
                      <option value="양수">양수</option>
                      <option value="양도">양도</option>
                    </FieldSelect>
                  </FormField>
                  
                  <FormField>
                    <FieldLabel>예매 이미지</FieldLabel>
                    <ImagePreview>
                      <ImagePreviewText>{form.imageSaveLink}</ImagePreviewText>
                    </ImagePreview>
                  </FormField>
                  
                  <FormField>
                    <FieldLabel>비고</FieldLabel>
                    <FieldTextArea
                      value={form.notes}
                      onChange={(e) => handleNotesChange(form.id, e.target.value, e.target)}
                      placeholder="추가 메모를 입력하세요"
                    />
                  </FormField>
                </FormFields>
              </TicketFormCard>
            ))}
          </TicketFormContainer>
        )}
        
        <SaveButton onClick={handleSave}>
          저장
        </SaveButton>
      </ContentContainer>
    </PageContainer>
  );
};

export default RegisterTicketPage; 