import PageContainer from '../components/Layout/PageContainer';
import { useAuth } from '../contexts/AuthContext';

const SchedulePage = () => {
  const { userId } = useAuth();
  
  return (
    <PageContainer
      isLoggedIn={!!userId}
      onNotificationClick={() => {}}
      onInfoManagementClick={() => {}}
      onFavoriteWorksClick={() => {}}
    >
      {/* 기존 MainSection 내부 내용만 이곳에 */}
    </PageContainer>
  );
};

export default SchedulePage; 