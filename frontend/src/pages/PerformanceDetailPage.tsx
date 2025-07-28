import styled from 'styled-components';
import PageContainer from '../components/Layout/PageContainer';
import { useState } from 'react';

const TopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 16px;
  width: 100%;
`;

const BackBtn = styled.button`
  background: none;
  border: none;
  font-size: 32px;
  color: #A67C52;
  margin-left: 8px;
  cursor: pointer;
`;

const Logo = styled.div`
  flex: 1;
  text-align: center;
  font-size: 32px;
  font-family: 'Pretendard', sans-serif;
  font-weight: 700;
  color: #F9D77E;
  letter-spacing: 2px;
`;

const MenuBtn = styled.button`
  background: none;
  border: none;
  font-size: 32px;
  color: #A67C52;
  margin-right: 8px;
  cursor: pointer;
`;

const InfoRow = styled.div`
  display: flex;
  align-items: flex-start;
  margin-top: 24px;
  width: 100%;
`;

const Poster = styled.img`
  width: 140px;
  height: 180px;
  border-radius: 16px;
  object-fit: cover;
  margin-right: 24px;
`;

const InfoCol = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Status = styled.div`
  display: inline-block;
  background: #EC5655;
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  border-radius: 8px;
  padding: 4px 16px;
  margin-bottom: 4px;
`;

const Title = styled.div`
  font-size: 24px;
  font-weight: 700;
  color: #444;
`;

const Period = styled.div`
  font-size: 16px;
  color: #888;
`;

const Runtime = styled.div`
  font-size: 16px;
  color: #888;
`;

const HeartBtn = styled.button`
  background: none;
  border: none;
  font-size: 32px;
  color: #D9D9D9;
  margin-left: 8px;
  cursor: pointer;
`;

const TabRow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  margin: 32px 0 0 0;
  border-bottom: 1.5px solid #E0E0E0;
  width: 100%;
`;

const Tab = styled.button<{ active?: boolean }>`
  background: none;
  border: none;
  font-size: 20px;
  font-weight: 700;
  color: ${props => props.active ? '#8B6852' : '#BCA89B'};
  border-bottom: ${props => props.active ? '2.5px solid #8B6852' : 'none'};
  padding: 0 8px 8px 8px;
  cursor: pointer;
`;

const FilterRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 24px 0 16px 0;
  width: 100%;
`;

const FilterBtn = styled.button<{ active?: boolean }>`
  background: ${props => props.active ? '#FFF4CE' : '#F6F6F6'};
  color: #8B6852;
  border: none;
  border-radius: 20px;
  font-size: 18px;
  font-weight: 600;
  padding: 8px 24px;
  cursor: pointer;
  transition: background 0.2s;
`;

const SectionTitle = styled.div`
  font-size: 22px;
  font-weight: 700;
  color: #8B6852;
  margin: 32px 0 12px 0;
  width: 100%;
`;

const MonthGroup = styled.div`
  margin-bottom: 32px;
  width: 100%;
`;

const MonthTitle = styled.div`
  font-size: 20px;
  font-weight: 700;
  color: #8B6852;
  margin-bottom: 12px;
`;

const SessionCard = styled.div<{ selected?: boolean }>`
  background: #fff;
  border: 2px solid ${props => props.selected ? '#EC5655' : '#BCA89B'};
  border-radius: 16px;
  box-shadow: ${props => props.selected ? '0 4px 12px rgba(236,86,85,0.12)' : '0 2px 8px rgba(139,104,82,0.08)'};
  padding: 16px 20px;
  margin-bottom: 16px;
  display: flex;
  align-items: flex-start;
  gap: 12px;
`;

const Checkbox = styled.div<{ checked?: boolean }>`
  width: 28px;
  height: 28px;
  border-radius: 6px;
  border: 2.5px solid ${props => props.checked ? '#EC5655' : '#BCA89B'};
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 2px;
  font-size: 22px;
  color: #EC5655;
`;

const CardInfo = styled.div`
  flex: 1;
`;

const CardTitle = styled.div`
  font-size: 18px;
  font-weight: 700;
  color: #8B6852;
  margin-bottom: 4px;
`;

const CardCast = styled.div`
  font-size: 16px;
  color: #8B6852;
  margin-bottom: 2px;
  span {
    color: #EC5655;
    font-weight: 700;
  }
`;

const CardDate = styled.div`
  font-size: 15px;
  color: #8B6852;
