import styled from 'styled-components';
import PageContainer from '../components/Layout/PageContainer';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import catImage from '/catimage.svg';
import ticketButton from '/ticket_button.svg';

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
`;

const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 368px;
  margin: 0 auto;
  padding: 2rem 1rem;
  min-height: 85vh;
  justify-content: space-between;
`;

const CatIllustration = styled.div`
  width: 154px;
  height: 231px;
  background: url(${catImage}) no-repeat center/contain;
  margin: 2rem 0;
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
  align-items: center;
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

const RegisterTicketPage = () => {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);



  const handleFileUpload = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        setSelectedFile(file);
        console.log('파일 업로드:', file.name);
      }
    };
    input.click();
  };

  const handleSave = () => {
    if (selectedFile) {
      console.log('티켓 등록 저장:', selectedFile.name);
      // 저장 로직 구현
      navigate('/tickets');
    } else {
      alert('이미지를 업로드해주세요!');
    }
  };

  return (
    <PageContainer>
      <ContentContainer>
        <HeaderRow>
          <PageTitle>티켓 등록</PageTitle>
          <UploadButton onClick={handleFileUpload}>
            이미지 업로드
          </UploadButton>
        </HeaderRow>
        <CatIllustration />
        <InstructionText>
          예매내역서 이미지를 업로드하라냥
        </InstructionText>
        <SaveButton onClick={handleSave}>
          저장
        </SaveButton>
      </ContentContainer>
    </PageContainer>
  );
};

export default RegisterTicketPage; 