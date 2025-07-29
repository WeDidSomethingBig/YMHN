import { useState } from 'react';
import styled from 'styled-components';
import { theme } from '../styles/GlobalStyles';
import { useNavigate } from 'react-router-dom';

// 헤더 스타일
const Header = styled.header`
  width: 100vw;
  max-width: 100vw;
  height: 68px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  position: relative;
  z-index: 10;
  border-bottom: 0;
  padding: 0 18px;
  box-sizing: border-box;
`;
const HeaderSide = styled.div`
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
`;
const BackButton = styled.button`
  width: 44px;
  height: 44px;
  background: none;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 2rem;
  color: #B89675;
`;
const LogoImg = styled.img`
  height: 56px;
  object-fit: contain;
  display: block;
  margin: 0 auto;
`;
const UserIcon = styled.img`
  width: 32px;
  height: 32px;
  object-fit: contain;
`;

// 기존 스타일 및 컴포넌트...
const Container = styled.div`
  width: 100vw;
  min-height: 100vh;
  background: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: 'Pretendard', sans-serif;
`;

const Title = styled.h2`
  color: #8B6852;
  font-size: 1.5rem;
  font-weight: 600;
  margin: 32px 0 16px 0;
  text-align: center;
`;

const FormBox = styled.div`
  width: 94%;
  max-width: 400px;
  background: #FFFDF7;
  border: 1.5px solid #8B6852;
  border-radius: 15px;
  padding: 24px 16px 16px 16px;
  margin-bottom: 32px;
  box-sizing: border-box;
`;

const Row = styled.div`
  display: flex;
  gap: 4%;
  margin-bottom: 18px;
`;

const Label = styled.label`
  color: #8B6852;
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 4px;
`;

const Input = styled.input`
  width: 100%;
  height: 2.3rem;
  border: 1px solid #8B6852;
  border-radius: 7px;
  background: #FFFFFD;
  font-size: 1rem;
  font-family: 'Pretendard', sans-serif;
  font-weight: 500;
  color: #000;
  padding: 0 12px;
  box-sizing: border-box;
`;

const Textarea = styled.textarea`
  width: 100%;
  min-height: 120px;
  border: 1px solid #8B6852;
  border-radius: 7px;
  background: #FFFFFD;
  font-size: 1rem;
  font-family: 'Pretendard', sans-serif;
  font-weight: 500;
  color: #000;
  padding: 10px 12px;
  box-sizing: border-box;
  resize: vertical;
`;

const ButtonRow = styled.div`
  display: flex;
  justify-content: center;
  gap: 24px;
  margin-top: 32px;
`;

const SaveButton = styled.button`
  min-width: 120px;
  height: 44px;
  background: #FEECAA;
  border: 1.5px solid #8B6852;
  border-radius: 12px;
  color: #8B6852;
  font-size: 1.3rem;
  font-weight: 700;
  font-family: 'Pretendard', sans-serif;
  box-shadow: 0px 4px 4px rgba(139, 104, 82, 0.25);
  cursor: pointer;
`;

const DeleteButton = styled.button`
  min-width: 120px;
  height: 44px;
  background: #E0E0E0;
  border: 1.5px solid #8B6852;
  border-radius: 12px;
  color: #8B6852;
  font-size: 1.3rem;
  font-weight: 700;
  font-family: 'Pretendard', sans-serif;
  box-shadow: 0px 4px 4px rgba(139, 104, 82, 0.15);
  cursor: pointer;
`;

interface ScheduleFormPageProps {
  mode?: 'create' | 'edit';
  initialData?: {
    date: string;
    time: string;
    todo: string;
    memo: string;
  };
  onSave?: (data: { date: string; time: string; todo: string; memo: string }) => void;
  onDelete?: () => void;
}

const ScheduleFormPage = ({
  mode = 'create',
  initialData = { date: '', time: '', todo: '', memo: '' },
  onSave,
  onDelete,
}: ScheduleFormPageProps) => {
  const [date, setDate] = useState(initialData.date);
  const [time, setTime] = useState(initialData.time);
  const [todo, setTodo] = useState(initialData.todo);
  const [memo, setMemo] = useState(initialData.memo);
  const navigate = useNavigate();

  // 날짜 요일 표시
  const getDayOfWeek = (dateStr: string) => {
    if (!dateStr) return '';
    const days = ['일', '월', '화', '수', '목', '금', '토'];
    const d = new Date(dateStr);
    return `(${days[d.getDay()]})`;
  };

  return (
    <Container>
      <Header>
        <HeaderSide>
          <BackButton onClick={() => navigate(-1)} aria-label="뒤로가기">
            &#8592;
          </BackButton>
        </HeaderSide>
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
          <LogoImg src="/Logo.svg" alt="로고" />
        </div>
        <HeaderSide>
          <UserIcon src="/User.svg" alt="유저" />
        </HeaderSide>
      </Header>
      <Title>{mode === 'edit' ? '개인 일정 수정' : '개인 일정 등록'}</Title>
      <FormBox>
        <Row style={{ gap: '4%' }}>
          <div style={{ flex: 1 }}>
            <Label htmlFor="date">날짜</Label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              style={{ marginBottom: 4 }}
            />
            <div style={{ color: '#000', fontWeight: 500, fontSize: '0.95rem', marginTop: 2 }}>
              {date ? `${date} ${getDayOfWeek(date)}` : ''}
            </div>
          </div>
          <div style={{ flex: 1 }}>
            <Label htmlFor="time">시간</Label>
            <Input
              id="time"
              type="time"
              value={time}
              onChange={e => setTime(e.target.value)}
            />
          </div>
        </Row>
        <div style={{ marginBottom: 18 }}>
          <Label htmlFor="todo">할 일</Label>
          <Input
            id="todo"
            type="text"
            value={todo}
            onChange={e => setTodo(e.target.value)}
            placeholder="할 일을 입력하세요"
          />
        </div>
        <div>
          <Label htmlFor="memo">메모</Label>
          <Textarea
            id="memo"
            value={memo}
            onChange={e => setMemo(e.target.value)}
            placeholder="메모를 입력하세요"
            rows={6}
          />
        </div>
      </FormBox>
      <ButtonRow>
        {mode === 'edit' && (
          <DeleteButton type="button" onClick={onDelete}>
            삭제
          </DeleteButton>
        )}
        <SaveButton
          type="button"
          onClick={() => onSave && onSave({ date, time, todo, memo })}
        >
          저장
        </SaveButton>
      </ButtonRow>
    </Container>
  );
};

export default ScheduleFormPage; 