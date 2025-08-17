import styled from "styled-components";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";
import PageContainer from "../components/Layout/PageContainerNav";
import { useAuth } from "../contexts/AuthContext";
import myCalApiClient from "../services/MyCalendarApi";
import type { Schedule } from "../services/MyCalendarApi";
import CustomTimePicker from "../components/CustomTimePicker";
import Modal from "../components/Modal";

const ScheduleFormTitle = styled.div`
  font-size: 24px;
  font-weight: 600;
  color: #77513a;
  text-align: center;
  flex-shrink: 0;
`;

const FormContainer = styled.div`
  background: #fffdf7;
  border: 1px solid #8b6852;
  border-radius: 12px;
  padding: 24px;
  margin: 12px 20px 20px 20px;
`;

const FormFieldRow = styled.div`
  display: flex;
  flex-direction: row;
  gap: 10px;
`;

const FormField = styled.div`
  margin-bottom: 20px;
  width: 100%;
`;

const FormLabel = styled.label`
  display: block;
  font-size: 15px;
  font-weight: 600;
  color: #77513a;
  margin: 0 0 8px 5px;
`;

const FormInput = styled.input`
  width: 100%;
  height: 37px;
  padding: 12px 16px;
  border: 1px solid #8b6852;
  border-radius: 8px;
  background: #ffffff;
  font-size: 15px;
  color: #77513a;

  &:focus {
    outline: none;
    border-color: #77513a;
  }
`;

const DateInput = styled.input`
  width: 100%;
  height: 37px;
  padding: 12px 16px;
  border: 1px solid #8b6852;
  border-radius: 8px;
  background: #ffffff;
  font-size: 15px;
  color: #77513a;

  &:focus {
    outline: none;
    border-color: #77513a;
  }

  &::-webkit-calendar-picker-indicator {
    cursor: pointer;
    filter: invert(0.5) sepia(1) saturate(5) hue-rotate(30deg);
  }
`;

const TimeInputWrapper = styled.div`
  width: 100%;
  height: 37px;
  padding: 12px 16px;
  border: 1px solid #8b6852;
  border-radius: 8px;
  background: #ffffff;
  font-size: 15px;
  color: #77513a;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;

  &:hover {
    border-color: #77513a;
  }
`;

const TimeIcon = styled.span`
  font-size: 16px;
  color: #8b6852;
  filter: invert(0.5) sepia(1) saturate(5) hue-rotate(30deg);
`;

const FormTextarea = styled.textarea`
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #8b6852;
  border-radius: 8px;
  background: #ffffff;
  font-size: 14px;
  color: #77513a;
  min-height: 120px;
  resize: vertical;
  font-family: inherit;

  &:focus {
    outline: none;
    border-color: #77513a;
  }
`;

const SaveButton = styled.button`
  height: 44px;
  background: transparent;
  background-image: url("/btn_save.svg");
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
  border: none;
  border-radius: 12px;
  font-size: 18px;
  font-weight: 600;
  color: #77513a;
  cursor: pointer;
  position: relative;

  &:hover {
    transform: scale(1.02);
  }

  &:active {
    transform: scale(0.98);
  }
`;

const DeleteButton = styled.button`
  height: 44px;
  background: transparent;
  background-image: url("/btn_cancel.svg");
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
  border: none;
  border-radius: 12px;
  font-size: 18px;
  font-weight: 600;
  color: #77513a;
  cursor: pointer;
  position: relative;

  &:hover {
    transform: scale(1.02);
  }

  &:active {
    transform: scale(0.98);
  }
`;

const ButtonContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: 12px;
  justify-content: center;
