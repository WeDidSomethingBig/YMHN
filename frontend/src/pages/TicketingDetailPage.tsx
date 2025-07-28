import styled from 'styled-components';
import PageContainer from '../components/Layout/PageContainer';
import { useParams } from 'react-router-dom';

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
  gap: 16px;
  margin: 32px 0 16px 0;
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
  gap: 8px;
`;

const ShowTitle = styled.div`
  font-size: 20px;
  font-weight: 700;
  color: #3F3F3F;
`;

const Status = styled.div`
  display: inline-block;
  background: #EC5655;
  color: #fff;
  font-size: 13px;
  font-weight: 700;
  border-radius: 3px;
  padding: 2px 10px;
  margin-bottom: 4px;
`;

const OpenInfo = styled.div`
  font-size: 13px;
  color: rgba(0,0,0,0.8);
  font-weight: 500;
  margin-bottom: 2px;
`;

const SectionTitle = styled.div`
  font-size: 20px;
  font-weight: 700;
  color: #8B6852;
  margin: 32px 0 12px 0;
`;

const SessionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const SessionCard = styled.div`
  background: #fff;
  border: 1px solid rgba(139,104,82,0.5);
  box-shadow: 0 2px 4px rgba(139,104,82,0.15);
  border-radius: 15px;
  padding: 16px 20px;
  display: flex;
  align-items: center;
  gap: 16px;
`;

const SessionTime = styled.div`
  font-size: 16px;
  font-weight: 700;
  color: #8B6852;
  min-width: 120px;
`;

const SessionCast = styled.div`
  font-size: 16px;
  color: #8B6852;
  font-weight: 600;
`;

const TicketingDetailPage = () => {
  const { ticketingId } = useParams();
  // 샘플 데이터 (실제론 ticketingId로 fetch)
  const show = {
    title: '[뮤지컬] 멤피스',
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
        highlight: true,
      },
      {
        id: 2,
        time: '2025년 7월 26일 (토) 15:00',
        cast: '고상호, 안지환, 김서환, 정서안, 김준식',
        highlight: false,
      },
      {
        id: 3,
        time: '2025년 7월 26일 (토) 19:00',
        cast: '김재범, 김바다, 김서환, 박주혁, 김준식',
        highlight: false,
      },
      {
        id: 4,
        time: '2025년 7월 27일 (일) 14:00',
        cast: '안재영, 임준혁, 강찬, 박선영, 임태현',
        highlight: false,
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
              <OpenInfo key={link.url}>
                <a href={link.url} target="_blank" rel="noopener noreferrer" style={{color:'#8B6852',textDecoration:'underline'}}>
                  {link.label} {link.url}
                </a>
              </OpenInfo>
            ))}
          </InfoCol>
        </TopInfo>
        <SectionTitle>회차 정보</SectionTitle>
        <SessionList>
          {show.sessions.map(session => (
            <SessionCard key={session.id} style={session.highlight ? {background:'#F7F6EC', border:'1.5px solid #E5E3D0'} : {}}>
              <SessionTime>{session.time}</SessionTime>
              <SessionCast>{session.cast}</SessionCast>
            </SessionCard>
          ))}
        </SessionList>
      </Container>
    </PageContainer>
  );
};

export default TicketingDetailPage; 