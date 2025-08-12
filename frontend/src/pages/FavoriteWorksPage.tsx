import styled from "styled-components";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageContainer from "../components/Layout/PageContainer";
import { useAuth } from "../contexts/AuthContext";
import favWorksApiClient from "../services/FavoriteWorksApi";
import type { FavoriteWork } from "../services/FavoriteWorksApi";
import { useAuth } from "../contexts/AuthContext";

const PageWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 100vh;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const PageTitle = styled.h1`
  font-family: "Pretendard", sans-serif;
  font-style: normal;
  font-weight: 600;
  font-size: 24px;
  line-height: 140%;
  color: #8b6852;
  margin: 20px 0 40px 0;
  text-align: center;
`;

const WorksList = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 0 32px;
  box-sizing: border-box;

  @media (max-width: 480px) {
    padding: 0 16px;
    gap: 16px;
  }
`;

const WorkCard = styled.div`
  width: 100%;
  height: 88px;
  box-shadow: 0px 2px 6px 2px rgba(0, 0, 0, 0.15),
    0px 1px 2px rgba(0, 0, 0, 0.3);
  background: #fffaec;
  border-radius: 5px;
  display: flex;
  align-items: center;
  padding: 12px 16px;
  gap: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  box-sizing: border-box;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0px 4px 8px 2px rgba(0, 0, 0, 0.2),
      0px 2px 4px rgba(0, 0, 0, 0.4);
  }

  @media (max-width: 480px) {
    height: 76px;
    padding: 10px 12px;
    gap: 6px;
  }

  @media (max-width: 360px) {
    height: 70px;
    padding: 8px 10px;
    gap: 4px;
  }
`;

const WorkImage = styled.div<{ imageUrl?: string }>`
  width: 72px;
  height: 72px;
  background: ${(props) =>
    props.imageUrl ? `url(${props.imageUrl})` : "#F0F0F0"};
  background-size: cover;
  background-position: center;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: #8b6852;
  flex-shrink: 0;

  @media (max-width: 480px) {
    width: 60px;
    height: 60px;
    font-size: 20px;
  }

  @media (max-width: 360px) {
    width: 54px;
    height: 54px;
    font-size: 18px;
  }
`;

const WorkInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  padding: 10px;
  min-width: 0; // 텍스트 오버플로우 방지

  @media (max-width: 480px) {
    padding: 8px;
    gap: 2px;
  }

  @media (max-width: 360px) {
    padding: 6px;
    gap: 1px;
  }
`;

const WorkTitle = styled.div`
  font-family: "Pretendard", sans-serif;
  font-style: normal;
  font-weight: 600;
  font-size: 16px;
  line-height: 24px;
  color: #8b6852;
  text-transform: capitalize;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  @media (max-width: 480px) {
    font-size: 14px;
    line-height: 20px;
  }
`;

const WorkDate = styled.div`
  font-family: "Pretendard", sans-serif;
  font-style: normal;
  font-weight: 400;
  font-size: 15px;
  line-height: 24px;
  color: rgba(0, 0, 0, 0.5);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  @media (max-width: 480px) {
    font-size: 13px;
    line-height: 18px;
  }
`;

const WorkVenue = styled.div`
  font-family: "Pretendard", sans-serif;
  font-style: normal;
  font-weight: 400;
  font-size: 15px;
  line-height: 24px;
  color: rgba(0, 0, 0, 0.5);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  @media (max-width: 480px) {
    font-size: 13px;
    line-height: 18px;
  }
`;

const HeartIcon = styled.div`
  width: 26px;
  height: 26px;
  background: #ec5655;
  border: 2px solid #ec5655;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  &::before {
    content: "♥";
    color: white;
    font-size: 16px;
  }

  @media (max-width: 480px) {
    width: 22px;
    height: 22px;

    &::before {
      font-size: 14px;
    }
  }

  @media (max-width: 360px) {
    width: 20px;
    height: 20px;

    &::before {
      font-size: 12px;
    }
  }
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 300px;
  color: #8b6852;
  font-family: "Pretendard", sans-serif;
  font-size: 16px;
  text-align: center;
`;

const FavoriteWorksPage = () => {
  const navigate = useNavigate();
  const { userId } = useAuth();

  // console.log("FavoriteWorksPage 렌더링됨");

  const [favoriteWorks, setFavoriteWorks] = useState<FavoriteWork[]>([]);
  const [loading, setLoading] = useState(true);

  // 로그인 상태 체크 및 리다이렉트
  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }
  }, [isLoggedIn, navigate]);

  // 로그인되지 않은 경우 렌더링하지 않음
  if (!isLoggedIn) {
    return null;
  }

  // 관심 작품 데이터 가져오기
  const fetchFavoriteWorks = async () => {
    setLoading(true);
    try {
      const works = await favWorksApiClient.getFavoriteWorks();
      // console.log("관심 작품 데이터:", works);
      setFavoriteWorks(works);
    } catch (error) {
      console.error("관심 작품 데이터 가져오기 오류:", error);
      // 오류 시 빈 배열로 설정
      setFavoriteWorks([]);
    } finally {
      setLoading(false);
    }
  };

  // 페이지 로드 시 데이터 가져오기
  useEffect(() => {
    fetchFavoriteWorks();
  }, []);

  const handleWorkClick = (workId: number) => {
    // console.log("관심 작품 클릭:", workId);
    navigate(`/performances/${workId}`);
  };

  const handleBackClick = () => {
    navigate(-1);
  };

  return (
    <PageContainer
      userName="OOO님"
      hasNotification={false}
      isLoggedIn={!!userId}
      onNotificationClick={() => navigate("/notifications")}
      onInfoManagementClick={() => navigate("/info-edit")}
      onFavoriteWorksClick={() => navigate("/favorite-works")}
    >
      <PageWrapper>
        <PageTitle>관심 작품</PageTitle>

        <WorksList>
          {loading ? (
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "200px",
                color: "#8b6852",
                fontSize: "16px",
              }}
            >
              데이터를 불러오는 중...
            </div>
          ) : favoriteWorks.length > 0 ? (
            favoriteWorks.map((work) => (
              <WorkCard key={work.id} onClick={() => handleWorkClick(work.id)}>
                <WorkImage imageUrl={work.poster}>
                  {!work.poster && "🎭"}
                </WorkImage>

                <WorkInfo>
                  <WorkTitle>{work.name}</WorkTitle>
                  <WorkDate>
                    {work.startDateTime}~{work.endDateTime}
                  </WorkDate>
                  <WorkVenue>{work.place}</WorkVenue>
                </WorkInfo>

                <HeartIcon />
              </WorkCard>
            ))
          ) : (
            <EmptyState>
              <div style={{ fontSize: "48px", marginBottom: "16px" }}>💔</div>
              <div>아직 관심 작품이 없습니다</div>
              <div
                style={{
                  fontSize: "14px",
                  marginTop: "8px",
                  color: "rgba(0,0,0,0.5)",
                }}
              >
                좋아하는 작품을 추가해보세요
              </div>
            </EmptyState>
          )}
        </WorksList>
      </PageWrapper>
    </PageContainer>
  );
};

export default FavoriteWorksPage;
