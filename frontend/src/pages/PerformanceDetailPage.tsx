import styled from "styled-components";
import HeaderNavigation from "../components/Layout/HeaderNavigation";
import SessionCard from "../components/SessionCard";
import type { SessionStatus } from "../components/SessionCard";
import { useParams, useNavigate } from "react-router-dom";
import heartIcon from "../assets/heartIcon.svg";
import emptyHeartIcon from "../assets/emptyHeart.svg";
import { useState, useEffect, useMemo, useCallback } from "react";
import {
  performanceService,
  type PerformanceDetailResponse,
} from "../services/PerformanceService";
import { wishlistService } from "../services/wishlistService";
import { PreferenceService } from "../services/PreferenceService";
import Modal from "../components/Modal";
import React from "react"; // Added missing import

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
  color: #3f3f3f;
`;

const Status = styled.div`
  display: inline-block;
  background: #ec5655;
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
  color: rgba(0, 0, 0, 0.8);
  font-weight: 500;
  line-height: 18px;
  letter-spacing: 0%;
  margin-bottom: 0px;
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
  border-bottom: 1px solid #e5e3d0;
  position: relative;
`;

const TabDivider = styled.div`
  width: 1px;
  height: 24px;
  background-color: #e5e3d0;
  margin: auto 0;
`;

const Tab = styled.div<{ isActive: boolean }>`
  padding: 12px 16px;
  font-size: 16px;
  font-weight: ${(props) => (props.isActive ? "600" : "400")};
  color: ${(props) => (props.isActive ? "#8B6852" : "#999")};
  cursor: pointer;
  line-height: 140%;
  letter-spacing: 0%;
  font-family: "Pretendard", sans-serif;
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
  color: #8b6852;
`;

const FilterContainer = styled.div`
  display: flex;
  background: #f5f5f5;
  border-radius: 20px;
  padding: 4px;
  gap: 0;
  height: 38px;
  align-items: center;
`;

const FilterButton = styled.button<{ isActive: boolean }>`
  width: 50px;
  height: 26px;
  min-width: 50px;
  min-height: 26px;
  border-radius: 13px;
  border: none;
  outline: none;
  font-size: 10px;
  font-weight: 600;
  font-family: "Pretendard", sans-serif;
  line-height: 16px;
  letter-spacing: -0.08px;
  cursor: pointer;
  background: ${(props) => (props.isActive ? "#FEECAA" : "transparent")};
  color: ${(props) => (props.isActive ? "#8B6852" : "#999")};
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

const RoleFilterContainer = styled.div`
  margin: 24px 0 16px 0;
`;

const RoleFilterTitle = styled.div`
  font-size: 16px;
  font-weight: 700;
  color: #8b6852;
  margin-bottom: 12px;
`;

const RoleFilterButtons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const RoleFilterButton = styled.button<{ isSelected: boolean }>`
  padding: 8px 16px;
  border-radius: 20px;
  border: 1px solid #8b6852;
  background: ${(props) => (props.isSelected ? "#FEECAA" : "#fff")};
  color: #8b6852;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
`;

// TopInfo를 별도 컴포넌트로 분리하여 메모이제이션
const TopInfoSection = React.memo(({ 
  show, 
  isLiked, 
  onLikeToggle 
}: { 
  show: {
    title?: string;
    status?: string;
    poster?: string;
    startDate?: string;
    endDate?: string;
    runTime?: string;
    genre?: string;
  } | null; 
  isLiked: boolean; 
  onLikeToggle: () => void; 
}) => (
  <TopInfo>
    <Poster src={show?.poster} alt={show?.title || "공연 포스터"} />
    <InfoCol>
      <Status>{show?.status}</Status>
      <ShowTitle>{show?.title}</ShowTitle>
      <OpenInfo>
        공연기간 : {show?.startDate} ~ {show?.endDate}
      </OpenInfo>
      <OpenInfo>공연시간 : {show?.runTime}</OpenInfo>
      <OpenInfo>장르 : {show?.genre}</OpenInfo>
      <HeartIcon
        src={isLiked ? heartIcon : emptyHeartIcon}
        alt="좋아요"
        onClick={onLikeToggle}
      />
    </InfoCol>
  </TopInfo>
), (prevProps, nextProps) => {
  // 공연 기본 정보가 변경되지 않았으면 리렌더링 방지
  // 실제 값이 변경되었을 때만 리렌더링
  if (prevProps.isLiked !== nextProps.isLiked) return false;
  
  const prevShow = prevProps.show;
  const nextShow = nextProps.show;
  
  if (!prevShow && !nextShow) return true;
  if (!prevShow || !nextShow) return false;
  
  return (
    prevShow.title === nextShow.title &&
    prevShow.status === nextShow.status &&
    prevShow.poster === nextShow.poster &&
    prevShow.startDate === nextShow.startDate &&
    prevShow.endDate === nextShow.endDate &&
    prevShow.runTime === nextShow.runTime &&
    prevShow.genre === nextShow.genre
  );
});