`;

const ScheduleFormPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const { isLoggedIn } = useAuth();
  const [schedule, setSchedule] = useState<Schedule | null>(null);
  const [loading, setLoading] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    content: "",
    note: "",
  });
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

  // API 응답을 컴포넌트에서 사용할 형태로 변환하는 함수
  const transformScheduleData = (schedule: Schedule) => {
    // "2025년 7월 15일 (Tue)" 형식을 "2025-07-15" 형식으로 변환
    const year = schedule.date.substring(0, schedule.date.indexOf("년"));
    const month = schedule.date
      .substring(schedule.date.indexOf("년") + 2, schedule.date.indexOf("월"))
      .padStart(2, "0");
    const day = schedule.date
      .substring(schedule.date.indexOf("월") + 2, schedule.date.indexOf("일"))
      .padStart(2, "0");

    const scheduleDate = `${year}-${month}-${day}`;

    return {
      date: scheduleDate, // HTML date input용 형식 (YYYY-MM-DD)
      time: `${schedule.time}`,
      content: schedule.content,
      note: (schedule as any).note || "", // note 필드가 있으면 사용, 없으면 빈 문자열
    };
  };

  // id가 있으면 데이터를 가져오는 useEffect
  useEffect(() => {
    if (id) {
      fetchScheduleData();
    } else {
      // 새 일정 등록 시 URL 파라미터의 날짜 또는 오늘 날짜로 초기화
      const dateParam = searchParams.get("date");
      let initialDate: string;

      if (dateParam) {
        // URL 파라미터에서 전달된 날짜 사용
        initialDate = dateParam;
      } else {
        // 오늘 날짜 사용
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");
        initialDate = `${year}-${month}-${day}`;
      }

      const today = new Date();
      const hours = String(today.getHours()).padStart(2, "0");
      const minutes = String(today.getMinutes()).padStart(2, "0");

      setFormData((prev) => ({
        ...prev,
        date: initialDate,
        time: `${hours}:${minutes}`,
      }));
    }
  }, [id, searchParams]);

  const fetchScheduleData = async () => {
    setLoading(true);
    try {
      const schedule = await myCalApiClient.getPersonalSchedule(Number(id));
      const transformedData = transformScheduleData(schedule);
      setFormData(transformedData);
    } catch (error) {
      // console.error("API 요청 오류:", error);
      setModalConfig({
        isOpen: true,
        title: "일정 조회 오류",
        message: "일정 데이터를 가져오는 중 오류가 발생했습니다.",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  // 날짜를 "2025.7.24 (목)" 형식으로 변환하는 함수
  const formatDateForAPI = (dateStr: string): string => {
    const date = new Date(dateStr);
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const weekdays = ["일", "월", "화", "수", "목", "금", "토"];
    const weekday = weekdays[date.getDay()];

    return `${year}.${month}.${day} (${weekday})`;
  };

  const handleSave = async () => {
    try {
      // API 요청을 위한 데이터 변환
      const scheduleData = {
        // scheduleId: 0, // 새 일정 생성 시 0으로 설정
        date: formatDateForAPI(formData.date),
        time: formData.time,
        content: formData.content,
        note: formData.note,
      };

      if (id) {
        // 수정
        await myCalApiClient.updateSchedule(Number(id), scheduleData);
        // 성공 모달 표시
        setModalConfig({
          isOpen: true,
          title: "개인 일정 수정 완료",
          message: "개인 일정이 수정되었습니다.",
          type: "success",
        });
      } else {
        // 새로 등록
        await myCalApiClient.addSchedule(scheduleData);
        // 성공 모달 표시
        setModalConfig({
          isOpen: true,
          title: "개인 일정 등록 완료",
          message: "개인 일정이 등록되었습니다.",
          type: "success",
        });
      }
      // 이전 페이지로 돌아가기
      // navigate(-1);
    } catch (error) {
      console.error("API 요청 오류:", error);
      alert("일정 저장 중 오류가 발생했습니다.");
    }
  };

  const handleDelete = async () => {
    if (!id) return;
    if (window.confirm("정말로 이 일정을 삭제하시겠습니까?")) {
      try {
        await myCalApiClient.deleteSchedule(Number(id));
        // 이전 페이지로 돌아가기
        navigate(-1);
      } catch (error) {
        console.error("API 요청 오류:", error);
        alert("일정 삭제 중 오류가 발생했습니다.");
      }
    }
  };

  // 모달 닫기 핸들러
  const handleCloseModal = () => {
    setModalConfig((prev) => ({ ...prev, isOpen: false }));
    
    // 성공 모달인 경우 이전 페이지로 이동
    if (modalConfig.type === "success") {
      navigate(-1);
    }
  };

  return (
    <PageContainer
      showBackButton={true}
      showUserButton={true}
      onBack={() => navigate(-1)}
      onUserClick={() => navigate("/profile")}
    >
      <Modal
        isOpen={modalConfig.isOpen}
        onClose={handleCloseModal}
        title={modalConfig.title}
        message={modalConfig.message}
        type={modalConfig.type}
      />
      <ScheduleFormTitle>
        {id ? "개인 일정 수정" : "개인 일정 등록"}
      </ScheduleFormTitle>

      {loading ? (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "200px",
            color: "#8b6852",
            fontSize: "16px",
          }}
        >
          데이터를 불러오는 중...
        </div>
      ) : (
        <FormContainer>
          <FormFieldRow>
            <FormField>
              <FormLabel>날짜</FormLabel>
              <DateInput
                type="date"
                value={formData.date}
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
              />
            </FormField>

            <FormField>
              <FormLabel>시간</FormLabel>
              <TimeInputWrapper onClick={() => setShowTimePicker(true)}>
                <span>{formData.time || "시간 선택"}</span>
                <TimeIcon>🕐</TimeIcon>
              </TimeInputWrapper>
            </FormField>
          </FormFieldRow>

          <FormFieldRow>
            <FormField>
              <FormLabel>할 일</FormLabel>
              <FormInput
                type="text"
                value={formData.content}
                onChange={(e) =>
                  setFormData({ ...formData, content: e.target.value })
                }
              />
            </FormField>
          </FormFieldRow>
          <FormFieldRow>
            <FormField>
              <FormLabel>메모</FormLabel>
              <FormTextarea
                value={formData.note}
                onChange={(e) =>
                  setFormData({ ...formData, note: e.target.value })
                }
              />
            </FormField>
          </FormFieldRow>
          {id ? (
            <ButtonContainer>
              <DeleteButton onClick={handleDelete}>삭제</DeleteButton>
              <SaveButton onClick={handleSave}>수정</SaveButton>
            </ButtonContainer>
          ) : (
            <ButtonContainer>
              <SaveButton onClick={handleSave}>저장</SaveButton>
            </ButtonContainer>
          )}
        </FormContainer>
      )}

      {/* 커스텀 타임피커 모달 */}
      <CustomTimePicker
        isOpen={showTimePicker}
        onClose={() => setShowTimePicker(false)}
        onConfirm={(time) => {
          setFormData({ ...formData, time });
          setShowTimePicker(false);
        }}
        initialTime={formData.time}
      />
    </PageContainer>
  );
};

export default ScheduleFormPage;
