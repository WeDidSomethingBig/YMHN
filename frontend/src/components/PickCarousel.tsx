import styled from 'styled-components';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { performanceService } from '../services/PerformanceService';
import type { PerformanceRecommendationResponse } from '../services/PerformanceService';

const CarouselContainer = styled.div`
  width: 100%;
  position: relative;
  background: none;
  margin: 0.5rem 0 1rem 0;
  padding: 20px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Title = styled.div`
  font-size: 1.5rem;
  font-weight: 600;
  color: #8B6852;
  margin-bottom: 0.75rem;
  margin-top: 10px;
  margin-left: 20px;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  align-self: flex-start;
`;

const CarouselWrapper = styled.div`
  position: relative;
  width: 100%;
  max-width: 500px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Poster = styled.img`
  width: 12rem;
  height: 15rem;
  border-radius: 1.5rem;
  box-shadow: 0 0.4375rem 0.25rem rgba(0,0,0,0.5);
  object-fit: cover;
  cursor: pointer;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: scale(1.05);
  }
  
  @media (max-width: 360px) {
    width: 10.5rem;
    height: 13rem;
    border-radius: 1.25rem;
  }
`;

const NavigationButton = styled.button<{ direction: 'left' | 'right' }>`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  ${props => props.direction === 'left' ? 'left: calc(50% - 6rem - 75px);' : 'right: calc(50% - 6rem - 75px);'}
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #f0f0f0;
  border: none;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: #8b6852;
  transition: all 0.2s ease;
  z-index: 1000;
  user-select: none;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  
  &:hover {
    background: #e0e0e0;
    transform: translateY(-50%) scale(1.1);
  }
  
  &:active {
    transform: translateY(-50%) scale(0.95);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: translateY(-50%) scale(1);
  }
  
  &:focus {
    outline: 2px solid #8b6852;
    outline-offset: 2px;
  }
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
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        setLoading(true);
        setError(false);
        const response: PerformanceRecommendationResponse = await performanceService.getPerformanceRecommendation();
        
        if (response.result && response.result.recommendationList) {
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

  const handlePrevious = () => {
    const newIndex = currentIndex === 0 ? recommendations.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const handleNext = () => {
    const newIndex = currentIndex === recommendations.length - 1 ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  if (loading) {
    return (
      <CarouselContainer>
        <Title>
          연뮤덕 Pick <span role="img" aria-label="paw">🐾</span>
        </Title>
        <LoadingText>추천 공연을 불러오는 중...</LoadingText>
      </CarouselContainer>
    );
  }

  if (error || recommendations.length === 0) {
    return (
      <CarouselContainer>
        <Title>
          연뮤덕 Pick <span role="img" aria-label="paw">🐾</span>
        </Title>
        <ErrorText>추천 공연을 불러올 수 없습니다.</ErrorText>
      </CarouselContainer>
    );
  }

  const currentPick = recommendations[currentIndex];

  return (
    <CarouselContainer>
      <Title>
        연뮤덕 Pick <span role="img" aria-label="paw">🐾</span>
      </Title>
      <CarouselWrapper>
        <NavigationButton 
          direction="left" 
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handlePrevious();
          }}
          disabled={recommendations.length <= 1}
        >
          ‹
        </NavigationButton>
        
        <Poster
          src={currentPick.poster}
          alt={currentPick.name}
          onClick={() => navigate(`/performances/${currentPick.id}`)}
        />
        
        <NavigationButton 
          direction="right" 
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handleNext();
          }}
          disabled={recommendations.length <= 1}
        >
          ›
        </NavigationButton>
      </CarouselWrapper>
    </CarouselContainer>
  );
};

export default PickCarousel; 