TopInfoSection.displayName = 'TopInfoSection';

// TabContainer를 별도 컴포넌트로 분리하여 메모이제이션
const TabSection = React.memo(({ 
  activeTab, 
  onTabChange 
}: { 
  activeTab: "sessions" | "details"; 
  onTabChange: (tab: "sessions" | "details") => void; 
}) => (
  <TabContainer>
    <Tab
      isActive={activeTab === "sessions"}
      onClick={() => onTabChange("sessions")}
    >
      회차정보
    </Tab>
    <TabDivider />
    <Tab
      isActive={activeTab === "details"}
      onClick={() => onTabChange("details")}
    >
      상세정보
    </Tab>
  </TabContainer>
), (prevProps, nextProps) => {
  // activeTab이 변경되지 않았으면 리렌더링 방지
  return prevProps.activeTab === nextProps.activeTab;
});

TabSection.displayName = 'TabSection';

const PerformanceDetailPage = () => {
  const { id } = useParams();
  const performanceId = id; // id를 performanceId로 사용
  const [activeTab, setActiveTab] = useState<"sessions" | "details">(
    "sessions"
  );
  const [isLiked, setIsLiked] = useState(false);
  const [activeFilter, setActiveFilter] = useState<"date" | "cast">("date");
  const [selectedRole, setSelectedRole] = useState<string>("");
  const [selectedActor, setSelectedActor] = useState<string>("");
  const [performanceData, setPerformanceData] =
    useState<PerformanceDetailResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatingSession, setUpdatingSession] = useState<number | null>(null);
  const [modalConfig, setModalConfig] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    type: "success" | "error" | "warning";
  }>({
    isOpen: false,
    title: "",
    message: "",
    type: "success",
  });

  const navigate = useNavigate();

  // 세션 상태만 업데이트하는 최적화된 함수
  const updateSessionStatus = useCallback((sessionId: number, newStatus: "WISH" | "OWNED" | "NONE") => {
    setPerformanceData((prevData) => {
      if (!prevData) return prevData;
      
      const updatedSessions = prevData.result.sessions.map((session) =>
        session.sessionId === sessionId
          ? { ...session, sessionStatus: newStatus }
          : session
      );
      
      // 객체 참조가 변경된 경우에만 새 객체 생성
      if (updatedSessions === prevData.result.sessions) {
        return prevData;
      }
      
      return {
        ...prevData,
        result: {
          ...prevData.result,
          sessions: updatedSessions,
        },
      };
    });
  }, []);

  // 세션 클릭 핸들러 최적화
  const handleSessionClick = useCallback(async (
    sessionId: number,
    currentStatus: SessionStatus
  ) => {
    if (!performanceData) return;

    try {
      const token = localStorage.getItem("accessToken");
      if (!token) {
        setModalConfig({
          isOpen: true,
          title: "로그인이 필요합니다",
          message: "위시리스트 기능을 사용하려면 로그인이 필요합니다.",
          type: "error",
        });
        return;
      }

      setUpdatingSession(sessionId);

      if (currentStatus === "normal") {
        // NONE 상태일 때 위시리스트에 추가
        await wishlistService.addToWishlist(sessionId);

        // 성공적으로 등록되면 로컬 상태 업데이트
        updateSessionStatus(sessionId, "WISH");

        // 성공 모달 표시
        setModalConfig({
          isOpen: true,
          title: "위시리스트 추가 완료",
          message: "선택한 회차가 위시리스트에 추가되었습니다.",
          type: "success",
        });
      } else if (currentStatus === "liked") {
        // LIKED 상태일 때 위시리스트에서 삭제
        await wishlistService.removeFromWishlist(sessionId);

        // 성공적으로 삭제되면 로컬 상태 업데이트
        updateSessionStatus(sessionId, "NONE");

        // 성공 모달 표시
        setModalConfig({
          isOpen: true,
          title: "위시리스트 삭제 완료",
          message: "선택한 회차가 위시리스트에서 삭제되었습니다.",
          type: "success",
        });
      }
    } catch (error: any) {
      console.error("위시리스트 작업 실패:", error);

      // 에러 코드에 따른 모달 메시지 설정
      let title = "오류 발생";
      let message = "위시리스트 작업 중 오류가 발생했습니다.";
      let type: "success" | "error" | "warning" = "error";

      if (error.response?.data) {
        const { status, code, message: errorMessage } = error.response.data;
        if (status === 409 && code === 5001) {
          title = "이미 등록된 회차";
          message = "이미 위시리스트에 등록된 회차입니다.";
          type = "warning";
        } else if (status === 403 || (status === 401 && code === 3006)) {
          title = "로그인이 필요합니다";
          message = "위시리스트 기능을 사용하려면 로그인이 필요합니다.";
          type = "error";
        } else {
          title = "오류 발생";
          message = errorMessage || "위시리스트 작업 중 오류가 발생했습니다.";
          type = "error";
        }
      }

      setModalConfig({
        isOpen: true,
        title,
        message,
        type,
      });
    } finally {
      setUpdatingSession(null);
    }
  }, [performanceData, updateSessionStatus]);

  // 모달 닫기 핸들러 최적화
  const handleCloseModal = useCallback(() => {
    setModalConfig((prev) => ({ ...prev, isOpen: false }));
  }, []);

  // 좋아요 토글 핸들러 최적화
  const handleLikeToggle = useCallback(async () => {
    try {
      // 로그인 상태 확인
      const token = localStorage.getItem("accessToken");
      if (!token) {
        setModalConfig({
          isOpen: true,
          title: "로그인이 필요합니다",
          message: "좋아요 기능을 사용하려면 로그인이 필요합니다.",
          type: "error",
        });
        return;
      }

      // API 호출
      await PreferenceService.togglePreference(
        performanceData!.result.performance.id,
        isLiked
      );

      // 성공 시 상태 업데이트
      setIsLiked(!isLiked);

      // 성공 모달 표시
      setModalConfig({
        isOpen: true,
        title: isLiked ? "좋아요 취소 완료" : "좋아요 등록 완료",
        message: isLiked
          ? "좋아요가 취소되었습니다."
          : "좋아요가 등록되었습니다.",
        type: "success",
      });
    } catch (error: any) {
      console.error("좋아요 작업 실패:", error);

      // 에러 코드에 따른 모달 메시지 설정
      let title = "오류 발생";
      let message = "좋아요 작업 중 오류가 발생했습니다.";
      let type: "success" | "error" | "warning" = "error";

      if (error.response?.data) {
        const {
          status,
          code,
          message: errorMessage,
        } = error.response.data;

        if (status === 409 && code === 3004) {
          title = "이미 등록된 공연";
          message = "이미 좋아요가 등록된 공연입니다.";
          type = "warning";
        } else if (status === 404 && code === 3005) {
          title = "존재하지 않는 공연";
          message = "존재하지 않는 공연입니다.";
          type = "error";
        } else if (status === 401 && code === 3006) {
          title = "로그인이 필요합니다";
          message = "좋아요 기능을 사용하려면 로그인이 필요합니다.";
          type = "error";
        } else if (status === 500 && code === 9000) {
          title = "서버 오류";
          message = "내부 서버 오류가 발생했습니다.";
          type = "error";
        } else {
          title = "오류 발생";
          message =
            errorMessage || "좋아요 작업 중 오류가 발생했습니다.";
          type = "error";
        }
      } else if (error.message === "로그인이 필요합니다.") {
        title = "로그인이 필요합니다";
        message = "좋아요 기능을 사용하려면 로그인이 필요합니다.";
        type = "error";
      }

      setModalConfig({
        isOpen: true,
        title,
        message,
        type,
      });
    }
  }, [isLiked, performanceData?.result.performance.id]);

  // 초기 데이터 로드 - performanceId가 변경될 때만
  useEffect(() => {
    const fetchInitialData = async () => {
      if (!performanceId) {
        setError("공연 ID가 없습니다.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const data = await performanceService.getPerformanceDetailByDate(
          parseInt(performanceId)
        );
        setPerformanceData(data);
        setIsLiked(data.result.performance.is_preferred);
      } catch (err) {
        console.error("Error fetching performance detail:", err);
        setError("공연 정보를 불러오는데 실패했습니다.");
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
  }, [performanceId]);

  // 배우별 필터링 시에만 API 호출
  useEffect(() => {
    const fetchCastData = async () => {
      if (!performanceId || activeFilter !== "cast") return;

      try {
        setLoading(true);
        const data = await performanceService.getPerformanceDetailByCast(
          parseInt(performanceId),
          selectedRole,
          selectedActor || undefined
        );
        
        // 세션 데이터만 업데이트하고 공연 기본 정보는 유지
        setPerformanceData((prevData) => {
          if (!prevData) return data;
          
          return {
            ...prevData,
            result: {
              ...prevData.result,
              sessions: data.result.sessions,
              roles: data.result.roles,
            },
          };
        });
      } catch (err) {
        console.error("Error fetching cast data:", err);
        setError("배우 정보를 불러오는데 실패했습니다.");
      } finally {
        setLoading(false);
      }
    };

    fetchCastData();
  }, [performanceId, activeFilter, selectedRole, selectedActor]);

  // 세션을 달별로 그룹화하는 함수 최적화
  const groupSessionsByMonth = useCallback((sessions: any[]) => {
    const grouped: { [key: string]: { title: string; sessions: any[] } } = {};

    sessions.forEach((session) => {
      // date와 time을 결합하여 날짜 객체 생성
      const dateTimeStr = `${session.time}`;
      const date = new Date(dateTimeStr);

      if (isNaN(date.getTime())) {
        // 날짜 파싱에 실패한 경우 기본 그룹에 추가
        const defaultKey = "default";
        if (!grouped[defaultKey]) {
          grouped[defaultKey] = {
            title: "기타",
            sessions: [],
          };
        }
        grouped[defaultKey].sessions.push(session);
        return;
      }

      const monthKey = `${date.getFullYear()}-${String(
        date.getMonth() + 1
      ).padStart(2, "0")}`;
      const monthTitle = `${date.getFullYear()}년 ${date.getMonth() + 1}월`;

      if (!grouped[monthKey]) {
        grouped[monthKey] = {
          title: monthTitle,
          sessions: [],
        };
      }

      grouped[monthKey].sessions.push(session);
    });

    // 날짜순으로 정렬
    return Object.values(grouped).sort((a, b) => {
      if (a.title === "기타") return 1;
      if (b.title === "기타") return -1;

      const dateA = new Date(a.sessions[0].time);
      const dateB = new Date(b.sessions[0].time);
      return dateA.getTime() - dateB.getTime();
    });
  }, []);

  // 공연 기본 정보만 메모이제이션 (세션 정보 제외)
  const performanceInfo = useMemo(() => {
    if (!performanceData) return null;
    
    return {
      title: performanceData.result.performance.name,
      status: performanceData.result.performance.state,
      poster: performanceData.result.performance.poster,
      startDate: performanceData.result.performance.startDateTime,
      endDate: performanceData.result.performance.endDateTime,
      runTime: performanceData.result.performance.runTime,
      genre: performanceData.result.performance.genre,
      infoImages: performanceData.result.performance.infoImg,
      isPreferred: performanceData.result.performance.is_preferred,
    };
  }, [
    performanceData?.result.performance.name,
    performanceData?.result.performance.state,
    performanceData?.result.performance.poster,
    performanceData?.result.performance.startDateTime,
    performanceData?.result.performance.endDateTime,
    performanceData?.result.performance.runTime,
    performanceData?.result.performance.genre,
    performanceData?.result.performance.infoImg,
    performanceData?.result.performance.is_preferred,
  ]);

  // 역할 정보만 메모이제이션
  const rolesInfo = useMemo(() => {
    if (!performanceData) return [];
    
    return performanceData.result.roles.filter(
      (role) => role.roleName.trim() !== ""
    );
  }, [performanceData?.result.roles]);

  // 세션 정보만 메모이제이션
  const sessionsInfo = useMemo(() => {
    if (!performanceData) return [];
    
    return performanceData.result.sessions.map((session) => ({
      id: session.sessionId,
      time: `${session.date} ${session.time}`,
      cast: session.actors.replace(/^,\s*/, "").trim(),
      status:
        session.sessionStatus === "WISH"
          ? "liked"
          : session.sessionStatus === "OWNED"
          ? "owned"
          : ("normal" as SessionStatus),
      isSelected: session.sessionStatus === "WISH",
    }));
  }, [performanceData?.result.sessions]);

  // 날짜별 필터링 시 달별로 그룹화된 세션 최적화
  const groupedSessions = useMemo(() => {
    if (!sessionsInfo || activeFilter !== "date") return [];
    return groupSessionsByMonth(sessionsInfo);
  }, [activeFilter, sessionsInfo, groupSessionsByMonth]);

  // 필터 변경 핸들러 최적화
  const handleFilterChange = useCallback((filter: "date" | "cast") => {
    // 같은 필터를 다시 클릭하는 경우 무시
    if (activeFilter === filter) return;
    
    setActiveFilter(filter);
    
    // 배우별 필터로 변경할 때만 상태 초기화
    if (filter === "cast") {
      setSelectedRole("");
      setSelectedActor("");
    }
  }, [activeFilter]);

  // 역할 선택 핸들러 최적화
  const handleRoleSelect = useCallback((roleName: string) => {
    if (selectedRole === roleName) {
      setSelectedRole("");
    } else {
      setSelectedRole(roleName);
    }
    setSelectedActor("");
  }, [selectedRole]);

  // 배우 선택 핸들러 최적화
  const handleActorSelect = useCallback((actorName: string) => {
    setSelectedActor(actorName);
  }, []);

  // 로딩 중일 때 표시
  if (loading) {
    return (
      <>
        <HeaderNavigation onBack={() => navigate(-1)} />
        <Container>
          <div
            style={{ padding: "20px", textAlign: "center", color: "#8b6852" }}
          >
            로딩 중...
          </div>
        </Container>
      </>
    );
  }

  // 에러가 있을 때 표시
  if (error || !performanceData) {
    return (
      <>
        <HeaderNavigation onBack={() => navigate(-1)} />
        <Container>
          <div
            style={{ padding: "20px", textAlign: "center", color: "#ff6b6b" }}
          >
            {error || "공연 정보를 불러올 수 없습니다."}
          </div>
        </Container>
      </>
    );
  }

  return (
    <>
      <HeaderNavigation onBack={() => navigate(-1)} />
      <Container>
        <Modal
          isOpen={modalConfig.isOpen}
          onClose={handleCloseModal}
          title={modalConfig.title}
          message={modalConfig.message}
          type={modalConfig.type}
        />
        <TopInfoSection
          show={performanceInfo}
          isLiked={isLiked}
          onLikeToggle={handleLikeToggle}
        />

        <TabSection
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />

        {activeTab === "sessions" && (
          <SectionContainer>
            <MonthHeader>
              <FilterContainer>
                <FilterButton
                  isActive={activeFilter === "date"}
                  onClick={() => handleFilterChange("date")}
                >
                  날짜별
                </FilterButton>
                <FilterButton
                  isActive={activeFilter === "cast"}
                  onClick={() => handleFilterChange("cast")}
                >
                  배우별
                </FilterButton>
              </FilterContainer>
            </MonthHeader>

            {activeFilter === "cast" && rolesInfo && rolesInfo.length > 0 && (
              <RoleFilterContainer>
                <RoleFilterTitle>배역 선택</RoleFilterTitle>
                <RoleFilterButtons>
                  {rolesInfo.map((role) => (
                    <RoleFilterButton
                      key={role.roleName}
                      isSelected={selectedRole === role.roleName}
                      onClick={() => handleRoleSelect(role.roleName)}
                    >
                      {role.roleName}
                    </RoleFilterButton>
                  ))}
                </RoleFilterButtons>
              </RoleFilterContainer>
            )}

            {activeFilter === "cast" && selectedRole && rolesInfo && (
              <RoleFilterContainer>
                <RoleFilterTitle>배우 선택</RoleFilterTitle>
                <RoleFilterButtons>
                  {rolesInfo
                    .find((role) => role.roleName === selectedRole)
                    ?.actorList.map((actor) => (
                      <RoleFilterButton
                        key={actor}
                        isSelected={selectedActor === actor}
                        onClick={() => handleActorSelect(actor)}
                      >
                        {actor}
                      </RoleFilterButton>
                    ))}
                </RoleFilterButtons>
              </RoleFilterContainer>
            )}

            {activeFilter === "date" ? (
              // 날짜별 필터링 시 달별로 그룹화하여 표시
              groupedSessions.length === 0 ? (
                <div
                  style={{
                    textAlign: "center",
                    color: "#8b6852",
                    padding: "40px 20px",
                    fontSize: "14px",
                  }}
                >
                  회차 정보가 없습니다.
                </div>
              ) : (
                groupedSessions.map((monthGroup, monthIndex) => (
                  <div key={monthIndex}>
                    <MonthHeader>
                      <MonthTitle>{monthGroup.title}</MonthTitle>
                    </MonthHeader>
                    <SessionList>
                      {monthGroup.sessions.map((session: any) => (
                        <SessionCard
                          key={session.id}
                          time={session.time}
                          cast={session.cast}
                          status={session.status}
                          isSelected={session.isSelected}
                          sessionId={session.id}
                          onSessionClick={handleSessionClick}
                          selectedActor={selectedActor}
                        />
                      ))}
                    </SessionList>
                  </div>
                ))
              )
            ) : (
              // 배우별 필터링 시 기존 방식으로 표시
              <SessionList>
                {sessionsInfo && sessionsInfo.map((session) => (
                  <SessionCard
                    key={session.id}
                    time={session.time}
                    cast={session.cast}
                    status={session.status}
                    isSelected={session.isSelected}
                    sessionId={session.id}
                    onSessionClick={handleSessionClick}
                    selectedActor={selectedActor}
                  />
                ))}
              </SessionList>
            )}
          </SectionContainer>
        )}

        {activeTab === "details" && (
          <SectionContainer>
            <div style={{ padding: "20px" }}>
              <div style={{ marginBottom: "20px" }}>
                <h3
                  style={{
                    color: "#8B6852",
                    marginBottom: "10px",
                    marginLeft: "0",
                    paddingLeft: "0",
                  }}
                >
                  상세 정보
                </h3>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                  }}
                >
                  {performanceInfo?.infoImages && performanceInfo.infoImages.length > 0 ? (
                    performanceInfo.infoImages.map((imageUrl, index) => (
                      <img
                        key={index}
                        src={imageUrl}
                        alt={`상세 정보 이미지 ${index + 1}`}
                        style={{
                          width: "100%",
                          height: "auto",
                          borderRadius: "8px",
                          objectFit: "cover",
                        }}
                      />
                    ))
                  ) : (
                    <div
                      style={{
                        textAlign: "center",
                        color: "#999",
                        padding: "40px 20px",
                        fontSize: "14px",
                      }}
                    >
                      상세 정보 이미지가 없습니다.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </SectionContainer>
        )}
      </Container>
    </>
  );
};

export default PerformanceDetailPage;
