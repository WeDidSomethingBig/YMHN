import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { ThemeProvider } from "styled-components";
import { GlobalStyles, theme } from "./styles/GlobalStyles";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import {
  NotificationProvider,
  useNotifications,
} from "./contexts/NotificationContext";
import { useEffect, useRef } from "react";

// 간단한 캐시 디버거 초기화 (개발 환경에서만)
// import "./utils/simpleCacheDebugger";

// 페이지 컴포넌트들
import TicketingPage from "./pages/TicketingPage";
import SearchResultPage from "./pages/SearchResultPage";
import PerformancePage from "./pages/PerformancePage";
import PerformanceDetailPage from "./pages/PerformanceDetailPage";
import TicketPage from "./pages/TicketPage";
import TicketDetailPage from "./pages/TicketDetailPage";
import RegisterTicketPage from "./pages/RegisterTicketPage";
import MyCalendarPage from "./pages/MyCalendarPage";
import TicketingDetailPage from "./pages/TicketingDetailPage";
import ViewingDetailPage from "./pages/ViewingDetailPage";
import InfoEditPage from "./pages/InfoEditPage";
import FavoriteWorksPage from "./pages/FavoriteWorksPage";
import NotificationPage from "./pages/NotificationPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ScheduleFormPage from "./pages/ScheduleFormPage";
import AboutPage from "./pages/AboutPage";

const HomePage = () => <div>홈 페이지</div>;
const ProfilePage = () => <div>프로필 페이지</div>;

// AuthContext와 NotificationContext를 연결하는 컴포넌트
const ContextConnector = ({ children }: { children: React.ReactNode }) => {
  const { userId } = useAuth();
  const { setCurrentUserId } = useNotifications();
  const prevUserId = useRef<string | null>(null);

  useEffect(() => {
    if (userId !== prevUserId.current) {
      prevUserId.current = userId;
      setCurrentUserId(userId);
    }
  }, [userId, setCurrentUserId]);

  return <>{children}</>;
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <AuthProvider>
        <NotificationProvider>
          <ContextConnector>
            <Router>
              <Routes>
                {/* 공개 라우트 */}
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />
                {/* 데모용: 개인 일정 등록/수정 페이지 */}
                <Route path="/schedule-form" element={<ScheduleFormPage />} />
                <Route
                  path="/schedule-form/:id"
                  element={<ScheduleFormPage />}
                />

                {/* 보호된 라우트 */}
                <Route path="/" element={<TicketingPage />} />
                <Route path="/ticketing" element={<TicketingPage />} />
                <Route path="/performances" element={<PerformancePage />} />
                <Route
                  path="/performances/:id"
                  element={<PerformanceDetailPage />}
                />
                <Route
                  path="/performance/:id"
                  element={<PerformanceDetailPage />}
                />
                <Route path="/tickets" element={<TicketPage />} />
                <Route
                  path="/ticket-detail/:id"
                  element={<TicketDetailPage />}
                />
                <Route
                  path="/register-ticket"
                  element={<RegisterTicketPage />}
                />
                <Route path="/schedules" element={<MyCalendarPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/search" element={<SearchResultPage />} />
                <Route
                  path="/ticketing/:ticketingId"
                  element={<TicketingDetailPage />}
                />
                <Route
                  path="/viewing/:viewingId"
                  element={<ViewingDetailPage />}
                />
                <Route path="/info-edit" element={<InfoEditPage />} />
                <Route path="/favorite-works" element={<FavoriteWorksPage />} />
                <Route path="/notifications" element={<NotificationPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route
                  path="/ticketing/:ticketingId"
                  element={<TicketingDetailPage />}
                />
                {/* 기본 리다이렉트 */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Router>
          </ContextConnector>
        </NotificationProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
