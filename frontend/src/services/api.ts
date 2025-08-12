import axios from "axios";
import type { AxiosInstance, AxiosResponse } from "axios";
import type {
  User,
  Performance,
  Round,
  Ticket,
  Schedule,
  LoginRequest,
  LoginResponse,
  SignupRequest,
  ApiResponse,
  PaginationResponse,
} from "../types";

// API 기본 설정
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://i13a308.p.ssafy.io";

class ApiClient {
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
        // else if (error.response?.status === 403) {
        // window.location.href = "/login";
        // }
        return Promise.reject(error);
      }
    );
  }

  // 인증 관련 API
  async login(data: LoginRequest): Promise<LoginResponse> {
    const response: AxiosResponse<ApiResponse<LoginResponse>> =
      await this.client.post("/auth/login", data);
    return response.data.data;
  }

  async signup(data: SignupRequest): Promise<User> {
    const response: AxiosResponse<ApiResponse<User>> = await this.client.post(
      "/members/me",
      data
    );
    return response.data.data;
  }

  async logout(): Promise<void> {
    await this.client.post("/auth/logout");
  }

  async checkEmailDuplication(email: string): Promise<boolean> {
    const response: AxiosResponse<ApiResponse<{ isDuplicate: boolean }>> =
      await this.client.get(`/members/duplication?email=${email}`);
    return response.data.data.isDuplicate;
  }

  async getMyInfo(): Promise<User> {
    const response: AxiosResponse<any> = await this.client.get("/members/me");
    return response.data.result;
  }

  async updateMyInfo(data: { name: string; phone: string }): Promise<void> {
    const response: AxiosResponse<any> = await this.client.put(
      "/members/me",
      data
    );
    return response.data;
  }

  // 공연 관련 API
  async getPerformances(): Promise<Performance[]> {
    const response: AxiosResponse<ApiResponse<Performance[]>> =
      await this.client.get("/performances");
    return response.data.data;
  }

  async getPerformance(id: number): Promise<Performance> {
    const response: AxiosResponse<ApiResponse<Performance>> =
      await this.client.get(`/performances/${id}`);
    return response.data.data;
  }

  async getPerformanceDetail(performanceId: number): Promise<any> {
    const response: AxiosResponse<ApiResponse<any>> = await this.client.get(
      `/performance/${performanceId}`
    );
    return response.data.data;
  }

  async getPerformanceDetailWithFilter(
    performanceId: number,
    filterParams?: { type?: string; character?: string; actor?: string }
  ): Promise<any> {
    let url = `/performance/${performanceId}`;

    if (filterParams) {
      const params = new URLSearchParams();

      if (filterParams.type) {
        params.append("type", filterParams.type);
      }

      if (filterParams.character) {
        params.append("character", filterParams.character);
      }

      if (filterParams.actor) {
        params.append("actor", filterParams.actor);
      }

      if (params.toString()) {
        url += `?${params.toString()}`;
      }
    }

    const response: AxiosResponse<any> = await this.client.get(url);
    return response.data;
  }

  async getRecommendedPerformances(): Promise<Performance[]> {
    const response: AxiosResponse<ApiResponse<Performance[]>> =
      await this.client.get("/performances/recommendation");
    return response.data.data;
  }

  async getPerformanceRecommendation(): Promise<any> {
    const response: AxiosResponse<any> = await this.client.get(
      "/performance/recommendation"
    );
    return response.data;
  }

  async searchPerformances(params?: {
    order?: "latest" | "rank";
    page?: number;
    size?: number;
    genre?: "뮤지컬" | "연극" | "all";
    type?: "page" | "name";
    state?: "active" | "inactive";
    query?: string;
  }): Promise<any> {
    const queryParams = new URLSearchParams();

    if (params?.order) queryParams.append("order", params.order);
    if (params?.page !== undefined)
      queryParams.append("page", params.page.toString());
    if (params?.size !== undefined)
      queryParams.append("size", params.size.toString());
    if (params?.genre) queryParams.append("genre", params.genre);
    if (params?.type) queryParams.append("type", params.type);
    if (params?.state) queryParams.append("state", params.state);
    if (params?.query) queryParams.append("query", params.query);

    const url = `/performance${
      queryParams.toString() ? `?${queryParams.toString()}` : ""
    }`;
    const response: AxiosResponse<any> = await this.client.get(url);
    return response.data;
  }

  async getPreferredPerformances(): Promise<Performance[]> {
    const response: AxiosResponse<ApiResponse<Performance[]>> =
      await this.client.get("/performances/preferred");
    return response.data.data;
  }

  async addPreferredPerformance(performanceId: number): Promise<void> {
    await this.client.post(`/performances/${performanceId}/preferred`);
  }

  async removePreferredPerformance(performanceId: number): Promise<void> {
    await this.client.delete(`/performances/${performanceId}/preferred`);
  }

  // 티켓팅 관련 API
  async getTicketingRounds(): Promise<Round[]> {
    const response: AxiosResponse<ApiResponse<Round[]>> = await this.client.get(
      "/ticketing"
    );
    return response.data.data;
  }

  async getTicketingRound(roundId: number): Promise<Round> {
    const response: AxiosResponse<ApiResponse<Round>> = await this.client.get(
      `/ticketing/${roundId}`
    );
    return response.data.data;
  }

  // 티켓 관련 API
  async getMyTickets(): Promise<Ticket[]> {
    const response: AxiosResponse<ApiResponse<Ticket[]>> =
      await this.client.get("/tickets/owned");
    return response.data.data;
  }

  async getTicket(ticketId: number): Promise<Ticket> {
    const response: AxiosResponse<ApiResponse<Ticket>> = await this.client.get(
      `/tickets/owned/${ticketId}`
    );
    return response.data.data;
  }

  async addTicket(data: FormData): Promise<Ticket> {
    const response: AxiosResponse<ApiResponse<Ticket>> = await this.client.post(
      "/tickets/owned",
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response.data.data;
  }

  async updateTicket(data: Partial<Ticket>): Promise<Ticket> {
    const response: AxiosResponse<ApiResponse<Ticket>> = await this.client.put(
      "/tickets/owned",
      data
    );
    return response.data.data;
  }

  async deleteTicket(ticketId: number): Promise<void> {
    await this.client.delete(`/tickets/owned/${ticketId}`);
  }

  async getWishlistTickets(): Promise<Ticket[]> {
    const response: AxiosResponse<ApiResponse<Ticket[]>> =
      await this.client.get("/tickets/wishlist");
    return response.data.data;
  }

  async addWishlistTicket(data: Partial<Ticket>): Promise<Ticket> {
    const response: AxiosResponse<ApiResponse<Ticket>> = await this.client.post(
      "/tickets/wishlist",
      data
    );
    return response.data.data;
  }

  async removeWishlistTicket(ticketId: number): Promise<void> {
    await this.client.delete(`/tickets/wishlist/${ticketId}`);
  }

  async addToWishlist(sessionId: number): Promise<any> {
    const response = await this.client.post("/tickets/wishlist", {
      session_id: sessionId,
    });
    return response.data;
  }

  // 일정 관련 API
  async getSchedules(month?: string): Promise<Schedule[]> {
    const url = month ? `/schedules?month=${month}` : "/schedules";
    const response: AxiosResponse<ApiResponse<Schedule[]>> =
      await this.client.get(url);
    return response.data.data;
  }

  async addSchedule(
    data: Omit<Schedule, "id" | "member_id">
  ): Promise<Schedule> {
    const response: AxiosResponse<ApiResponse<Schedule>> =
      await this.client.post("/schedules", data);
    return response.data.data;
  }

  async updateSchedule(
    scheduleId: number,
    data: Partial<Schedule>
  ): Promise<Schedule> {
    const response: AxiosResponse<ApiResponse<Schedule>> =
      await this.client.put(`/schedules/${scheduleId}`, data);
    return response.data.data;
  }

  async deleteSchedule(scheduleId: number): Promise<void> {
    await this.client.delete(`/schedules/${scheduleId}`);
  }

  async getPersonalSchedule(scheduleId: number): Promise<Schedule> {
    const response: AxiosResponse<ApiResponse<Schedule>> =
      await this.client.get(`/schedules/personal/${scheduleId}`);
    return response.data.data;
  }

  async getPerformanceSchedule(scheduleId: number): Promise<Schedule> {
    const response: AxiosResponse<ApiResponse<Schedule>> =
      await this.client.get(`/schedules/performance/${scheduleId}`);
    return response.data.data;
  }

  // 알림: 디바이스 토큰 등록
  async registerDeviceToken(deviceToken: string): Promise<void> {
    await this.client.post("/notification/token", { deviceToken });
  }
}

