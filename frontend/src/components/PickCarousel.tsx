import styled, { keyframes, css } from 'styled-components';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { performanceService } from '../services/PerformanceService';
import type { PerformanceRecommendationResponse } from '../services/PerformanceService';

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

const LoadingText = styled.div`
  text-align: center;
  color: #8B6852;
  font-size: 1rem;
  padding: 2rem;
`;

const ErrorText = styled.div`
  text-align: center;
  color: #8B6852;
  font-size: 1rem;
  padding: 2rem;
`;

const PickCarousel = () => {
  const navigate = useNavigate();
  const [recommendations, setRecommendations] = useState<Array<{id: number, name: string, poster: string}>>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        setLoading(true);
        setError(false);
        const response: PerformanceRecommendationResponse = await performanceService.getPerformanceRecommendation();
        
        if (response.result && response.result.recommendationList) {
          // API 응답 데이터를 컴포넌트에서 사용하는 형태로 변환
          const transformedData = response.result.recommendationList.map(item => ({
            id: item.id,
            name: item.name,
            poster: item.poster || `https://via.placeholder.com/300x400?text=${encodeURIComponent(item.name)}`
          }));
          setRecommendations(transformedData);
        }
      } catch (error) {
        console.error('추천 공연 데이터를 가져오는데 실패했습니다:', error);
        setError(true);
        setRecommendations([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, []);

  const posters = [...recommendations, ...recommendations];

  if (loading) {
    return (
      <div style={{width:'100vw', overflow:'hidden'}}>
        <Title>
          연뮤덕 Pick <span role="img" aria-label="paw">🐾</span>
        </Title>
        <LoadingText>추천 공연을 불러오는 중...</LoadingText>
      </div>
    );
  }

  if (error || recommendations.length === 0) {
    return (
      <div style={{width:'100vw', overflow:'hidden'}}>
        <Title>
          연뮤덕 Pick <span role="img" aria-label="paw">🐾</span>
        </Title>
        <ErrorText>추천 공연을 불러올 수 없습니다.</ErrorText>
      </div>
    );
  }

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
              alt={pick.name}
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