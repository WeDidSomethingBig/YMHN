import styled from 'styled-components';
import PageContainer from '../components/Layout/PageContainer';
import SessionCard from '../components/SessionCard';
import type { SessionStatus } from '../components/SessionCard';
import { useParams } from 'react-router-dom';
import heartIcon from '../assets/heartIcon.svg';
import emptyHeartIcon from '../assets/emptyHeart.svg';
import { useState } from 'react';

const Container = styled.div`
  max-width: 412px;
  margin: 0 auto;
  background: #fff;
  min-height: 100vh;
  padding-bottom: 32px;
`;

const TopInfo = styled.div`
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 6px;
  margin: 12px 0 16px 0;
  padding: 0 18px 0 9px;
`;

const Poster = styled.img`
  width: 120px;
  height: 160px;
  border-radius: 8px;
  object-fit: cover;
  background: #eee;
`;

const InfoCol = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  position: relative;
`;

const ShowTitle = styled.div`
  font-size: 17px;
  font-weight: 700;
  color: #3F3F3F;
`;

const Status = styled.div`
  display: inline-block;
  background: #EC5655;
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  border-radius: 3px;
  padding: 2px 10px;
  margin-bottom: 4px;
  align-self: flex-start;
`;

const OpenInfo = styled.div`
  font-size: 10px;
  color: rgba(0,0,0,0.8);
  font-weight: 500;
  line-height: 18px;
  letter-spacing: 0%;
  margin-bottom: 0px;
`;

const TicketLink = styled.div`
  font-size: 10px;
  color: #000;
  font-weight: 500;
  line-height: 18px;
  letter-spacing: 0%;
  margin-bottom: 0px;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  min-width: 0;
`;

const LabelText = styled.span`
  white-space: nowrap;
  flex-shrink: 0;
`;

const LinkText = styled.span`
  color: #8B6852;
  text-decoration: underline;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
  min-width: 0;
`;

const HeartIcon = styled.img`
  position: absolute;
  top: 0;
  right: 0;
  width: 24px;
  height: 24px;
  cursor: pointer;
`;

const TabContainer = styled.div`
  display: flex;
  padding: 0 0px;
  margin: 0px 0 2px 0;
  border-bottom: 1px solid #E5E3D0;
  position: relative;
`;

const TabDivider = styled.div`
  width: 1px;
  height: 24px;
  background-color: #E5E3D0;
  margin: auto 0;
`;

const Tab = styled.div<{ isActive: boolean }>`
  padding: 12px 16px;
  font-size: 16px;
  font-weight: ${props => props.isActive ? '600' : '400'};
  color: ${props => props.isActive ? '#8B6852' : '#999'};
  cursor: pointer;
  line-height: 140%;
  letter-spacing: 0%;
  font-family: 'Pretendard', sans-serif;
`;

const SectionContainer = styled.div`
  padding: 0 20px;
`;

const MonthHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 24px 0 16px 0;
`;

const MonthTitle = styled.div`
  font-size: 18px;
  font-weight: 700;
  color: #8B6852;
`;


const FilterContainer = styled.div`
  display: flex;
  background: #F5F5F5;
  border-radius: 20px;
  padding: 4px;
  gap: 0;
  height: 38px;
  align-items: center;
`;

const FilterButton = styled.button<{ isActive: boolean }>`
  width: 60px;
  height: 30px;
  min-width: 60px;
  min-height: 20px;
  border-radius: 16px;
  border: none;
  outline: none;
  font-size: 11px;
  font-weight: 600;
  font-family: 'Pretendard', sans-serif;
  line-height: 20px;
  letter-spacing: -0.08px;
  cursor: pointer;
  background: ${props => props.isActive ? '#FEECAA' : 'transparent'};
  color: ${props => props.isActive ? '#8B6852' : '#999'};
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:focus {
    outline: none;
    box-shadow: none;
  }
`;

const SessionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 16px;
`;

const TicketingDetailPage = () => {
  const { ticketingId } = useParams();
  const [activeTab, setActiveTab] = useState<'sessions' | 'details'>('sessions');
  const [isLiked, setIsLiked] = useState(true); // 기본값은 좋아요 상태
  const [activeFilter, setActiveFilter] = useState<'all' | 'selected'>('all');
  
  // 샘플 데이터 (실제론 ticketingId로 fetch)
  const show = {
    title: '[뮤지컬] 등등곡',
    status: '공연중',
    poster: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
    openDate: '7월 28일(월) 오후 4시',
    openRound: '마지막 티켓팅',
    openPeriod: '8월 26일(화) ~ 9월 14일(일)',
    ticketLinks: [
      { label: '예스24', url: 'https://ticket.yes24.com/' },
      { label: '인터파크', url: 'https://ticket.interpark.com/' },
    ],
    sessions: [
      {
        id: 1,
        time: '2025년 7월 25일 (금) 20:00',
        cast: '김재범, 정재환, 박상혁, 박선영, 임태현',
        status: 'liked' as SessionStatus,
        isSelected: true,
      },
      {
        id: 2,
        time: '2025년 7월 26일 (토) 15:00',
        cast: '고상호, 안지환, 김서환, 정서안, 김준식',
        status: 'owned' as SessionStatus,
        isSelected: false,
      },
      {
        id: 3,
        time: '2025년 7월 26일 (토) 19:00',
        cast: '김재범, 김바다, 김서환, 박주혁, 김준식',
        status: 'normal' as SessionStatus,
        isSelected: false,
      },
      {
        id: 4,
        time: '2025년 7월 27일 (일) 14:00',
        cast: '안재영, 임준혁, 강찬, 박선영, 임태현',
        status: 'normal' as SessionStatus,
        isSelected: false,
      },
    ],
  };

  return (
    <PageContainer>
      <Container>
        <TopInfo>
          <Poster src={show.poster} alt={show.title} />
          <InfoCol>
            <Status>{show.status}</Status>
            <ShowTitle>{show.title}</ShowTitle>
            <OpenInfo>오픈일 : {show.openDate}</OpenInfo>
            <OpenInfo>오픈 차수 : {show.openRound}</OpenInfo>
            <OpenInfo>오픈 기간 : {show.openPeriod}</OpenInfo>
            {show.ticketLinks.map(link => (
              <TicketLink key={link.url}>
                <LabelText>{link.label} :</LabelText>
                <a href={link.url} target="_blank" rel="noopener noreferrer">
                  <LinkText>{link.url}</LinkText>
                </a>
              </TicketLink>
            ))}
            <HeartIcon 
              src={isLiked ? heartIcon : emptyHeartIcon} 
              alt="좋아요" 
              onClick={() => {
                setIsLiked(!isLiked);
                // TODO: API 호출 추가
                // if (isLiked) {
                //   // 좋아요 취소 API 호출
                //   // await unlikeShow(ticketingId);
                // } else {
                //   // 좋아요 추가 API 호출
                //   // await likeShow(ticketingId);
                // }
              }}
            />
          </InfoCol>
        </TopInfo>
        
        <TabContainer>
          <Tab 
            isActive={activeTab === 'sessions'} 
            onClick={() => setActiveTab('sessions')}
          >
            회차정보
          </Tab>
          <TabDivider />
          <Tab 
            isActive={activeTab === 'details'} 
            onClick={() => setActiveTab('details')}
          >
            상세정보
          </Tab>
        </TabContainer>
        
        {activeTab === 'sessions' && (
          <SectionContainer>
                         <MonthHeader>
               <MonthTitle>2025년 7월</MonthTitle>
               <FilterContainer>
                 <FilterButton 
                   isActive={activeFilter === 'all'}
                   onClick={() => setActiveFilter('all')}
                 >
                   전체
                 </FilterButton>
                 <FilterButton 
                   isActive={activeFilter === 'selected'}
                   onClick={() => setActiveFilter('selected')}
                 >
                   선택
                 </FilterButton>
               </FilterContainer>
             </MonthHeader>
            
            <SessionList>
              {show.sessions.map(session => (
                <SessionCard
                  key={session.id}
                  time={session.time}
                  cast={session.cast}
                  status={session.status}
                  isSelected={session.isSelected}
                />
              ))}
            </SessionList>
          </SectionContainer>
        )}
        
        {activeTab === 'details' && (
          <SectionContainer>
            <div style={{ padding: '20px', textAlign: 'center', color: '#999' }}>
              상세정보 내용이 여기에 표시됩니다.
            </div>
          </SectionContainer>
        )}
      </Container>
    </PageContainer>
  );
};

export default TicketingDetailPage; 