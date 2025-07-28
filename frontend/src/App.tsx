import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { ThemeProvider } from "styled-components";
import { GlobalStyles, theme } from "./styles/GlobalStyles";

// 페이지 컴포넌트들
import TicketingPage from "./pages/TicketingPage";
import SearchResultPage from "./pages/SearchResultPage";
import PerformancePage from "./pages/PerformancePage";
import PerformanceDetailPage from "./pages/PerformanceDetailPage";
import TicketPage from "./pages/TicketPage";
import MyCalendarPage from "./pages/MyCalendarPage";
import TicketingDetailPage from "./pages/TicketingDetailPage";
import InfoEditPage from "./pages/InfoEditPage";
import FavoriteWorksPage from "./pages/FavoriteWorksPage";
import NotificationPage from "./pages/NotificationPage";
const LoginPage = () => <div>로그인 페이지</div>;
const SignupPage = () => <div>회원가입 페이지</div>;
const HomePage = () => <div>홈 페이지</div>;
const ProfilePage = () => <div>프로필 페이지</div>;

function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <Router>
        <Routes>
          {/* 공개 라우트 */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          {/* 보호된 라우트 */}
          <Route path="/" element={<TicketingPage />} />
          <Route path="/ticketing" element={<TicketingPage />} />
          <Route path="/performances" element={<PerformancePage />} />
          <Route path="/performances/:id" element={<PerformanceDetailPage />} />
          <Route path="/tickets" element={<TicketPage />} />
          <Route path="/schedules" element={<MyCalendarPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/search" element={<SearchResultPage />} />
          <Route
            path="/ticketing/:ticketingId"
            element={<TicketingDetailPage />}
          />
          <Route path="/info-edit" element={<InfoEditPage />} />
          <Route path="/favorite-works" element={<FavoriteWorksPage />} />
          <Route path="/notifications" element={<NotificationPage />} />

          {/* 기본 리다이렉트 */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
