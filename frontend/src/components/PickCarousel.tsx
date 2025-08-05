import styled, { keyframes, css } from 'styled-components';
import React from 'react';
import { useNavigate } from 'react-router-dom';

const picks = [
  { id: 1, title: '멤피스', poster: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80' },
  { id: 2, title: '위키드', poster: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80' },
  { id: 3, title: '레미제라블', poster: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=80' },
  { id: 4, title: '오페라의 유령', poster: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80' },
  { id: 5, title: '노트르담 드 파리', poster: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=400&q=80' },
  { id: 6, title: '시카고', poster: 'https://images.unsplash.com/photo-1468071174046-657d9d351a40?auto=format&fit=crop&w=400&q=80' },
  { id: 7, title: '캣츠', poster: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80' },
];

const WaveCarousel = styled.div`
  width: 100vw;
  overflow: hidden;
  position: relative;
  background: none;
  margin: 0.5rem 0 1.5rem 0; /* 상단 마진을 줄임 */
  padding: 32px 0;
`;

const moveTrack = keyframes`
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
`;

const WaveTrack = styled.div`
  display: flex;
  width: 200%;
  animation: ${moveTrack} 10s linear infinite;
`;

const waveY = (idx: number) => keyframes`
  0% { transform: translateY(0); }
  20% { transform: translateY(${Math.sin(idx * 0.7) * 32}px); }
  50% { transform: translateY(0); }
  80% { transform: translateY(${-Math.sin(idx * 0.7) * 32}px); }
  100% { transform: translateY(0); }
`;

const Poster = styled.img<{ idx: number }>`
  width: 7.5rem;
  height: 9.375rem;
  border-radius: 1.5rem;
  box-shadow: 0 0.4375rem 0.25rem rgba(0,0,0,0.5);
  object-fit: cover;
  margin: 0 1.2rem;
  opacity: 0.9;
  animation: ${({ idx }) => css`${waveY(idx)} 2.5s ease-in-out infinite`};
  cursor: pointer;
  @media (max-width: 360px) {
    width: 6.5rem;
    height: 8rem;
    margin: 0 0.7rem;
    border-radius: 1.25rem;
  }
`;

const Title = styled.div`
  font-size: 1.5rem;
  font-weight: 600;
  color: #8B6852;
  margin-bottom: 0.75rem;
  margin-top: 10px;
  margin-left: 20px; /* 좌측 여백 추가 */
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const PickCarousel = () => {
  const navigate = useNavigate();
  const posters = [...picks, ...picks];
  return (
    <div style={{width:'100vw', overflow:'hidden'}}>
      <Title>
        연뮤덕 Pick <span role="img" aria-label="paw">🐾</span>
      </Title>
      <WaveCarousel>
        <WaveTrack>
          {posters.map((pick, idx) => (
            <Poster
              key={idx + pick.id}
              src={pick.poster}
              alt={pick.title}
              idx={idx}
              onClick={() => navigate(`/performances/${pick.id}`)}
            />
          ))}
        </WaveTrack>
      </WaveCarousel>
    </div>
  );
};

export default PickCarousel; 