import styled from "styled-components";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// 스타일 컴포넌트들
const PageContainer = styled.div<{ background: string }>`
  min-height: 100vh;
  height: 100vh;
  background: url("/${props => props.background}") no-repeat center center;
  background-size: cover;
  position: relative;
  display: flex;
  flex-direction: column;
  transition: background 0.5s ease;
  overflow: hidden;
`;

const DarkOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(217, 217, 217, 0.4);
  z-index: 1;
`;

const CatCharacter = styled.div`
  position: fixed;
  bottom: 20px;
  right: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 10;
  
  &:hover {
    transform: scale(1.1);
  }
  
  &:active {
    transform: scale(0.95);
  }
`;

const CatImage = styled.img`
  width: 100px;
  height: 100px;
`;

const SpeechBubble = styled.div`
  position: absolute;
  bottom: 100px;
  right: 0px;
  background: white;
  border-radius: 20px;
  padding: 16px 20px;
  width: 250px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  font-size: 14px;
  color: #8b6852;
  font-weight: 600;
  line-height: 1.4;
  text-align: center;
  word-wrap: break-word;
  overflow-wrap: break-word;
  white-space: pre-wrap;
  z-index: 10;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    right: 20px;
    width: 0;
    height: 0;
    border-left: 10px solid transparent;
    border-right: 10px solid transparent;
    border-top: 10px solid white;
  }
`;

const Arrow = styled.img`
  position: absolute;
  width: 50px;
  height: 50px;
  z-index: 5;
  transition: all 0.3s ease;
