import styled from 'styled-components';

const Container = styled.div`
  width: 100%;
  background: linear-gradient(180deg, #FFFAEC 0%, #FDC0C5 100%);
  padding: 24px 0 32px 0;
`;

const Title = styled.div`
  font-size: 18px;
  font-weight: 600;
  color: #8B6852;
  margin-left: 24px;
  margin-bottom: 12px;
`;

const ScrollArea = styled.div`
  display: flex;
  flex-direction: row;
  gap: 16px;
  overflow-x: auto;
  padding: 0 24px;
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE and Edge */
  
  &::-webkit-scrollbar {
    display: none; /* Chrome, Safari, Opera */
  }
  
  /* 스크롤 스냅 기능 추가 */
  scroll-snap-type: x mandatory;
`;

const Card = styled.div`
  min-width: 160px;
  max-width: 160px;
  height: 200px;
  position: relative;
  flex-shrink: 0;
  scroll-snap-align: start;
  background: transparent;
`;

const Poster = styled.img`
  width: 140px;
  height: 150px;
  object-fit: cover;
  border-radius: 12px;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 2;
`;

const InfoSection = styled.div`
  position: absolute;
  bottom: 0;
  right: 0;
  width: 140px;
  height: 150px;
  background: #FFF;
  border-radius: 12px;
  padding: 16px;
  padding-top: 00px; /* 포스터 하단보다 더 아래쪽에 텍스트가 표시되도록 */
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  z-index: 1;
`;

const ShowTitle = styled.div`
  font-size: 12px;
  font-weight: 600;
  color: #000;
  margin-bottom: 6px;
  text-align: left;
  line-height: 1.2;
`;

const DateRange = styled.div`
  font-size: 8px;
  color: rgba(0,0,0,0.6);
  text-align: left;
  line-height: 1.3;
`;

// 샘플 데이터 - 실제 포스터 이미지로 업데이트
const top5 = [
  {
    id: 1,
    title: '위키드',
    poster: '/wicked-poster.jpg',
    dateRange: '2025.7.11(월) - 2025.10.7(수)',
  },
  {
    id: 2,
    title: '갓츠비',
    poster: '/gatsby-poster.jpg',
    dateRange: '2025.8.15(금) - 2025.11.20(목)',
  },
  {
    id: 3,
    title: '오페라의 유령',
    poster: '/wicked-poster.jpg', // 임시로 위키드 포스터 사용
    dateRange: '2025.9.1(월) - 2025.12.15(월)',
  },
  {
    id: 4,
    title: '라이온킹',
    poster: '/gatsby-poster.jpg', // 임시로 갓츠비 포스터 사용
    dateRange: '2025.7.20(일) - 2025.10.30(목)',
  },
  {
    id: 5,
    title: '노트르담 드 파리',
    poster: '/wicked-poster.jpg', // 임시로 위키드 포스터 사용
    dateRange: '2025.8.5(화) - 2025.11.25(화)',
  },
];

const Top5List = () => {
  return (
    <Container>
      <Title>인기 TOP 5</Title>
      <ScrollArea>
        {top5.map(show => (
          <Card key={show.id}>
            <Poster src={show.poster} alt={show.title} />
            <InfoSection>
              <ShowTitle>{show.title}</ShowTitle>
              <DateRange>{show.dateRange}</DateRange>
            </InfoSection>
          </Card>
        ))}
      </ScrollArea>
    </Container>
  );
};

export default Top5List; 