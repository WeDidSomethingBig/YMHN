import styled from "styled-components";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import HeaderNavigation from "../components/Layout/HeaderNavigation";
import { useAuth } from "../contexts/AuthContext";
import { analyzeOCR, registerTickets } from "../services/ticketApi";
import Modal from "../components/Modal";
import catImage from "/CAT.svg";
import catGarbage from "/cat_garbage.svg";
import ticketButton from "/ticket_button.svg";

const PageContainer = styled.div`
  min-height: 100vh;
  background: rgb(255, 255, 255);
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
  font-family: "Pretendard";
  font-style: normal;
  font-weight: 600;
  font-size: 20px;
  line-height: 140%;
  color: #8b6852;
`;

const UploadButton = styled.button`
  background: #fff2c1;
  border: 1px solid #8b6852;
  border-radius: 10px;
  padding: 8px 12px;
  font-family: "Pretendard";
  font-style: normal;
  font-weight: 700;
  font-size: 13px;
  line-height: 16px;
  color: #8b6852;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #fff8e0;
  }

  &:focus {
    outline: none;
    border-color: #ffb338;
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
  background: #ffffff;
  border: 1px solid #8b6852;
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
  background: #f0f0f0;
`;

const TicketInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  width: 0px;
`;

const TicketTitle = styled.div`
  font-family: "Pretendard";
  font-style: normal;
  font-weight: 700;
  font-size: 16px;
  line-height: 140%;
  color: #8b6852;
`;

const TicketDate = styled.div`
  font-family: "Pretendard";
  font-style: normal;
  font-weight: 600;
  font-size: 13px;
  line-height: 140%;
  color: #8b6852;
`;

const TicketCast = styled.div`
  font-family: "Pretendard";
  font-style: normal;
  font-weight: 600;
  font-size: 12px;
  line-height: 140%;
  color: #8b6852;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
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
  font-family: "Pretendard";
  font-style: normal;
  font-weight: 400;
  font-size: 20px;
  line-height: 100%;
  color: #8b6852;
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
  font-family: "Pretendard";
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 140%;
  color: #8b6852;
`;

const FieldInput = styled.input`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #8b6852;
  border-radius: 8px;
  font-family: "Pretendard";
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  line-height: 140%;
  color: #8b6852;
  background: #ffffff;
  box-sizing: border-box;

  &:focus {
    outline: none;
    border-color: #ffb338;
  }
`;

const FieldTextArea = styled.textarea`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #8b6852;
  border-radius: 8px;
  font-family: "Pretendard";
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  line-height: 140%;
  color: #8b6852;
  background: #ffffff;
  box-sizing: border-box;
  height: auto;
  min-height: 80px;
  resize: vertical;
  overflow-y: auto;

  &:focus {
    outline: none;
    border-color: #ffb338;
  }
`;

const FieldSelect = styled.select`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #8b6852;
  border-radius: 8px;
  font-family: "Pretendard";
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  line-height: 140%;
  color: #8b6852;
  background: #ffffff;
  box-sizing: border-box;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: #ffb338;
  }

  option {
    background: #ffffff;
    color: #8b6852;
  }
`;

const ImagePreview = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem;
  border: 1px solid #8b6852;
  border-radius: 8px;
  background: #ffffff;
`;

const ImagePreviewText = styled.span`
  font-family: "Pretendard";
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  line-height: 140%;
  color: #8b6852;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
  display: block;
`;

const SaveButton = styled.button`
  width: 222px;
  height: 66px;
  background: url(${ticketButton}) no-repeat center/contain;
  border: none;
  cursor: pointer;
  font-family: "Pretendard";
  font-style: normal;
  font-weight: 700;
  font-size: 24px;
  line-height: 29px;
  color: #8b6852;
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

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const LoadingOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const LoadingContent = styled.div`
  background: white;
  border-radius: 12px;
  padding: 2rem;
  text-align: center;
  color: #8b6852;
  font-family: "Pretendard";
  font-weight: 600;
  font-size: 18px;
