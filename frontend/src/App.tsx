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
          {/* 데모용: 개인 일정 등록/수정 페이지 */}
          <Route path="/schedule-form" element={<ScheduleFormPage />} />
          <Route
            path="/schedule-form-edit"
            element={
              <ScheduleFormPage
                mode="edit"
                initialData={{
                  date: "2025-07-24",
                  time: "21:30",
                  todo: "저녁 운동",
                  memo: "좋은 습관\n안 가면 이번주 운동 3회 못채운다... 정신차려! 운동해! 체력 관리해!",
                }}
              />
            }
          />
          {/* 보호된 라우트 */}
          <Route path="/" element={<TicketingPage />} />
          <Route path="/ticketing" element={<TicketingPage />} />
          <Route path="/performances" element={<PerformancePage />} />
          <Route path="/performances/:id" element={<PerformanceDetailPage />} />
          <Route path="/tickets" element={<TicketPage />} />
          <Route path="/ticket-detail/:id" element={<TicketDetailPage />} />
          <Route path="/register-ticket" element={<RegisterTicketPage />} />
          <Route path="/schedules" element={<MyCalendarPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/search" element={<SearchResultPage />} />
          <Route
            path="/ticketing/:ticketingId"
            element={<TicketingDetailPage />}
          />
          <Route path="/viewing/:viewingId" element={<ViewingDetailPage />} />
          <Route path="/info-edit" element={<InfoEditPage />} />
          <Route path="/favorite-works" element={<FavoriteWorksPage />} />
          <Route path="/notifications" element={<NotificationPage />} />
          <Route
            path="/ticketing/:ticketingId"
            element={<TicketingDetailPage />}
          />
          {/* 기본 리다이렉트 */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
