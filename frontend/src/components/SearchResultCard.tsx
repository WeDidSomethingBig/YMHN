import styled from "styled-components";

const CardList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  width: 100%;
`;

const Card = styled.div`
  display: flex;
  background: #fcf6e8;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  padding: 16px;
  gap: 16px;
  align-items: center;
  width: 100%;
`;

const Poster = styled.img`
  height: 100px;
  border-radius: 8px;
  object-fit: cover;
  background: #e9ecef;
`;

const Info = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
`;

const Title = styled.div`
  font-size: 20px;
  font-weight: bold;
  color: #8b6b4a;
`;

const DateRange = styled.div`
  font-size: 18px;
  color: #bca89b;
`;

const Place = styled.div`
  font-size: 16px;
  color: #bca89b;
`;

interface Show {
  id: number;
  title: string;
  dateRange: string;
  place: string;
  poster: string;
}

interface SearchResultCardProps {
  shows: Show[];
}

const SearchResultCard = ({ shows }: SearchResultCardProps) => {
  return (
    <CardList>
      {shows.map((show) => (
        <Card key={show.id}>
          <Poster src={show.poster} alt={show.title} />
          <Info>
            <Title>{show.title}</Title>
            <DateRange>{show.dateRange}</DateRange>
            <Place>{show.place}</Place>
          </Info>
        </Card>
      ))}
    </CardList>
  );
};

export default SearchResultCard; 