`;

const LoadingSpinner = styled.div`
  width: 40px;
  height: 40px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #8b6852;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 1rem;

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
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

const ImageButton = styled.button`
  font-family: "Pretendard";
  font-weight: 500;
  font-size: 14px;
  color: #8b6852;
  width: 100%;
  min-height: 40px;
  padding: 0.32rem 0.15rem 0.15rem 0.5rem;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(0, 0, 0, 0.3);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: left;

  &:hover {
    background: rgba(255, 255, 255, 1);
    border-color: #8b6852;
  }
`;

interface TicketFormData {
  id: string;
  image: File;
  imagePreview: string;
  imageSaveLink: string;
  imageKey: string; // imageKey 필드 추가
  seatInfo: string;
  reservationNumber: string;
  buyerName: string;
  phoneLastDigits: string;
  discountType: string;
  ticketType: string;
  notes: string;
  session?: {
    sessionId: number;
    poster: string;
    name: string;
    actorList: string;
    datetime: string;
  };
}

const RegisterTicketPage = () => {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const [ticketForms, setTicketForms] = useState<TicketFormData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string>("");

  // Modal 상태 관리
  const [modalConfig, setModalConfig] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    type: "success" | "error" | "warning";
  }>({
    isOpen: false,
    title: "",
    message: "",
    type: "success",
  });

  // Modal 열기 함수
  const openModal = (
    title: string,
    message: string,
    type: "success" | "error" | "warning" = "success"
  ) => {
    setModalConfig({
      isOpen: true,
      title,
      message,
      type,
    });
  };

  // Modal 닫기 함수
  const closeModal = () => {
    setModalConfig((prev) => ({ ...prev, isOpen: false }));
  };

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

  console.log("🎯 RegisterTicketPage 컴포넌트 렌더링됨");
  console.log("🎯 현재 ticketForms 상태:", ticketForms);
  console.log("🎯 현재 isLoading 상태:", isLoading);

  // 텍스트 영역 자동 높이 조정 함수
  const autoResize = (element: HTMLTextAreaElement) => {
    element.style.height = "auto";
    element.style.height = element.scrollHeight + "px";
  };

  const handleFileUpload = async () => {
    console.log("📁 이미지 업로드 버튼 클릭됨!");

    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.multiple = true;
    input.onchange = async (e) => {
      console.log("📁 파일 선택됨:", e);
      const files = (e.target as HTMLInputElement).files;
      if (files) {
        console.log("📁 선택된 파일 개수:", files.length);

        setIsLoading(true);

        try {
          console.log("🚀 이미지 업로드와 동시에 OCR 분석 시작...");
          const response = await analyzeOCR(Array.from(files));
          console.log("📥 OCR 분석 응답 받음:", response);

          if (response.result.successCount > 0) {
            console.log("✅ 성공한 티켓 개수:", response.result.successCount);
            console.log("❌ 실패한 티켓 개수:", response.result.failureCount);
            console.log(
              "📋 성공한 티켓 목록:",
              response.result.successTicketList
            );

            // 성공한 티켓들을 폼으로 변환
            const successTickets = response.result.successTicketList.map((ticket, index) => {
              console.log(`🔄 티켓 ${index + 1} 변환:`, ticket);
              return {
                id: `ticket-${Date.now()}-${index}`,
                image: files[index], // 원본 파일 유지
                imagePreview: URL.createObjectURL(files[index]),
                imageSaveLink: ticket.receiptImg,
                imageKey: ticket.imageKey, // imageKey 추가
                seatInfo: ticket.seat || '',
                reservationNumber: ticket.code || '',
                buyerName: ticket.name || '',
                phoneLastDigits: ticket.phoneTail || '',
                discountType: ticket.discountType || '',
                ticketType: ticket.ticketType || '',
                notes: ticket.note || '',
                // API에서 받은 세션 정보 추가
                session: ticket.session
              };
            });
            
            console.log('📝 변환된 폼 데이터:', successTickets);
            
            // 폼을 API 응답으로 업데이트
            setTicketForms(successTickets);

            if (response.result.failureCount > 0) {
              openModal(
                "티켓 등록 완료",
                `티켓 등록이 완료되었습니다.\n(성공: ${response.result.successCount}개, 실패: ${response.result.failureCount}개)`,
                "success"
              );
            }
          } else {
            console.error("❌ 티켓 등록 실패 - 성공한 티켓이 없음");
            openModal("티켓 등록 실패", "티켓 등록에 실패했습니다.", "error");
            console.error("티켓 등록 실패:", response.message);
          }
        } catch (error: any) {
          console.error("💥 티켓 등록 중 오류 발생:", error);

          // 401, 403 에러(인증/권한 필요)인 경우 로그인 페이지로 리다이렉트
          if (
            error.status === 401 ||
            error.status === 403 ||
            error.message === "AccessToken이 없습니다."
          ) {
            console.log("🔐 인증이 필요합니다. 로그인 페이지로 이동합니다.");
            window.location.href = "https://ymhn.site/login";
            return;
          }
          openModal("오류 발생", "티켓 등록 중 오류가 발생했습니다.", "error");
          console.error("티켓 등록 오류:", error);
        } finally {
          setIsLoading(false);
        }
      }
    };
    input.click();
  };

  const handleFormChange = (
    formId: string,
    field: keyof TicketFormData,
    value: string
  ) => {
    setTicketForms((prev) =>
      prev.map((form) =>
        form.id === formId ? { ...form, [field]: value } : form
      )
    );
  };

  // 비고란 변경 핸들러
  const handleNotesChange = (
    formId: string,
    value: string,
    element: HTMLTextAreaElement
  ) => {
    handleFormChange(formId, "notes", value);
    autoResize(element);
  };

  // 고양이 아이콘 클릭 핸들러 (삭제 확인)
  const handleCatIconClick = (e: React.MouseEvent, formId: string) => {
    e.stopPropagation(); // 이벤트 전파 방지
    if (window.confirm("정말로 이 티켓을 삭제하시겠습니까?")) {
      setTicketForms((prev) => prev.filter((form) => form.id !== formId));
      openModal("삭제 완료", "티켓이 삭제되었습니다.", "success");
    }
  };

  const handleSave = async () => {
    console.log("🎯 handleSave 함수 시작!");
    console.log("🎯 현재 ticketForms:", ticketForms);

    if (ticketForms.length === 0) {
      console.log("❌ 이미지가 업로드되지 않음");
      openModal("업로드 필요", "이미지를 업로드해주세요!", "warning");
      return;
    }

    console.log("💾 저장 버튼 클릭");
    console.log("📋 현재 티켓 폼 개수:", ticketForms.length);

    try {
      // 모든 티켓 폼 데이터를 배열로 변환
      const ticketDataList = ticketForms.map(form => {
        console.log('🔄 저장할 폼 데이터:', form);
        
        const ticketData = {
          seat: form.seatInfo || '',
          code: form.reservationNumber || '',
          name: form.buyerName || '',
          phoneTail: form.phoneLastDigits || '',
          discountType: form.discountType || '',
          ticketType: form.ticketType || '직접예매',
          receiptImg: form.imageKey || '', // imageKey를 receiptImg로 사용
          note: form.notes || '',
          imageKey: form.imageKey || '',
          sessionId: form.session?.sessionId || 0
        };
        
        console.log('📤 티켓 저장 데이터:', ticketData);
        
        // 필수 필드 검증
        if (!ticketData.seat || !ticketData.code || !ticketData.name) {
          console.error('❌ 필수 필드 누락:', { seat: ticketData.seat, code: ticketData.code, name: ticketData.name });
          openModal(
            '필수 입력 항목',
            '좌석 정보, 예매 번호, 예매자명은 필수 입력 항목입니다.',
            'warning'
          );
          return null;
        }
        
        return ticketData;
      }).filter(Boolean); // null 값 제거
      
      if (ticketDataList.length === 0) {
        openModal("저장 불가", "저장할 수 있는 티켓이 없습니다.", "warning");
        return;
      }

      console.log("📤 최종 저장할 티켓 배열:", ticketDataList);

      // 티켓 저장 API 호출 (배열로 한 번에 전송)
      const response = await registerTickets(ticketDataList);
      console.log("✅ 티켓 저장 성공:", response);

      // 저장 후 티켓 페이지로 이동 (보유 티켓 탭으로 이동)
      sessionStorage.setItem("ticketPageTab", "보유 티켓");
      navigate("/tickets");
    } catch (error: any) {
      console.error("💥 티켓 저장 중 오류 발생:", error);
      console.error("💥 에러 상세 정보:", {
        status: error.status,
        message: error.message,
        data: error.data,
      });

      // 401, 403 에러(인증/권한 필요)인 경우 로그인 페이지로 리다이렉트
      if (
        error.status === 401 ||
        error.status === 403 ||
        error.message === "AccessToken이 없습니다."
      ) {
        console.log("🔐 인증이 필요합니다. 로그인 페이지로 이동합니다.");
        window.location.href = "https://ymhn.site/login";
        return;
      }

      // 서버 에러 메시지 표시
      let errorMessage = "티켓 저장 중 오류가 발생했습니다.";
      if (error.data?.message) {
        errorMessage = error.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      }

      openModal("저장 오류", errorMessage, "error");
      console.error("티켓 저장 오류:", error);
    }
  };

  const handleUserClick = () => {
    navigate("/profile");
  };

  const handleImageClick = (imageUrl: string) => {
    if (imageUrl) {
      setSelectedImage(imageUrl);
      setIsImageModalOpen(true);
    }
  };

  const handleCloseModal = () => {
    setIsImageModalOpen(false);
    setSelectedImage("");
  };

  return (
    <PageContainer>
      <HeaderNavigation onUserClick={handleUserClick} />
      <ContentContainer>
        <HeaderRow>
          <PageTitle>티켓 등록</PageTitle>
          <UploadButton onClick={handleFileUpload}>이미지 업로드</UploadButton>
        </HeaderRow>

        {ticketForms.length === 0 ? (
          <>
            <CatIllustration />
            <InstructionText>예매내역서 이미지를 업로드하라냥</InstructionText>
          </>
        ) : (
          <TicketFormContainer>
            {ticketForms.map((form) => (
              <TicketFormCard key={form.id}>
                <TicketOverview>
                  <TicketPoster
                    src={form.session?.poster || form.imagePreview}
                    alt="공연 포스터"
                    onError={(e) => {
                      // 포스터 로드 실패 시 업로드된 이미지로 대체
                      e.currentTarget.src = form.imagePreview;
                    }}
                  />
                  <TicketInfo>
                    <TicketTitle>
                      {form.session?.name || "공연 정보를 분석 중"}
                    </TicketTitle>
                    <TicketDate>
                      {form.session?.datetime || "날짜 정보를 분석 중"}
                    </TicketDate>
                    <TicketCast>
                      {form.session?.actorList || "출연진 정보를 분석 중"}
                    </TicketCast>
                  </TicketInfo>
                  <CatIcon onClick={(e) => handleCatIconClick(e, form.id)} />
                </TicketOverview>

                <FormFields>
                  <FormField>
                    <FieldLabel>좌석 정보</FieldLabel>
                    <FieldInput
                      type="text"
                      value={form.seatInfo}
                      onChange={(e) =>
                        handleFormChange(form.id, "seatInfo", e.target.value)
                      }
                      placeholder="좌석 정보를 입력하세요."
                    />
                  </FormField>

                  <FormField>
                    <FieldLabel>예매 번호</FieldLabel>
                    <FieldInput
                      type="text"
                      value={form.reservationNumber}
                      onChange={(e) =>
                        handleFormChange(
                          form.id,
                          "reservationNumber",
                          e.target.value
                        )
                      }
                      placeholder="예매 번호를 입력하세요."
                    />
                  </FormField>

                  <FormField>
                    <FieldLabel>예매자 명</FieldLabel>
                    <FieldInput
                      type="text"
                      value={form.buyerName}
                      onChange={(e) =>
                        handleFormChange(form.id, "buyerName", e.target.value)
                      }
                      placeholder="예매자명을 입력하세요."
                    />
                  </FormField>

                  <FormField>
                    <FieldLabel>전화번호 뒷자리</FieldLabel>
                    <FieldInput
                      type="text"
                      value={form.phoneLastDigits}
                      onChange={(e) =>
                        handleFormChange(
                          form.id,
                          "phoneLastDigits",
                          e.target.value
                        )
                      }
                      placeholder="뒷자리를 입력하세요."
                    />
                  </FormField>

                  <FormField>
                    <FieldLabel>할인권종</FieldLabel>
                    <FieldInput
                      type="text"
                      value={form.discountType}
                      onChange={(e) =>
                        handleFormChange(
                          form.id,
                          "discountType",
                          e.target.value
                        )
                      }
                      placeholder="할인권종을 입력하세요."
                    />
                  </FormField>

                  <FormField>
                    <FieldLabel>티켓 유형</FieldLabel>
                    <FieldSelect
                      value={form.ticketType}
                      onChange={(e) =>
                        handleFormChange(form.id, "ticketType", e.target.value)
                      }
                    >
                      <option value="직접예매">직접예매</option>
                      <option value="양수">양수</option>
                      <option value="양도">양도</option>
                    </FieldSelect>
                  </FormField>

                  <FormField>
                    <FieldLabel>예매 이미지</FieldLabel>
                    <ImageButton
                      onClick={() => handleImageClick(form.imageSaveLink)}
                    >
                      {form.imageSaveLink ? "이미지 보기" : "이미지 업로드 중"}
                    </ImageButton>
                  </FormField>

                  <FormField>
                    <FieldLabel>비고</FieldLabel>
                    <FieldTextArea
                      value={form.notes}
                      onChange={(e) =>
                        handleNotesChange(form.id, e.target.value, e.target)
                      }
                      placeholder="비고를 입력하세요."
                    />
                  </FormField>
                </FormFields>
              </TicketFormCard>
            ))}
          </TicketFormContainer>
        )}

        <SaveButton
          onClick={(e) => {
            console.log("🎯 저장 버튼 클릭됨!");
            console.log("🎯 이벤트:", e);
            handleSave();
          }}
          disabled={isLoading}
        >
          {isLoading ? "분석 중" : "저장"}
        </SaveButton>
      </ContentContainer>

      {isLoading && (
        <LoadingOverlay>
          <LoadingContent>
            <LoadingSpinner />
            <div>이미지를 분석하고 있습니다.</div>
            <div
              style={{ fontSize: "14px", marginTop: "0.5rem", color: "#666" }}
            >
              OCR 분석이 완료될 때까지 잠시만 기다려주세요.
            </div>
          </LoadingContent>
        </LoadingOverlay>
      )}

      {isImageModalOpen && selectedImage && (
        <ModalOverlay onClick={handleCloseModal}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <CloseButton onClick={handleCloseModal}>×</CloseButton>
            <ModalTitle>예매 이미지</ModalTitle>
            <ModalImage
              src={
                selectedImage.startsWith("http")
                  ? selectedImage
                  : `http://i13a308.p.ssafy.io:8000/images/${selectedImage}`
              }
              alt="예매 이미지"
              onError={(e) => {
                console.error("이미지 로드 실패:", selectedImage);
                e.currentTarget.src = "/Booking_statement.jpg"; // 기본 이미지로 대체
              }}
            />
          </ModalContent>
        </ModalOverlay>
      )}

      {/* Modal 컴포넌트 추가 */}
      <Modal
        isOpen={modalConfig.isOpen}
        onClose={closeModal}
        title={modalConfig.title}
        message={modalConfig.message}
        type={modalConfig.type}
      />
    </PageContainer>
  );
};

export default RegisterTicketPage;