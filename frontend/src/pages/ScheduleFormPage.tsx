import styled from "styled-components";
import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import PageContainer from "../components/Layout/PageContainer";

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
    date: "2025-07-23",
    time: "12:00",
    todo: "",
    memo: "",
  });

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
    // TODO: 데이터 가져오기 로직 구현

    try {
      const response = await fetch(`URL?id=${id}`);

      if (response.ok) {
        // const data = await response.json();
        // setFormData(data);

        // 샘플데이터
        const sampleData = {
          date: "2025-07-23",
          time: "11:45",
          todo: "큰일레슨 점심 약속",
          memo: "멀티캠퍼스 역삼점 20층\n주희 A코스, 재혁 B코스 받아서 서로 쉐어 (콘\n치즈)",
        };
        setFormData(sampleData);
      } else {
        console.error("데이터 가져오기 실패");
        alert("일정 데이터를 가져오는데 실패했습니다.");
      }
    } catch (error) {
      console.error("API 요청 오류:", error);
      alert("일정 데이터를 가져오는 중 오류가 발생했습니다.");
    }
  };

  const handleSave = async () => {
    // TODO: 일정 저장 로직 구현
    const url = id ? "/api/update url" : "/api/regist url";
    try {
      // API 요청
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        console.log("일정 저장 성공");
        // 이전 페이지로 돌아가기
        navigate(-1);
      } else {
        console.error("일정 저장 실패");
        alert("일정 저장에 실패했습니다.");
      }
    } catch (error) {
      console.error("API 요청 오류:", error);
      alert("일정 저장 중 오류가 발생했습니다.");
    }
  };

  const handleDelete = async () => {
    if (!id) return;

    if (window.confirm("정말로 이 일정을 삭제하시겠습니까?")) {
      try {
        // API 요청
        const response = await fetch(`/api/delete?id=${id}`, {
          method: "DELETE",
        });

        if (response.ok) {
          console.log("일정 삭제 성공");
          // 이전 페이지로 돌아가기
          navigate(-1);
        } else {
          console.error("일정 삭제 실패");
          alert("일정 삭제에 실패했습니다.");
        }
      } catch (error) {
        console.error("API 요청 오류:", error);
        alert("일정 삭제 중 오류가 발생했습니다.");
      }
    }
  };

  return (
    <PageContainer
      userName="OOO님"
      hasNotification={false}
      onNotificationClick={() => navigate("/notifications")}
      onInfoManagementClick={() => navigate("/info-edit")}
      onFavoriteWorksClick={() => navigate("/favorite-works")}
    >
      {" "}
      <ScheduleFormTitle>
        {id ? "개인 일정 수정" : "개인 일정 등록"}
      </ScheduleFormTitle>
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
              value={formData.todo}
              onChange={(e) =>
                setFormData({ ...formData, todo: e.target.value })
              }
            />
          </FormField>
        </FormFieldRow>
        <FormFieldRow>
          <FormField>
            <FormLabel>메모</FormLabel>
            <FormTextarea
              value={formData.memo}
              onChange={(e) =>
                setFormData({ ...formData, memo: e.target.value })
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
    </PageContainer>
  );
};

export default ScheduleFormPage;
