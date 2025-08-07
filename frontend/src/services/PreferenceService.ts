import axios from 'axios';

export interface PreferenceResponse {
  status: number;
  code: number;
  message: string;
}

export interface PreferenceRequest {
  performanceId: number;
}

export class PreferenceService {
  static async addPreference(performanceId: number): Promise<PreferenceResponse> {
    try {
      const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://i13a308.p.ssafy.io:8000';
      
      // 토큰 가져오기
      const token = localStorage.getItem('accessToken');
      
      if (!token) {
        throw new Error('로그인이 필요합니다.');
      }
      
      const response = await axios.post(`${API_BASE_URL}/performance/preference`, {
        performanceId
      }, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        }
      });
      
      return response.data;
    } catch (error: any) {
      console.error('Error adding preference:', error);
      throw error;
    }
  }

  static async removePreference(performanceId: number): Promise<PreferenceResponse> {
    try {
      const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://i13a308.p.ssafy.io:8000';
      
      // 토큰 가져오기
      const token = localStorage.getItem('accessToken');
      
      if (!token) {
        throw new Error('로그인이 필요합니다.');
      }
      
      const requestBody: PreferenceRequest = {
        performanceId
      };
      
      const response = await axios.delete(`${API_BASE_URL}/performance/preference`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        data: requestBody
      });
      
      return response.data;
    } catch (error: any) {
      console.error('Error removing preference:', error);
      throw error;
    }
  }

  static async togglePreference(performanceId: number, isCurrentlyLiked: boolean): Promise<PreferenceResponse> {
    try {
      if (isCurrentlyLiked) {
        return await this.removePreference(performanceId);
      } else {
        return await this.addPreference(performanceId);
      }
    } catch (error: any) {
      throw error;
    }
  }
} 