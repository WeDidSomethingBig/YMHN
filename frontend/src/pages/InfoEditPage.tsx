import styled from "styled-components";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageContainer from "../components/Layout/PageContainer";
import { UserService } from "../services/UserService";
import Modal from "../components/Modal";

const PageWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 100vh;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const LogoSection = styled.div`
  position: relative;
  width: 166px;
  height: 250px;
  margin-top: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const CatLogo = styled.div`
  width: 166px;
  height: 250px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 120px;
  color: #8b6852;
  border-radius: 50%;
`;

const PageTitle = styled.h1`
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  font-family: "Pretendard", sans-serif;
  font-style: normal;
  font-weight: 800;
  font-size: 32px;
  line-height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #8b6852;
  z-index: 1;
  white-space: nowrap;
`;

const FormContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 0 32px;
  box-sizing: border-box;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const InputLabel = styled.label`
  font-family: "Pretendard", sans-serif;
  font-style: normal;
  font-weight: 700;
  font-size: 16px;
  line-height: 36px;
  display: flex;
  align-items: flex-end;
  color: #8b6852;
`;

const InputField = styled.input`
  width: 100%;
  height: 44px;
  background: #ffffff;
  border: 1px solid #8b6852;
  border-radius: 5px;
  padding: 0 20px;
  font-family: "Pretendard", sans-serif;
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 36px;
  color: #000000;
  box-sizing: border-box;

  &::placeholder {
    color: #8b6852;
  }

  &:focus {
    outline: none;
    border-color: #8b6852;
  }
`;

const SubmitButton = styled.button`
  width: 100%;
  height: 50px;
  background: #8b6852;
  border: none;
  border-radius: 10px;
  font-family: "Poppins", sans-serif;
  font-style: normal;
  font-weight: 600;
  font-size: 18px;
  line-height: 27px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  cursor: pointer;
  margin-top: 20px;

  &:hover {
    background: #7a5a42;
  }

  &:active {
    background: #6b4f3a;
  }
`;

const InfoEditPage = () => {
  const navigate = useNavigate();

  console.log("InfoEditPage 렌더링됨");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    password: "",
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [modalConfig, setModalConfig] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    type: 'success' | 'error' | 'warning';
  }>({
    isOpen: false,
    title: '',
    message: '',
    type: 'success'
  });

  // 페이지 진입 시 사용자 정보 가져오기
  useEffect(() => {
    const fetchUserInfo = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const userInfo = await UserService.getMyInfo();
        
        setFormData({
          name: userInfo.name,
          phone: userInfo.phone,
          password: "", // 비밀번호는 보안상 빈 값으로 설정
        });
      } catch (err: any) {
        console.error('사용자 정보 조회 실패:', err);
        setError(err.message || '사용자 정보를 불러오는데 실패했습니다.');
        
        setModalConfig({
          isOpen: true,
          title: '오류 발생',
          message: err.message || '사용자 정보를 불러오는데 실패했습니다.',
          type: 'error'
        });
      } finally {
        setLoading(false);
      }
    };

    fetchUserInfo();
  }, []);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = () => {
    console.log("정보 수정 완료:", formData);
    // 실제 API 호출 로직 추가 예정
    navigate("/ticketing");
  };

  const handleBackClick = () => {
    navigate(-1);
  };

  const handleCloseModal = () => {
    setModalConfig(prev => ({ ...prev, isOpen: false }));
  };

  return (
    <PageContainer
      userName="OOO님"
      hasNotification={false}
      onNotificationClick={() => navigate("/notifications")}
      onInfoManagementClick={() => navigate("/info-edit")}
      onFavoriteWorksClick={() => navigate("/favorite-works")}
    >
      <Modal
        isOpen={modalConfig.isOpen}
        onClose={handleCloseModal}
        title={modalConfig.title}
        message={modalConfig.message}
        type={modalConfig.type}
      />
      <PageWrapper>
        <LogoSection>
          <CatLogo>
            <img
              src="/cat01.svg"
              alt="고양이 로고"
              style={{ width: "100%", height: "100%" }}
            />
            <PageTitle>정보 수정</PageTitle>
          </CatLogo>
        </LogoSection>

        {loading ? (
          <div style={{ 
            textAlign: 'center', 
            color: '#8b6852', 
            padding: '40px 20px',
            fontSize: '14px'
          }}>
            사용자 정보를 불러오는 중...
          </div>
        ) : error ? (
          <div style={{ 
            textAlign: 'center', 
            color: '#ff6b6b', 
            padding: '40px 20px',
            fontSize: '14px'
          }}>
            {error}
          </div>
        ) : (
          <FormContainer>
            <InputGroup>
              <InputLabel>이름</InputLabel>
              <InputField
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                placeholder="이름을 입력하세요"
              />
            </InputGroup>

            <InputGroup>
              <InputLabel>휴대번호</InputLabel>
              <InputField
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                placeholder="휴대번호를 입력하세요"
              />
            </InputGroup>

            <InputGroup>
              <InputLabel>비밀번호</InputLabel>
              <InputField
                type="password"
                value={formData.password}
                onChange={(e) => handleInputChange("password", e.target.value)}
                placeholder="비밀번호를 입력하세요"
              />
            </InputGroup>

            <SubmitButton onClick={handleSubmit}>수정 완료</SubmitButton>
          </FormContainer>
        )}
      </PageWrapper>
    </PageContainer>
  );
};

export default InfoEditPage;
