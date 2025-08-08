import axios from "axios";
import type { AxiosInstance, AxiosResponse } from "axios";

// API 응답 타입
export interface ApiResponse<T> {
  status: number;
  code: number;
  message?: string;
  result?: T;
}

export interface PreferenceResponse {
  preferenceList: FavoriteWork[];
}

export interface FavoriteWork {
  id: number;
  name: string;
  genre: string;
  startDateTime: string;
  endDateTime: string;
  place: string;
  poster: string;
}

// API 기본 설정
const API_BASE_URL = "https://i13a308.p.ssafy.io";

class FavoriteWorksApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
      headers: {
        "Content-Type": "application/json",
      },
    });

    // 요청 인터셉터 - 토큰 추가
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem("accessToken");
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // 응답 인터셉터 - 토큰 만료 처리
    this.client.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (error.response?.status === 401) {
          // 토큰 만료 시 로그아웃 처리
          localStorage.removeItem("accessToken");
          localStorage.removeItem("refreshToken");
          window.location.href = "/login";
        }
        return Promise.reject(error);
      }
    );
  }

  // 관심 작품 조회
  async getFavoriteWorks(): Promise<FavoriteWork[]> {
    const response: AxiosResponse<ApiResponse<PreferenceResponse>> =
      await this.client.get("/performance/preference");
    return response.data.result?.preferenceList || [];
  }
}

export const favWorksApiClient = new FavoriteWorksApiClient();
export default favWorksApiClient;
