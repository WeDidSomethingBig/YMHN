import { apiClient } from "./api";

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
      const response = await apiClient.getMyInfo();
      const userInfo = response.data.data;
      return userInfo;
    } catch (error) {
      throw error;
    }
  }

  /**
   * 사용자 정보를 수정합니다.
   * @param userInfo 수정할 사용자 정보
   * @returns 수정 결과
   */
  static async updateMyInfo(userInfo: Partial<UserInfo>): Promise<UserInfo> {
    try {
      const response = await apiClient.updateMyInfo(userInfo);
      return response.data.data;
    } catch (error) {
      throw error;
    }
  }
}

export default UserService;
