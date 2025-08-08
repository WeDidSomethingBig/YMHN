import styled from "styled-components";
import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import PageContainer from "../components/Layout/PageContainerNav";
import myCalApiClient from "../services/MyCalendarApi";
import type { Schedule } from "../services/MyCalendarApi";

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

  @media (max-width: 768px) {
    padding: 20px;
    margin: 12px 16px 20px 16px;
  }

  @media (max-width: 480px) {
    padding: 16px;
    margin: 12px 12px 20px 12px;
  }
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

  @media (max-width: 768px) {
    font-size: 14px;
    padding: 10px 14px;
  }

  @media (max-width: 480px) {
    font-size: 13px;
    padding: 8px 12px;
    height: 35px;
  }
`;

const TimeInput = styled.input`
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

  @media (max-width: 768px) {
    font-size: 14px;
    padding: 10px 14px;
  }

  @media (max-width: 480px) {
    font-size: 13px;
    padding: 8px 12px;
    height: 35px;
  }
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

  const [formData, setFormData] = useState({
    date: "2025-08-07",
    time: "12:00",
    content: "",
    note: "",
  });
  const [isLoading, setIsLoading] = useState(false);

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
      // 새 일정 등록 시 오늘 날짜와 현재 시간으로 초기화
      const today = new Date();
      const year = today.getFullYear();
      const month = String(today.getMonth() + 1).padStart(2, "0");
      const day = String(today.getDate()).padStart(2, "0");
      const hours = String(today.getHours()).padStart(2, "0");
      const minutes = String(today.getMinutes()).padStart(2, "0");
      setFormData((prev) => ({
        ...prev,
        date: `${year}-${month}-${day}`,
        time: `${hours}:${minutes}`,
      }));
    }
  }, [id]);

  const fetchScheduleData = async () => {
    setIsLoading(true);
    try {
      const schedule = await myCalApiClient.getPersonalSchedule(Number(id));
      // console.log("API 응답 데이터:", schedule);

      const transformedData = transformScheduleData(schedule);
      // console.log("변환된 데이터:", transformedData);
      setFormData(transformedData);
    } catch (error) {
      console.error("API 요청 오류:", error);
      alert("일정 데이터를 가져오는 중 오류가 발생했습니다.");
    } finally {
      setIsLoading(false);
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
        // console.log("일정 수정 성공");
      } else {
        // 새로 등록
        await myCalApiClient.addSchedule(scheduleData);
        // console.log("일정 등록 성공");
      }

      // 이전 페이지로 돌아가기
      navigate(-1);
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
        // console.log("일정 삭제 성공");
        // 이전 페이지로 돌아가기
        navigate(-1);
      } catch (error) {
        console.error("API 요청 오류:", error);
        alert("일정 삭제 중 오류가 발생했습니다.");
      }
    }
  };

  return (
    <PageContainer
      showBackButton={true}
      showUserButton={true}
      onBack={() => navigate(-1)}
      onUserClick={() => navigate("/profile")}
    >
      <ScheduleFormTitle>
        {id ? "개인 일정 수정" : "개인 일정 등록"}
      </ScheduleFormTitle>

      {isLoading ? (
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
              <TimeInput
                type="time"
                value={formData.time}
                onChange={(e) =>
                  setFormData({ ...formData, time: e.target.value })
                }
              />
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
    </PageContainer>
  );
};

export default ScheduleFormPage;
