import PageContainer from "../components/Layout/PageContainer";
import SearchBar from "../components/SearchBar";
import PickCarousel from "../components/PickCarousel";
import Top5List from "../components/Top5List";
import CategoryTabs from "../components/CategoryTabs";
import PerformanceGrid from "../components/PerformanceGrid";
import MoreButton from "../components/MoreButton";
import Modal from "../components/Modal";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { performanceService } from "../services/PerformanceService";
import type { PerformanceSearchResponse } from "../services/PerformanceService";
import { useAuth } from "../contexts/AuthContext";

const PerformancePage = () => {
  const [mainTab, setMainTab] = useState<"뮤지컬" | "연극">("뮤지컬");
  const [subTab, setSubTab] = useState("all");
  const [performances, setPerformances] = useState<Array<{
    id: number;
    name: string;
    poster: string;
    place: string;
    startDateTime: string;
    endDateTime: string;
    genre: string;
  }>>([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();
  const { userId } = useAuth();

  // 카테고리에 따른 API 파라미터 생성
  const getApiParams = () => {
    const params: {
      order?: 'latest' | 'rank';
      page: number;
      size: number;
      genre?: '뮤지컬' | '연극' | 'all';
      type: 'page';
    } = {
      page: currentPage,
      size: 10,
      type: 'page'
    };

    // 메인 탭에 따른 장르 설정
    if (mainTab === "뮤지컬") {
      params.genre = '뮤지컬';
    } else if (mainTab === "연극") {
      params.genre = '연극';
    }

    // 서브 탭에 따른 정렬 설정
    if (subTab === "latest") {
      params.order = 'latest';
    } else if (subTab === "rank") {
      params.order = 'rank';
    }
    // subTab이 "all"이면 order를 설정하지 않음 (null)

    return params;
  };

  // 공연 데이터 가져오기
  const fetchPerformances = async (isLoadMore = false) => {
    try {
      setLoading(true);
      const params = getApiParams();
      const response: PerformanceSearchResponse = await performanceService.searchPerformances(params);
      
      if (response.result && response.result.performanceList) {
        if (isLoadMore) {
          setPerformances(prev => [...prev, ...response.result.performanceList]);
        } else {
          setPerformances(response.result.performanceList);
        }
        
        // 더 이상 데이터가 없으면 hasMore를 false로 설정
        setHasMore(response.result.nextPage !== -1);
      }
    } catch (error) {
      console.error('공연 데이터를 가져오는데 실패했습니다:', error);
      if (!isLoadMore) {
        setPerformances([]);
      }
    } finally {
      setLoading(false);
    }
  };

  // 카테고리 변경 시 데이터 새로 로드
  useEffect(() => {
    const loadInitialData = async () => {
      setCurrentPage(0);
      setHasMore(true);
      try {
        setLoading(true);
                 const params = {
           page: 0,
           size: 10,
           type: 'page' as const,
           ...(mainTab === "뮤지컬" ? { genre: '뮤지컬' as const } : {}),
           ...(mainTab === "연극" ? { genre: '연극' as const } : {}),
           ...(subTab === "latest" ? { order: 'latest' as const } : {}),
           ...(subTab === "rank" ? { order: 'rank' as const } : {})
           // subTab이 "all"이면 order를 설정하지 않음 (null)
         };
        
        const response: PerformanceSearchResponse = await performanceService.searchPerformances(params);
        
        if (response.result && response.result.performanceList) {
          setPerformances(response.result.performanceList);
          setHasMore(response.result.nextPage !== -1);
        }
      } catch (error) {
        console.error('공연 데이터를 가져오는데 실패했습니다:', error);
        setPerformances([]);
      } finally {
        setLoading(false);
      }
    };

    loadInitialData();
  }, [mainTab, subTab]);



  // 더보기 버튼 클릭 핸들러
  const handleLoadMore = async () => {
    if (!hasMore) {
      setShowModal(true);
      return;
    }
    
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    
    try {
      setLoading(true);
      const params = {
        page: nextPage,
        size: 10,
        type: 'page' as const,
        ...(mainTab === "뮤지컬" ? { genre: '뮤지컬' as const } : {}),
        ...(mainTab === "연극" ? { genre: '연극' as const } : {}),
        ...(subTab === "latest" ? { order: 'latest' as const } : {}),
        ...(subTab === "rank" ? { order: 'rank' as const } : {})
      };
      
      const response: PerformanceSearchResponse = await performanceService.searchPerformances(params);
      
      if (response.result && response.result.performanceList) {
        setPerformances(prev => [...prev, ...response.result.performanceList]);
        setHasMore(response.result.nextPage !== -1);
      }
    } catch (error) {
      console.error('공연 데이터를 가져오는데 실패했습니다:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (query: string) => {
    // 공연 페이지에서 검색할 때는 source를 "performance"로 설정
    navigate("/search", { 
      state: { 
        query: query, 
        source: "performance" 
      } 
    });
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
      <SearchBar onSearch={handleSearch} source="performance" />
      <PickCarousel />
      <Top5List />
      <CategoryTabs
        mainTab={mainTab}
        setMainTab={setMainTab}
        subTab={subTab}
        setSubTab={setSubTab}
      />
      <PerformanceGrid performances={performances} loading={loading} />
      <MoreButton onClick={handleLoadMore} />
      
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="더 이상 공연이 없습니다"
        message="현재 카테고리에서 더 이상 표시할 공연이 없습니다."
        type="warning"
      />
    </PageContainer>
  );
  
};

export default PerformancePage;