`;

const AboutPage = () => {
  const navigate = useNavigate();
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [isStarted, setIsStarted] = useState(false);
  const [showGif, setShowGif] = useState(true);
  const [currentBackground, setCurrentBackground] = useState("About_Ticketting.svg");

  // 고양이의 설명 메시지들
  const messages = [
    "티켓팅을 설명하겠다냥!",
    "티켓팅 일정을 확인하고\n검색할 수 있다냥!",
    "캘린더에서 원하는 날짜를 선택하면\n티켓팅 정보를 볼 수 있다냥!",
    "하트 버튼을 누르면 좋아하는 공연을\n즐겨찾기에 추가할 수 있다냥!",
    "검색창에서 원하는 공연을\n빠르게 찾을 수 있다냥!",
    "이제 티켓팅을 시작해보라냥!",
    "공연 페이지를 설명하겠다냥!",
    "공연 목록을 확인하고\n상세 정보를 볼 수 있다냥!",
    "공연 일정과 장소 정보도\n확인할 수 있다냥!",
    "배우별 필터링을 통한\n검색이 가능하다 냥!",
    "공연 이미지를 통해\n공연 정보를 확인할 수 있다 냥!",
    "이제 공연을 둘러보라냥!",
    "티켓 페이지를 설명하겠다냥!",
    "내가 가진 티켓들을\n한눈에 볼 수 있다냥!",
    "티켓 상태와 사용 여부를\n확인할 수 있다냥!",
    "미소유 티켓 페이지를 설명하겠다냥!",
    "아직 구매하지 않은 티켓들과\n관심 공연을 확인할 수 있다냥!",
    "이제 미소유 티켓도 확인해보라냥!"
  ];

  useEffect(() => {
    // 페이지 로드 시 About.gif 재생
    const gifTimer = setTimeout(() => {
      setShowGif(false);
    }, 6300); // 3초 후 gif 숨김

    // gif 재생 완료 후 설명 시작
    const startTimer = setTimeout(() => {
      setIsStarted(true);
    }, 3500); // 3.5초 후 설명 시작

    return () => {
      clearTimeout(gifTimer);
      clearTimeout(startTimer);
    };
  }, []);

  // 화살표 위치를 결정하는 함수
  const getArrowPosition = (messageIndex: number) => {
    switch (messageIndex) {
      // 티켓팅 설명 (0-5) - 화살표 숨김
      case 0: return null; // "티켓팅을 설명하겠다냥!" - 화살표 없음
      case 1: return null; // "티켓팅 일정을 확인하고 검색할 수 있다냥!" - 화살표 없음
      case 2: return { top: '45%', left: '13%', transform: 'rotate(45deg)' }; // 캘린더
      case 3: return { top: '65%', left: '80%', transform: 'rotate(45deg)' }; // 하트 버튼
      case 4: return { top: '6%', left: '15%', transform: 'rotate(45deg)' }; // 검색창
      case 5: return null; // "이제 티켓팅을 시작해보라냥!" - 화살표 없음
      
      // 공연 페이지 설명 (6-10)
      case 6: return null;
      case 7: return null;
      case 8: return { top: '18%', left: '40%', transform: 'rotate(45deg)' };
      case 9: return  { top: '73%', left: '1%', transform: 'rotate(45deg)' };
      case 10: return  { top: '50%', left: '0.1%', transform: 'rotate(45deg)' };
      case 11: return null;

      // 티켓 페이지 설명 (11-14)
      case 12: return null;
      case 13: return { top: '38%', left: '5%', transform: 'rotate(45deg)' }; // 내 티켓들
      case 14: return { top: '45%', left: '68%', transform: 'rotate(45deg)' }; // 티켓 상태

      // 미소유 티켓 페이지 설명 (15-18)
      case 15: return null;
      case 16: return { top: '26%', left: '0%', transform: 'rotate(45deg)' }; // 미구매 티켓
      case 17: return null;
      default: return { top: '50%', left: '50%', transform: 'rotate(45deg)' };
    }
  };

  const handleCatClick = () => {
    if (isStarted) {
      // 마지막 메시지에서 한 번 더 클릭하면 이전 화면으로 돌아가기
      if (currentMessageIndex === messages.length-1) {
        navigate(-1);
        return;
      }
      
      const nextIndex = currentMessageIndex + 1;
      setCurrentMessageIndex(nextIndex);
      
      // 티켓팅 설명이 끝나면 배경을 공연 페이지로 변경
      if (currentMessageIndex === 5) { // "이제 티켓팅을 시작해보라냥!" 다음
        setCurrentBackground("About_Perform.svg");
      }

      // 공연 일정과 장소 정보 설명 시 배경 변경
      if (currentMessageIndex === 7) { // "공연 일정과 장소 정보도 확인할 수 있다냥!" 다음
        setCurrentBackground("About_Perform_Actor.svg");
      }

      // 공연 이미지와 설명 설명 시 배경 변경
      if (currentMessageIndex === 9) { // "공연 이미지와 설명을 공연 정보를 확인할 수 있다 냥!" 다음
        setCurrentBackground("About_Perform_Detail.svg");
      }

      // 공연 설명이 끝나면 배경을 티켓 페이지로 변경
      if (currentMessageIndex === 10) { // "이제 공연을 둘러보라냥!" 다음
        setCurrentBackground("About_Perform.svg");
      }

      if (currentMessageIndex === 11) { // "이제 공연을 둘러보라냥!" 다음
        setCurrentBackground("About_Ticket.svg");
      }

      
      // 티켓 상세 설명이 끝나면 배경을 미소유 티켓 페이지로 변경
      if (currentMessageIndex === 14) { // "티켓 상세 정보와 QR코드도 볼 수 있다냥!" 다음
        setCurrentBackground("About_Ticket_Unowned.svg");
      }
    }
  };

  return (
    <PageContainer background={currentBackground}>
      <DarkOverlay />
      
      {showGif && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'rgba(0, 0, 0, 0.8)'
        }}>
          <img 
            src="/About.gif" 
            alt="About Animation" 
            style={{
              maxWidth: '90%',
              maxHeight: '90%',
              objectFit: 'contain'
            }}
          />
        </div>
      )}
      
      {/* 화살표 표시 */}
      {isStarted && getArrowPosition(currentMessageIndex) && (
        <Arrow
          src="/arrow.svg"
          alt="화살표"
          style={getArrowPosition(currentMessageIndex)}
        />
      )}
      
      <CatCharacter onClick={handleCatClick}>
        <CatImage src="/AboutLogo.svg" alt="고양이 캐릭터" />
        {isStarted && (
          <SpeechBubble>
            {messages[currentMessageIndex]}
          </SpeechBubble>
        )}
      </CatCharacter>
    </PageContainer>
  );
};

export default AboutPage; 