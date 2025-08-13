import styled from 'styled-components';
import PageContainer from '../components/Layout/PageContainer';
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import ticketYellow from '/ticket_yellow.svg';
import ticketGray from '/ticket_gray.svg';
import ticketPink from '/ticket_pink.svg';
import catGarbage from '/cat_garbage.svg';
import chevronDown from '/Chevron_down.svg';
import CommonButton from '../components/CommonButton';
import { getTicketWishlist, deleteTicketWishlist, getOwnedTickets } from '../services/ticketApi';
import Modal from '../components/Modal';
import { useAuth } from '../contexts/AuthContext';

const TabRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin: 2rem 0 0 0;
  border-bottom: 1px solid rgba(139, 104, 82, 0.4);
  width: 100%;
  box-sizing: border-box;
  padding-bottom: 0.5rem;
`;

const Tab = styled.button<{ active?: boolean }>`
  background: ${({ active }) => (active ? "#FEECAA" : "transparent")};
  color: ${({ active }) => (active ? "#8B6852" : "#BCA89B")};
  border: none;
  border-radius: ${({ active }) => (active ? "20px" : "0")};
  font-family: "Pretendard";
  font-style: normal;
  font-weight: 600;
  font-size: 20px;
  line-height: 100%;
  box-shadow: ${({ active }) =>
    active ? "0px 2px 20px rgba(0,0,0,0.06)" : "none"};
  padding: 3px 10px;
  margin: 2px 2px;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.2s, color 0.2s, box-shadow 0.2s;
  outline: none;

  &:focus {
    outline: none;
  }
`;

const DateTitle = styled.div`
  font-family: "Pretendard";
  font-style: normal;
  font-weight: 700;
  font-size: 15px;
  line-height: 140%;
  color: #8b6852;
  margin: 2rem 0 0.5rem 0;
  width: 100%;
  text-align: center;
  padding-left: 0;
`;

const TicketCard = styled.div<{ type: "양수" | "양도" | "직접 예매" }>`
  position: relative;
  width: 368px;
  height: 187px;
  margin: 0 auto 1rem auto;
  background: ${({ type }) => {
    switch (type) {
      case "양수":
        return `url(${ticketYellow}) no-repeat center/contain`;
      case "양도":
        return `url(${ticketGray}) no-repeat center/contain`;
      case "직접 예매":
        return `url(${ticketPink}) no-repeat center/contain`;
      default:
        return "#FFF1C8";
    }
  }};
  border: none;
  box-shadow: none;
  display: flex;
  position: relative;
  overflow: visible;
  cursor: pointer;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.02);
  }

  &:active {
    transform: scale(0.98);
  }
`;

const TicketLeft = styled.div`
  position: absolute;
  width: 56px;
  height: 42px;
  left: 25px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const TicketTypeBadge = styled.div<{ type: "양수" | "양도" | "직접 예매" }>`
  position: absolute;
  width: 62px;
  height: 25px;
  right: 23px;
  top: 10px;
  background: ${({ type }) =>
    type === "양수" ? "#FFB338" : type === "양도" ? "#8B8B8B" : "#FF87A7"};
  color: #fff;
  border-radius: 15px;
  font-family: "Pretendard";
  font-style: normal;
  font-weight: 700;
  font-size: 12px;
  line-height: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
`;

const TicketLabel = styled.div`
  font-family: "Pretendard";
  font-style: normal;
  font-weight: 700;
  font-size: 14px;
  line-height: 140%;
  color: #8b6852;
  margin-bottom: 0.125rem;
  text-align: center;
`;

const TicketTitle = styled.div`
  font-family: "Pretendard";
  font-style: normal;
  font-weight: 900;
  font-size: 16px;
  line-height: 140%;
  color: #8b6852;
  margin-bottom: 0.125rem;
  text-align: center;
  width: 70px;
  margin-left: 3px;
`;

const TicketRight = styled.div`
  position: absolute;
  width: 172px;
  height: 83px;
  left: 112px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const TicketInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  color: #8b6852;
  font-family: "Pretendard";
  font-style: normal;
  font-weight: 450;
  font-size: 15px;
  line-height: 100%;
`;

const TicketPoster = styled.img`
  position: absolute;
  width: 63px;
  height: 85px;
  left: 169px;
  top: 47%;
  transform: translateY(-50%);
  object-fit: cover;
`;

