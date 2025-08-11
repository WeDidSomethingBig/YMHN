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

const TimeInput = styled.div`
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
  position: relative;
  transition: all 0.2s ease;

  &:hover {
    border-color: #77513a;
    background: #f8f8f8;
  }
`;

const TimeDisplay = styled.div`
  color: #77513a;
  font-weight: 500;
`;

const TimeIcon = styled.div`
  width: 20px;
  height: 20px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%238b6852'%3E%3Cpath d='M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z'/%3E%3C/svg%3E") no-repeat center;
  background-size: contain;
`;

const TimePickerDropdown = styled.div<{ isOpen: boolean }>`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: #ffffff;
  border: 1px solid #8b6852;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 1000;
  display: ${props => props.isOpen ? 'block' : 'none'};
  padding: 16px;
`;

const TimePickerRow = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`;

const TimePickerColumn = styled.div`
  flex: 1;
`;

const TimePickerLabel = styled.div`
  font-size: 12px;
  color: #8b6852;
  margin-bottom: 8px;
  text-align: center;
  font-weight: 500;
`;

const TimePickerSelect = styled.select`
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #8b6852;
  border-radius: 6px;
  background: #ffffff;
  font-size: 14px;
  color: #77513a;
  cursor: pointer;
  outline: none;

  &:focus {
    border-color: #77513a;
  }
`;

const TimePickerButton = styled.button`
  padding: 8px 16px;
  background: #8b6852;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background: #77513a;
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
  const [isTimePickerOpen, setIsTimePickerOpen] = useState(false);

  // 시간과 분 옵션 생성
  const generateHourOptions = () => {
    const options = [];
    for (let hour = 0; hour < 24; hour++) {
      options.push(String(hour).padStart(2, '0'));
    }
    return options;
  };

  const generateMinuteOptions = () => {
    const options = [];
    for (let minute = 0; minute < 60; minute += 5) {
      options.push(String(minute).padStart(2, '0'));
    }
    return options;
  };

  // 시간을 5분 단위로 올림하는 함수 (초기값 설정용)
  const roundUpToNearest5Minutes = (timeString: string): string => {
    const [hours, minutes] = timeString.split(':').map(Number);
    const totalMinutes = hours * 60 + minutes;
    const roundedMinutes = Math.ceil(totalMinutes / 5) * 5;
    const newHours = Math.floor(roundedMinutes / 60);
    const newMinutes = roundedMinutes % 60;
    return `${String(newHours).padStart(2, '0')}:${String(newMinutes).padStart(2, '0')}`;
  };

  const hourOptions = generateHourOptions();
  const minuteOptions = generateMinuteOptions();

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
       // 새 일정 등록 시 오늘 날짜와 현재 시간을 5분 단위로 반올림하여 초기화
       const today = new Date();
       const year = today.getFullYear();
       const month = String(today.getMonth() + 1).padStart(2, "0");
       const day = String(today.getDate()).padStart(2, "0");
       
               // 5분 단위로 올림
        const currentMinutes = today.getMinutes();
        const roundedMinutes = Math.ceil(currentMinutes / 5) * 5;
        const hours = String(today.getHours()).padStart(2, "0");
        const minutes = String(roundedMinutes).padStart(2, "0");
       
       setFormData((prev) => ({
         ...prev,
         date: `${year}-${month}-${day}`,
         time: `${hours}:${minutes}`,
       }));
     }
  }, [id]);

  // 외부 클릭 시 시간 선택기 닫기
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.time-input-container')) {
        setIsTimePickerOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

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
                             <TimeInput className="time-input-container" onClick={() => setIsTimePickerOpen(!isTimePickerOpen)}>
                 <TimeDisplay>{formData.time}</TimeDisplay>
                 <TimeIcon />
                 <TimePickerDropdown isOpen={isTimePickerOpen}>
                   <TimePickerRow>
                     <TimePickerColumn>
                       <TimePickerLabel>시</TimePickerLabel>
                       <TimePickerSelect
                         value={formData.time.split(':')[0]}
                         onChange={(e) => {
                           const currentMinute = formData.time.split(':')[1];
                           setFormData({ ...formData, time: `${e.target.value}:${currentMinute}` });
                         }}
                         onClick={(e) => e.stopPropagation()}
                       >
                         {hourOptions.map((hour) => (
                           <option key={hour} value={hour}>
                             {hour}
                           </option>
                         ))}
                       </TimePickerSelect>
                     </TimePickerColumn>
                     
                     <TimePickerColumn>
                       <TimePickerLabel>분</TimePickerLabel>
                       <TimePickerSelect
                         value={formData.time.split(':')[1]}
                         onChange={(e) => {
                           const currentHour = formData.time.split(':')[0];
                           setFormData({ ...formData, time: `${currentHour}:${e.target.value}` });
                         }}
                         onClick={(e) => e.stopPropagation()}
                       >
                         {minuteOptions.map((minute) => (
                           <option key={minute} value={minute}>
                             {minute}
                           </option>
                         ))}
                       </TimePickerSelect>
                     </TimePickerColumn>
                   </TimePickerRow>
                   
                   <TimePickerRow style={{ marginTop: '12px', justifyContent: 'center' }}>
                     <TimePickerButton
                       onClick={(e) => {
                         e.stopPropagation();
                         setIsTimePickerOpen(false);
                       }}
                     >
                       확인
                     </TimePickerButton>
                   </TimePickerRow>
                 </TimePickerDropdown>
               </TimeInput>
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