`;

// 샘플 데이터
const show = {
  title: '[뮤지컬] 멤피스',
  status: '공연중',
  period: '2025.7.11(월) - 2025.10.7(수)',
  runtime: '155분',
  poster: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
};
const months = [
  {
    year: 2025,
    month: 7,
    sessions: [
      {
        id: 1,
        name: '마하고니',
        cast: ['이아름솔', '이유리', '김주희'],
        date: '2025년 7월 22일 (화) 20:00',
        selected: true,
      },
      {
        id: 2,
        name: '마하고니',
        cast: ['이아름솔', '이유리', '김주희'],
        date: '2025년 7월 22일 (화) 20:00',
        selected: false,
      },
    ],
  },
  {
    year: 2025,
    month: 8,
    sessions: [
      {
        id: 3,
        name: '마하고니',
        cast: ['이아름솔', '이유리', '김주희'],
        date: '2025년 7월 22일 (화) 20:00',
        selected: false,
      },
    ],
  },
];

const roles = [
  { id: 1, name: '오스카' },
  { id: 2, name: '보시' },
  { id: 3, name: '로스' },
  { id: 4, name: '엘리자베스' },
  { id: 5, name: '코지' },
  { id: 6, name: '윌리엄' },
];
const actors = [
  { id: 1, name: '김주희' },
  { id: 2, name: '정민주' },
  { id: 3, name: '이유리' },
];

const FilterButton = styled.button<{ selected?: boolean; yellow?: boolean }>`
  background: ${({ selected, yellow }) => selected ? (yellow ? '#FEECAA' : '#fff') : '#fff'};
  color: #8B6852;
  border: 1px solid #8B6852;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 600;
  padding: 4px 16px;
  margin-right: 8px;
  margin-bottom: 8px;
  cursor: pointer;
  transition: background 0.2s, border 0.2s;
`;

const PerformanceDetailPage = () => {
  const [tab, setTab] = useState<'회차정보' | '상세정보'>('회차정보');
  const [filter, setFilter] = useState<'날짜별' | '배우별'>('날짜별');
  const [selectedRole, setSelectedRole] = useState(roles[0].id);
  const [selectedActor, setSelectedActor] = useState(actors[0].id);

  // 배우별 탭에서 보여줄 회차 샘플 (실제론 필터링 필요)
  const filteredSessions = months.flatMap(month => month.sessions)
    .filter(session => filter === '배우별' ? session.cast.includes(actors.find(a => a.id === selectedActor)?.name || '') : true);

  return (
    <PageContainer>
      {/* MainSection, PageBg 등으로 감싸지 않고 바로 컨텐츠 렌더 */}
      {/* TopRow 삭제됨 */}
      <InfoRow>
        <Poster src={show.poster} alt={show.title} />
        <InfoCol>
          <Status>{show.status}</Status>
          <Title>{show.title}</Title>
          <Period>{show.period}</Period>
          <Runtime>공연시간 : {show.runtime}</Runtime>
          <HeartBtn>♡</HeartBtn>
        </InfoCol>
      </InfoRow>
      <TabRow>
        <Tab active={tab === '회차정보'} onClick={() => setTab('회차정보')}>회차정보</Tab>
        <Tab active={tab === '상세정보'} onClick={() => setTab('상세정보')}>상세정보</Tab>
      </TabRow>
      {tab === '회차정보' && (
        <>
          <FilterRow>
            <FilterBtn active={filter === '날짜별'} onClick={() => setFilter('날짜별')}>날짜별</FilterBtn>
            <FilterBtn active={filter === '배우별'} onClick={() => setFilter('배우별')}>배우별</FilterBtn>
          </FilterRow>
          {filter === '날짜별' && months.map(month => (
            <MonthGroup key={month.month}>
              <MonthTitle>{month.year}년 {month.month}월</MonthTitle>
              {month.sessions.map(session => (
                <SessionCard key={session.id} selected={session.selected}>
                  <Checkbox checked={session.selected}>{session.selected ? '✔' : ''}</Checkbox>
                  <CardInfo>
                    <CardTitle>이름 : {session.name}</CardTitle>
                    <CardCast>
                      캐스트 : {session.cast.map((c, i) => c === '이유리' ? <span key={i}>{c}</span> : c).join(', ')}
                    </CardCast>
                    <CardDate>날짜 : {session.date}</CardDate>
                  </CardInfo>
                </SessionCard>
              ))}
            </MonthGroup>
          ))}
          {filter === '배우별' && (
            <>
              <div style={{margin:'24px 0 8px 0', fontWeight:700, color:'#8B6852', fontSize:'20px'}}>배역</div>
              <div style={{display:'flex', flexWrap:'wrap', gap:'0'}}>
                {roles.map(role => (
                  <FilterButton key={role.id} selected={selectedRole === role.id} yellow={selectedRole === role.id} onClick={() => setSelectedRole(role.id)}>
                    {role.name}
                  </FilterButton>
                ))}
              </div>
              <div style={{margin:'24px 0 8px 0', fontWeight:700, color:'#8B6852', fontSize:'20px'}}>배우</div>
              <div style={{display:'flex', flexWrap:'wrap', gap:'0'}}>
                {actors.map(actor => (
                  <FilterButton key={actor.id} selected={selectedActor === actor.id} yellow={selectedActor === actor.id} onClick={() => setSelectedActor(actor.id)}>
                    {actor.name}
                  </FilterButton>
                ))}
              </div>
              <div style={{margin:'32px 0 0 0'}}>
                {filteredSessions.map(session => (
                  <SessionCard key={session.id} selected={session.selected}>
                    <Checkbox checked={session.selected}>{session.selected ? '✔' : ''}</Checkbox>
                    <CardInfo>
                      <CardTitle>이름 : {session.name}</CardTitle>
                      <CardCast>
                        캐스트 : {session.cast.map((c, i) => c === '이유리' ? <span key={i}>{c}</span> : c).join(', ')}
                      </CardCast>
                      <CardDate>날짜 : {session.date}</CardDate>
                    </CardInfo>
                  </SessionCard>
                ))}
              </div>
            </>
          )}
        </>
      )}
    </PageContainer>
  );
};

export default PerformanceDetailPage; 