const ChevronButton = styled.div`
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 1rem auto;
  padding: 0.5rem;
  transition: transform 0.2s ease;
  outline: none;
  user-select: none;

  &:hover {
    transform: scale(1.1);
  }

  &:active {
    transform: scale(0.95);
  }

  &:focus {
    outline: none;
  }

  img {
    width: 42px;
    height: 42px;
    pointer-events: none;
  }
`;

// API 응답 데이터 타입
interface OwnedTicketItem {
  ticketId: number;
  genre: string;
  performanceName: string;
  seat: string;
  code: string;
  bookerName: string;
  phoneTail: string;
  ticketType: string;
  poster: string;
  datetime: string;
}

// API 응답 데이터 타입
interface TicketWishlistItem {
  id: number;
  performanceId: number;
  name: string;
  actorList: string;
  date: string;
}

// API에서 받아온 예매 예정 데이터

const SegmentedControl = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgba(139, 104, 82, 0.2);
  border-radius: 100px;
  width: 138px;
  height: 34px;
  margin: 24px auto 16px auto;
`;

const SegBtn = styled.button<{ active?: boolean }>`
  background: ${(props) => (props.active ? "#FEECAA" : "transparent")};
  color: #000;
  border: none;
  border-radius: 20px;
  font-size: 11px;
  font-weight: ${(props) => (props.active ? 600 : 500)};
  padding: 3px 10px;
  margin: 2px 2px;
  box-shadow: ${(props) =>
    props.active ? "0px 2px 20px rgba(0,0,0,0.06)" : "none"};
  cursor: pointer;
  min-height: 30px;
  min-width: 50px;
`;

const UpcomingCard = styled.div<{ isClicked?: boolean }>`
  min-height: 82px;
  background: ${({ isClicked }) => (isClicked ? "#FEECAA" : "#fff")};
  border: 1px solid #8b6852;
  box-shadow: 0 4px 4px rgba(139, 104, 82, 0.25);
  border-radius: 15px;
  display: flex;
  align-items: center;
  position: relative;
  padding: 0;
  width: 368px;
  margin: 0 auto 1rem auto;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background: ${({ isClicked }) => (isClicked ? "#FEECAA" : "#FFF8E0")};
  }
`;

const UpcomingInfo = styled.div`
  flex: 1;
  padding: 16px 0 16px 24px;
  min-width: 0; // 텍스트 오버플로우 방지
`;

const UpcomingTitle = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #8b6852;
  margin-bottom: 2px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const UpcomingCast = styled.div`
  font-size: 16px;
  color: #8b6852;
  margin-bottom: 2px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const UpcomingDate = styled.div`
  font-size: 16px;
  color: #8b6852;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const CatIcon = styled.div<{ active?: boolean }>`
  width: 36px;
  height: 54px;
  background: url(${catGarbage}) no-repeat center/contain;
  flex-shrink: 0; // 크기 고정
  margin-right: 16px;
  cursor: pointer;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.1);
  }

  &:active {
    transform: scale(0.95);
  }
