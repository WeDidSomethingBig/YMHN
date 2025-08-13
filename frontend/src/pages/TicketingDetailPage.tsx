import styled from "styled-components";
import HeaderNavigation from "../components/Layout/HeaderNavigation";
import SessionCard from "../components/SessionCard";
import type { SessionStatus } from "../components/SessionCard";
import { useParams, useNavigate } from "react-router-dom";
import heartIcon from "../assets/heartIcon.svg";
import emptyHeartIcon from "../assets/emptyHeart.svg";
import { useState, useEffect } from "react";
import {
  TicketingDetailService,
  type TicketingDetailResponseRO,
} from "../services/TicketingDetailService";
import { wishlistService } from "../services/wishlistService";
import { PreferenceService } from "../services/PreferenceService";
import Modal from "../components/Modal";
import CachedImage from "../components/CachedImage";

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
  color: #8b6852;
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
  width: 60px;
  height: 30px;
  min-width: 60px;
  min-height: 20px;
  border-radius: 16px;
  border: none;
  outline: none;
  font-size: 11px;
  font-weight: 600;
  font-family: "Pretendard", sans-serif;
  line-height: 20px;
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

const TicketingDetailPage = () => {
  const { ticketingId } = useParams();
  const [activeTab, setActiveTab] = useState<"sessions" | "details">(
    "sessions"
  );
  const [isLiked, setIsLiked] = useState(true); // 기본값은 좋아요 상태
  const [activeFilter, setActiveFilter] = useState<"all" | "selected">("all");
  const [ticketingData, setTicketingData] =
    useState<TicketingDetailResponseRO | null>(null);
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

  // API에서 데이터 가져오기
  useEffect(() => {
    const fetchTicketingDetail = async () => {
      if (!ticketingId) {
        setError("티켓팅 ID가 없습니다.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const data = await TicketingDetailService.getTicketingDetail(
          parseInt(ticketingId)
        );
        console.log("TicketingDetail 데이터:", data);
        console.log("Sessions 데이터:", data.sessions);
        setTicketingData(data);
        // API에서 받은 isPreferred 상태로 초기화
        setIsLiked(data.performanceInfo.isPreferred);
      } catch (err) {
        console.error("Error fetching ticketing detail:", err);
        setError("티켓팅 정보를 불러오는데 실패했습니다.");
      } finally {
        setLoading(false);
      }
    };

    fetchTicketingDetail();
  }, [ticketingId]);

  const navigate = useNavigate();

  // 세션 클릭 핸들러
  const handleSessionClick = async (
    sessionId: number,
    currentStatus: SessionStatus
  ) => {
    if (!ticketingData) return;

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
        setTicketingData((prevData) => {
          if (!prevData) return prevData;

          return {
            ...prevData,
            sessions: prevData.sessions.map((session) =>
              session.sessionId === sessionId
                ? { ...session, ticketingState: "WISH" }
                : session
            ),
          };
        });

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
        setTicketingData((prevData) => {
          if (!prevData) return prevData;

          return {
            ...prevData,
            sessions: prevData.sessions.map((session) =>
              session.sessionId === sessionId
                ? { ...session, ticketingState: "NONE" }
                : session
            ),
          };
        });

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
        } else if (status === 401 && code === 3006) {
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
  };

  // 모달 닫기 핸들러
  const handleCloseModal = () => {
    setModalConfig((prev) => ({ ...prev, isOpen: false }));
  };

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
  if (error || !ticketingData) {
    return (
      <>
        <HeaderNavigation onBack={() => navigate(-1)} />
        <Container>
          <div
            style={{ padding: "20px", textAlign: "center", color: "#ff6b6b" }}
          >
            {error || "티켓팅 정보를 불러올 수 없습니다."}
          </div>
        </Container>
      </>
    );
  }

  // 필터링된 세션 데이터 생성
  const getFilteredSessions = () => {
    if (!ticketingData) return [];

    const sessions = ticketingData.sessions;

    if (activeFilter === "selected") {
      // WISH와 OWNED 상태의 세션만 필터링
      return sessions.filter(
        (session) =>
          session.ticketingState === "WISH" ||
          session.ticketingState === "OWNED"
      );
    }

    // '전체' 필터일 때는 모든 세션 반환
    return sessions;
  };

  // 세션을 달별로 그룹화하는 함수
  const groupSessionsByMonth = (sessions: any[]) => {
    const grouped: { [key: string]: { title: string; sessions: any[] } } = {};

    sessions.forEach((session) => {
      const date = new Date(session.datetime);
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
      const dateA = new Date(a.sessions[0].datetime);
      const dateB = new Date(b.sessions[0].datetime);
      return dateA.getTime() - dateB.getTime();
    });
  };

  // API 데이터를 기반으로 표시할 정보 구성
  const show = {
    title: ticketingData.performanceInfo.name,
    status: (() => {
      switch (ticketingData.performanceInfo.state) {
        case "ONGOING":
          return "공연중";
        case "UPCOMING":
          return "공연예정";
        case "ENDED":
          return "공연종료";
        default:
          return "공연종료";
      }
    })(),
    poster: ticketingData.performanceInfo.poster,
    openDate: new Date(
      ticketingData.roundInfo.ticketingDatetime
    ).toLocaleString("ko-KR", {
      month: "long",
      day: "numeric",
      weekday: "long",
      hour: "numeric",
      minute: "numeric",
    }),
    openRound: `${ticketingData.roundInfo.roundNum}차 티켓팅`,
    openPeriod: `${new Date(
      ticketingData.roundInfo.openStart
    ).toLocaleDateString("ko-KR")} ~ ${new Date(
      ticketingData.roundInfo.openEnd
    ).toLocaleDateString("ko-KR")}`,
    ticketLinks: ticketingData.performanceInfo.platforms,
    groupedSessions: groupSessionsByMonth(getFilteredSessions()),
  };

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
        <TopInfo>
          <CachedImage
            src={show.poster}
            alt={show.title}
            priority={true} // 포스터는 우선순위 높게 설정
            style={{
              width: "120px",
              height: "160px",
              borderRadius: "8px",
              objectFit: "cover",
              background: "#eee",
            }}
          />
          <InfoCol>
            <Status>{show.status}</Status>
            <ShowTitle>{show.title}</ShowTitle>
            <OpenInfo>티켓팅 일정 : {show.openDate}</OpenInfo>
            <OpenInfo>오픈 차수 : {show.openRound}</OpenInfo>
            <OpenInfo>오픈 기간 : {show.openPeriod}</OpenInfo>
            {show.ticketLinks && show.ticketLinks.length > 0 && (
              <div style={{ marginTop: "8px" }}>
                <LabelText
                  style={{
                    display: "block",
                    marginBottom: "4px",
                    fontSize: "10px",
                    color: "#000",
                    fontWeight: "500",
                  }}
                >
                  티켓링크 :
                </LabelText>
                {show.ticketLinks.map((platform, index) => (
                  <div
                    key={platform.platformId}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "8px",
                      marginBottom:
                        index < show.ticketLinks.length - 1 ? "4px" : "0",
                      fontSize: "10px",
                      lineHeight: "14px",
                    }}
                  >
                    <span
                      style={{
                        color: "#000",
                        fontWeight: "500",
                        minWidth: "40px",
                        flexShrink: 0,
                      }}
                    >
                      {platform.name}
                    </span>
                    <a
                      href={platform.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        color: "#8B6852",
                        textDecoration: "underline",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        flex: 1,
                        minWidth: 0,
                        maxWidth: "200px",
                        cursor: "pointer",
                      }}
                      onClick={(e) => {
                        // 링크가 유효한지 확인
                        if (!platform.link || platform.link.trim() === "") {
                          e.preventDefault();
                          setModalConfig({
                            isOpen: true,
                            title: "링크 오류",
                            message: "유효하지 않은 링크입니다.",
                            type: "error",
                          });
                        }
                      }}
                    >
                      {platform.link}
                    </a>
                  </div>
                ))}
              </div>
            )}
            <HeartIcon
              src={isLiked ? heartIcon : emptyHeartIcon}
              alt="좋아요"
              onClick={async () => {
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
                    ticketingData.performanceInfo.performanceId,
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
              }}
            />
          </InfoCol>
        </TopInfo>

        <TabContainer>
          <Tab
            isActive={activeTab === "sessions"}
            onClick={() => setActiveTab("sessions")}
          >
            회차정보
          </Tab>
          <TabDivider />
          <Tab
            isActive={activeTab === "details"}
            onClick={() => setActiveTab("details")}
          >
            상세정보
          </Tab>
        </TabContainer>

        {activeTab === "sessions" && (
          <SectionContainer>
            {show.groupedSessions.length === 0 ? (
              <div>
                <MonthHeader>
                  <FilterContainer>
                    <FilterButton
                      isActive={activeFilter === "all"}
                      onClick={() => setActiveFilter("all")}
                    >
                      전체
                    </FilterButton>
                    <FilterButton
                      isActive={activeFilter === "selected"}
                      onClick={() => setActiveFilter("selected")}
                    >
                      선택
                    </FilterButton>
                  </FilterContainer>
                </MonthHeader>
                <div
                  style={{
                    textAlign: "center",
                    color: "#8b6852",
                    padding: "40px 20px",
                    fontSize: "14px",
                  }}
                >
                  {activeFilter === "selected"
                    ? "선호하는 회차가 없습니다."
                    : "회차 정보가 없습니다."}
                </div>
              </div>
            ) : (
              show.groupedSessions.map((monthGroup, monthIndex) => (
                <div key={monthIndex}>
                  <MonthHeader>
                    <FilterContainer>
                      <FilterButton
                        isActive={activeFilter === "all"}
                        onClick={() => setActiveFilter("all")}
                      >
                        전체
                      </FilterButton>
                      <FilterButton
                        isActive={activeFilter === "selected"}
                        onClick={() => setActiveFilter("selected")}
                      >
                        선택
                      </FilterButton>
                    </FilterContainer>
                    <MonthTitle>{monthGroup.title}</MonthTitle>
                  </MonthHeader>
                  <SessionList>
                    {monthGroup.sessions.map((session: any) => {
                      console.log(
                        `Session ${session.sessionId} ticketingState:`,
                        session.ticketingState
                      );

                      const sessionData = {
                        id: session.sessionId,
                        time: new Date(session.datetime).toLocaleString(
                          "ko-KR",
                          {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                            weekday: "long",
                            hour: "numeric",
                            minute: "numeric",
                          }
                        ),
                        cast: session.actorList,
                        status: (() => {
                          console.log(
                            `Mapping session ${session.sessionId}: ticketingState = "${session.ticketingState}"`
                          );
                          switch (session.ticketingState) {
                            case "WISH":
                              console.log(`  -> mapped to 'liked'`);
                              return "liked" as SessionStatus;
                            case "OWNED":
                              console.log(`  -> mapped to 'owned'`);
                              return "owned" as SessionStatus;
                            case "NONE":
                            default:
                              console.log(`  -> mapped to 'normal'`);
                              return "normal" as SessionStatus;
                          }
                        })(),
                        isSelected: session.ticketingState === "WISH",
                      };

                      return (
                        <SessionCard
                          key={session.sessionId}
                          time={sessionData.time}
                          cast={sessionData.cast}
                          status={sessionData.status}
                          isSelected={sessionData.isSelected}
                          sessionId={session.sessionId}
                          onSessionClick={handleSessionClick}
                        />
                      );
                    })}
                  </SessionList>
                </div>
              ))
            )}
          </SectionContainer>
        )}

        {activeTab === "details" && (
          <SectionContainer>
            <div style={{ padding: "20px" }}>
              <div style={{ marginBottom: "20px" }}>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                  }}
                >
                  {ticketingData.performanceInfo.infoImages &&
                  ticketingData.performanceInfo.infoImages.length > 0 ? (
                    ticketingData.performanceInfo.infoImages.map(
                      (imageUrl, index) => (
                        <CachedImage
                          key={index}
                          src={imageUrl}
                          alt={`상세 정보 이미지 ${index + 1}`}
                          priority={index === 0} // 첫 번째 이미지는 우선순위 높게 설정
                          style={{
                            width: "100%",
                            height: "auto",
                            borderRadius: "8px",
                            objectFit: "cover",
                          }}
                        />
                      )
                    )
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

export default TicketingDetailPage;