// 검색 관련 타입 정의
export interface SearchPerformance {
  id: number;
  name: string;
  poster: string;
  place: string;
  startDateTime: string;
  endDateTime: string;
  genre: string;
}

export interface SearchResult {
  nextPage: number;
  size: number;
  performanceList: SearchPerformance[];
}

export interface SearchApiResponse {
  status: number;
  code: number;
  message: string;
  result?: SearchResult;
}

export interface SearchQuery {
  order?: "latest" | "rank";
  page?: number;
  size?: number;
  genre?: "musical" | "play" | "all";
  type?: "page" | "name";
  state?: "active" | "inactive";
  query?: string;
}

// 서버 연결 테스트 함수
export const testServerConnection = async (): Promise<boolean> => {
  try {
    const response = await fetch(`${API_BASE_URL}/health`, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      mode: "cors",
    });
    console.log("🔍 Server connection test:", {
      status: response.status,
      ok: response.ok,
      url: response.url,
    });
    return response.ok;
  } catch (error) {
    console.error("💥 Server connection failed:", error);
    return false;
  }
};

// 검색 API 호출 함수
export const searchPerformances = async (
  query: SearchQuery
): Promise<SearchApiResponse> => {
  try {
    const queryParams = new URLSearchParams();

    if (query.order) queryParams.append("order", query.order);
    if (query.page !== undefined)
      queryParams.append("page", query.page.toString());
    if (query.size !== undefined)
      queryParams.append("size", query.size.toString());
    if (query.genre) queryParams.append("genre", query.genre);
    if (query.state) queryParams.append("state", query.state);
    if (query.query) queryParams.append("query", query.query);

    queryParams.append("type", query.type || "name");

    const url = `${API_BASE_URL}/performance?${queryParams.toString()}`;

    // 요청 디버깅
    console.log("🔍 Search API Request:", {
      url,
      method: "GET",
      query: Object.fromEntries(queryParams.entries()),
      fullQuery: query,
    });

    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      mode: "cors",
    });

    // 응답 상태 디버깅
    console.log("📡 Search API Response Status:", {
      status: response.status,
      statusText: response.statusText,
      ok: response.ok,
      url: response.url,
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("❌ Search API Error Response:", {
        status: response.status,
        statusText: response.statusText,
        errorText,
        url: response.url,
      });
      throw new Error(
        `HTTP error! status: ${response.status}, message: ${errorText}`
      );
    }

    const data: SearchApiResponse = await response.json();

    // 성공 응답 디버깅
    console.log("✅ Search API Success Response:", {
      status: data.status,
      code: data.code,
      message: data.message,
      resultCount: data.result?.performanceList?.length || 0,
      nextPage: data.result?.nextPage,
      fullResponse: data,
    });

    return data;
  } catch (error) {
    console.error("💥 Search API Exception:", {
      error,
      message: error instanceof Error ? error.message : "Unknown error",
      stack: error instanceof Error ? error.stack : undefined,
    });

    // 개발용: 서버 연결 실패 시 모의 데이터 반환
    if (error instanceof Error && error.message.includes("Failed to fetch")) {
      console.log("🔄 Returning mock data for development");
      return {
        status: 200,
        code: 1000,
        message: "조회 성공 (모의 데이터)",
        result: {
          nextPage: 1,
          size: 10,
          performanceList: [
            {
              id: 1,
              name: "위대한 개츠비",
              poster: "https://via.placeholder.com/80x80",
              place: "블랙스퀘어 신한카드홀",
              startDateTime: "2025.7.11(월)",
              endDateTime: "2025.10.7(수)",
              genre: "뮤지컬",
            },
            {
              id: 2,
              name: "위키드",
              poster: "https://via.placeholder.com/80x80",
              place: "예술의전당",
              startDateTime: "2025.8.1(금)",
              endDateTime: "2025.11.30(일)",
              genre: "뮤지컬",
            },
          ],
        },
      };
    }

    throw error;
  }
};

export const apiClient = new ApiClient();
export default apiClient;