`;

const TicketPage = () => {
  const navigate = useNavigate();
  const { isLoggedIn, userId } = useAuth();
  const [activeTab, setActiveTab] = useState<"owned" | "wishlist">("owned");
  const [ownedTickets, setOwnedTickets] = useState<OwnedTicketItem[]>([]);
  const [wishlistTickets, setWishlistTickets] = useState<TicketWishlistItem[]>(
    []
  );
  const [loading, setLoading] = useState(true);
  const [expandedTickets, setExpandedTickets] = useState<Set<number>>(
    new Set()
  );
  const [sort, setSort] = useState<"날짜순" | "공연명순">(() => {
    const savedSort = sessionStorage.getItem("ticketPageSort");
    return (savedSort as "날짜순" | "공연명순") || "날짜순";
  });
  const [clickedCard, setClickedCard] = useState<number | null>(null);

  // API에서 받아온 예매 예정 데이터
  const [upcomingTickets, setUpcomingTickets] = useState<TicketWishlistItem[]>(
    []
  );
  const [loadingUpcoming, setLoadingUpcoming] = useState(false);
  const [errorUpcoming, setErrorUpcoming] = useState<string | null>(null);
  const [nextPage, setNextPage] = useState<number>(-1);
  const scrollYRef = useRef(0);

  // API에서 받아온 보유 티켓 데이터
  const [ownedTicketsLoading, setOwnedTicketsLoading] = useState(false);
  const [ownedTicketsError, setOwnedTicketsError] = useState<string | null>(
    null
  );

  // 모달 상태 관리
  const [modalConfig, setModalConfig] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    type: 'success' | 'error' | 'warning';
  }>({
    isOpen: false,
    title: '',
    message: '',
    type: 'success'
  });

  // 모달 열기 함수
  const openModal = (title: string, message: string, type: 'success' | 'error' | 'warning' = 'success') => {
    setModalConfig({
      isOpen: true,
      title,
      message,
      type
    });
  };

  // 모달 닫기 함수
  const closeModal = () => {
    setModalConfig(prev => ({ ...prev, isOpen: false }));
  };

  // 날짜별 그룹핑
  const grouped = ownedTickets.reduce((acc, t) => {
    if (!acc[t.datetime]) acc[t.datetime] = [];
    acc[t.datetime].push(t);
    return acc;
  }, {} as Record<string, OwnedTicketItem[]>);
  const dateKeys = Object.keys(grouped);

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

  // API에서 예매 예정 데이터 가져오기 (첫 페이지)
  const fetchUpcomingTickets = async (sortType: "name" | "date") => {
    setLoadingUpcoming(true);
    setErrorUpcoming(null);

    try {
      const response = await getTicketWishlist(sortType, 0);
      setUpcomingTickets(response.result.ticketWishlist);
      setNextPage(response.result.nextPage);
    } catch (error: any) {
      console.error("예매 예정 티켓 조회 실패:", error);

      // 401, 403 에러(인증/권한 필요)인 경우 로그인 페이지로 리다이렉트
      if (
        error.status === 401 ||
        error.status === 403 ||
        error.message === "AccessToken이 없습니다."
      ) {
        // 인증이 필요합니다. 로그인 페이지로 이동합니다.
        window.location.href = "https://ymhn.site/login";
        return;
      }

      setErrorUpcoming("예매 예정 티켓을 불러오는데 실패했습니다.");
      setUpcomingTickets([]);
      setNextPage(-1);
    } finally {
      setLoadingUpcoming(false);
    }
  };

  // 다음 페이지 데이터 가져오기
  const loadMoreTickets = async (e: React.MouseEvent) => {
    e.preventDefault();

    if (nextPage === -1 || loadingUpcoming) return;

    // 로드 전에 위치 저장
    scrollYRef.current = window.scrollY;

    setLoadingUpcoming(true);
    setErrorUpcoming(null);

    try {
      const sortType = sort === "날짜순" ? "date" : "name";
      const response = await getTicketWishlist(sortType, nextPage);

      // 기존 티켓 목록에 새로운 데이터 추가
      setUpcomingTickets((prev) => [
        ...prev,
        ...response.result.ticketWishlist,
      ]);
      setNextPage(response.result.nextPage);
    } catch (error: any) {
      console.error("추가 티켓 조회 실패:", error);

      // 401, 403 에러(인증/권한 필요)인 경우 로그인 페이지로 리다이렉트
      if (
        error.status === 401 ||
        error.status === 403 ||
        error.message === "AccessToken이 없습니다."
      ) {
        // 인증이 필요합니다. 로그인 페이지로 이동합니다.
        window.location.href = "https://ymhn.site/login";
        return;
      }

      setErrorUpcoming("추가 티켓을 불러오는데 실패했습니다.");
    } finally {
      setLoadingUpcoming(false);
    }
  };

  // API에서 보유 티켓 데이터 가져오기
  const fetchOwnedTickets = async () => {
    setOwnedTicketsLoading(true);
    setOwnedTicketsError(null);

    try {
      const response = await getOwnedTickets();
      setOwnedTickets(response.result);
    } catch (error: any) {
      console.error("보유 티켓 조회 실패:", error);

      // 401, 403 에러(인증/권한 필요)인 경우 로그인 페이지로 리다이렉트
      if (
        error.status === 401 ||
        error.status === 403 ||
        error.message === "AccessToken이 없습니다."
      ) {
        // 인증이 필요합니다. 로그인 페이지로 이동합니다.
        window.location.href = "https://ymhn.site/login";
        return;
      }

      setOwnedTicketsError("보유 티켓을 불러오는데 실패했습니다.");
      setOwnedTickets([]);
    } finally {
      setOwnedTicketsLoading(false);
    }
  };

  // 탭 변경 시 데이터 로드
  useEffect(() => {
    if (activeTab === "wishlist") {
      const sortType = sort === "날짜순" ? "date" : "name";
      fetchUpcomingTickets(sortType);
    } else if (activeTab === "owned") {
      fetchOwnedTickets();
    }
  }, [activeTab, sort]);

  // loading이 false로 바뀌고, upcomingTickets가 늘어난 뒤에 스크롤 복원
  useEffect(() => {
    if (!loadingUpcoming && scrollYRef.current !== 0) {
      // 부드러운 스크롤 복원
      window.scrollTo({
        top: scrollYRef.current,
        behavior: "instant", // 즉시 이동하여 애니메이션 효과 없음
      });
      scrollYRef.current = 0; // 복원 후 초기화
    }
  }, [loadingUpcoming, upcomingTickets.length]);

  // 카드 클릭 핸들러
  const handleCardClick = (
    id: number,
    isUpcoming: boolean = false,
    performanceId?: number
  ) => {
    setClickedCard(id);
    // 0.2초 후 페이지 이동
    setTimeout(() => {
      if (isUpcoming) {
        // 예매 예정 탭에서는 performanceId를 사용하여 공연 상세 페이지로 이동
        navigate(`/performances/${performanceId}`);
      } else {
        // 보유 티켓 탭에서는 티켓 상세 페이지로 이동
        navigate(`/ticket-detail/${id}`);
      }
    }, 200);
  };

  // 고양이 아이콘 클릭 핸들러 (삭제)
  const handleCatIconClick = async (e: React.MouseEvent, itemId: number) => {
    e.stopPropagation(); // 카드 클릭 이벤트 전파 방지

    if (window.confirm("정말로 삭제하시겠습니까?")) {
      try {
        // 삭제 API 호출
        await deleteTicketWishlist(itemId);

        // 삭제 성공 시 목록에서 제거
        setUpcomingTickets((prev) => prev.filter((item) => item.id !== itemId));

        alert("삭제되었습니다.");
      } catch (error: any) {
        console.error("❌ 삭제 실패:", error);

        // 401, 403 에러(인증/권한 필요)인 경우 로그인 페이지로 리다이렉트
        if (
          error.status === 401 ||
          error.status === 403 ||
          error.message === "AccessToken이 없습니다."
        ) {
          // 인증이 필요합니다. 로그인 페이지로 이동합니다.
          window.location.href = "https://ymhn.site/login";
          return;
        }

        alert("삭제에 실패했습니다.");
      }
      
      openModal('삭제 실패', '예매 예정 티켓 삭제에 실패했습니다.', 'error');
    }
  };

  // 티켓 등록 버튼 클릭 핸들러
  const handleRegisterTicket = () => {
    navigate("/register-ticket");
  };

  // 정렬 변경 핸들러
  const handleSortChange = (newSort: "날짜순" | "공연명순") => {
    setSort(newSort);
    sessionStorage.setItem("ticketPageSort", newSort);
  };

  return (
    <PageContainer
      userName="OOO님"
      hasNotification={false}
      isLoggedIn={!!userId}
      onNotificationClick={() => navigate("/notifications")}
      onInfoManagementClick={() => navigate("/info-edit")}
      onFavoriteWorksClick={() => navigate("/favorite-works")}
      mainSectionStyle={{ paddingBottom: "75px" }}
    >
      <TabRow>
        <Tab
          active={activeTab === "owned"}
          onClick={() => {
            setActiveTab("owned");
            sessionStorage.setItem("ticketPageTab", "owned");
          }}
        >
          보유 티켓
        </Tab>
        <Tab
          active={activeTab === "wishlist"}
          onClick={() => {
            setActiveTab("wishlist");
            sessionStorage.setItem("ticketPageTab", "wishlist");
          }}
        >
          예매 예정
        </Tab>
      </TabRow>
      {activeTab === "owned" && (
        <>
          {ownedTicketsLoading && (
            <div
              style={{ textAlign: "center", padding: "2rem", color: "#8B6852" }}
            >
              로딩 중...
            </div>
          )}

          {ownedTicketsError && (
            <div
              style={{ textAlign: "center", padding: "2rem", color: "#DC3545" }}
            >
              {ownedTicketsError}
            </div>
          )}

          {!ownedTicketsLoading &&
            !ownedTicketsError &&
            dateKeys.map((date) => (
              <div key={date}>
                <DateTitle>{date}</DateTitle>
                {grouped[date].map((ticket) => (
                  <TicketCard
                    key={ticket.ticketId}
                    type={ticket.ticketType as "양수" | "양도" | "직접 예매"}
                    onClick={() => handleCardClick(ticket.ticketId)}
                    style={{ cursor: "pointer" }}
                  >
                    <TicketLeft>
                      <TicketLabel>{ticket.genre}</TicketLabel>
                      <TicketTitle>{ticket.performanceName}</TicketTitle>
                    </TicketLeft>
                    <TicketRight>
                      <TicketInfo>
                        <div>좌석정보 : {ticket.seat}</div>
                        <div>예매번호 : {ticket.code}</div>
                        <div>예매자명 : {ticket.bookerName}</div>
                        <div>전화번호 뒷자리 : {ticket.phoneTail}</div>
                      </TicketInfo>
                      <TicketPoster
                        src={ticket.poster}
                        alt={ticket.performanceName}
                      />
                    </TicketRight>
                    <TicketTypeBadge
                      type={ticket.ticketType as "양수" | "양도" | "직접 예매"}
                    >
                      {ticket.ticketType}
                    </TicketTypeBadge>
                  </TicketCard>
                ))}
              </div>
            ))}

          {!ownedTicketsLoading &&
            !ownedTicketsError &&
            ownedTickets.length === 0 && (
              <div
                style={{
                  textAlign: "center",
                  padding: "2rem",
                  color: "#8B6852",
                }}
              >
                보유한 티켓이 없습니다.
              </div>
            )}
        </>
      )}
      {activeTab === "wishlist" && (
        <>
          <CommonButton
            size="large"
            variant="secondary"
            onClick={handleRegisterTicket}
          >
            티켓 등록
          </CommonButton>
          <SegmentedControl>
            <SegBtn
              active={sort === "날짜순"}
              onClick={() => handleSortChange("날짜순")}
            >
              날짜순
            </SegBtn>
            <SegBtn
              active={sort === "공연명순"}
              onClick={() => handleSortChange("공연명순")}
            >
              공연명순
            </SegBtn>
          </SegmentedControl>

          {loadingUpcoming && (
            <div
              style={{ textAlign: "center", padding: "2rem", color: "#8B6852" }}
            >
              로딩 중...
            </div>
          )}

          {errorUpcoming && (
            <div
              style={{ textAlign: "center", padding: "2rem", color: "#DC3545" }}
            >
              {errorUpcoming}
            </div>
          )}

          {!loadingUpcoming &&
            !errorUpcoming &&
            upcomingTickets.map((item: TicketWishlistItem) => (
              <UpcomingCard
                key={item.id}
                isClicked={clickedCard === item.id}
                onClick={() =>
                  handleCardClick(item.id, true, item.performanceId)
                }
              >
                <UpcomingInfo>
                  <UpcomingTitle>이름 : {item.name}</UpcomingTitle>
                  <UpcomingCast>
                    캐스트 : {item.actorList || "정보 없음"}
                  </UpcomingCast>
                  <UpcomingDate>날짜 : {item.date}</UpcomingDate>
                </UpcomingInfo>
                <CatIcon
                  active={false}
                  onClick={(e) => handleCatIconClick(e, item.id)}
                />
              </UpcomingCard>
            ))}

          {!loadingUpcoming &&
            !errorUpcoming &&
            upcomingTickets.length === 0 && (
              <div
                style={{
                  textAlign: "center",
                  padding: "2rem",
                  color: "#8B6852",
                }}
              >
                예매 예정인 티켓이 없습니다.
              </div>
            )}

          {/* nextPage가 -1이 아닐 때만 더보기 버튼 표시 */}
          {nextPage !== -1 && !loadingUpcoming && !errorUpcoming && (
            <ChevronButton
              onMouseDown={(e) => e.preventDefault()}
              onClick={loadMoreTickets}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  loadMoreTickets(e as any);
                }
              }}
            >
              <img src={chevronDown} alt="더보기" />
            </ChevronButton>
                     )}
         </>
       )}
       
       {/* Modal 컴포넌트 */}
       <Modal
         isOpen={modalConfig.isOpen}
         onClose={closeModal}
         title={modalConfig.title}
         message={modalConfig.message}
         type={modalConfig.type}
       />
     </PageContainer>
   );
 };

export default TicketPage;
