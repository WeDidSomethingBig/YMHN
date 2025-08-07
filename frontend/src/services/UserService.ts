import { apiClient } from './api';

// API 응답 타입 정의
export interface UserInfoResponse {
  status: string;
  code: string;
  message: string;
  result: {
    name: string;
    email: string;
    phone: string;
  };
}

export interface UserInfo {
  name: string;
  email: string;
  phone: string;
}

export interface UpdateUserInfoRequest {
  name: string;
  phone: string;
}

export interface UpdateUserInfoResponse {
  status: string;
  code: string;
  message: string;
}

export class UserService {
  /**
   * 현재 로그인한 사용자의 정보를 조회합니다.
   * @returns 사용자 정보
   */
  static async getMyInfo(): Promise<UserInfo> {
    try {
      console.log('UserService.getMyInfo() 호출됨');
      const response = await apiClient.getMyInfo();
      console.log('API 응답:', response);
      
      const userInfo = {
        name: response.name,
        email: response.email,
        phone: response.phone
      };
      
      console.log('변환된 사용자 정보:', userInfo);
      return userInfo;
    } catch (error: any) {
      console.error('사용자 정보 조회 실패:', error);
      console.error('에러 상세 정보:', error.response?.data);
      
      // 에러 응답이 있는 경우
      if (error.response?.data) {
        const { status, code, message } = error.response.data;
        
        if (status === 500 && code === 9000) {
          throw new Error('내부 서버 오류가 발생했습니다.');
        } else {
          throw new Error(message || '사용자 정보 조회에 실패했습니다.');
        }
      }
      
      // 네트워크 오류 등
      throw new Error('사용자 정보 조회 중 오류가 발생했습니다.');
    }
  }

  /**
   * 사용자 정보를 수정합니다.
   * @param userInfo 수정할 사용자 정보
   * @returns 수정 결과
   */
  static async updateMyInfo(userInfo: UpdateUserInfoRequest): Promise<void> {
    try {
      console.log('UserService.updateMyInfo() 호출됨');
      const response = await apiClient.updateMyInfo(userInfo);
      console.log('API 응답:', response);
      return response;
    } catch (error: any) {
      console.error('사용자 정보 수정 실패:', error);
      
      // 에러 응답이 있는 경우
      if (error.response?.data) {
        const { status, code, message } = error.response.data;
        
        if (status === 500) {
          throw new Error('내부 서버 오류가 발생했습니다.');
        } else {
          throw new Error(message || '사용자 정보 수정에 실패했습니다.');
        }
      }
      
      // 네트워크 오류 등
      throw new Error('사용자 정보 수정 중 오류가 발생했습니다.');
    }
  }
}

export default UserService; 