import axios from "axios";
import type { AxiosInstance, AxiosResponse } from "axios";

// API 응답 타입
export interface ApiResponse<T> {
  status: number;
  code: number;
  message?: string;
  result?: T;
}

export interface ApiResponseMsg {
  status: number;
  code: number;
  message?: string;
}

export interface Schedule {
  scheduleId: number;
  type: string;
  date: string;
  time: string;
  content: string;
  roundId: number;
  sessionId?: string;
  casts?: string;
}

export interface DaySchedule {
  date: string;
  weekday: string;
  scheduleList: Schedule[];
}

export interface MonthSchedule {
  dayList: DaySchedule[];
}

export interface ticket {
  ticketId: number;
  seat: string;
  code: string;
  ticketName: string;
  phoneTail: string;
  ticketType: string;
  discountType: string;
  ticketNote: string;
  ticketImg: string;
}

export interface PerformanceSchedule {
  scheduleId: number;
  type: string;
  date: string;
  time: string;
  content: string;
  note: string;
  roundId: number;
  sessionId: number;
  performanceTitle: string;
  venue: string;
  casts: string;
  performanceId: number;
  poster: string;
  tickets: ticket[];
}

// API 기본 설정
const API_BASE_URL = "https://i13a308.p.ssafy.io";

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
        // const token =
        // "eyJhbGciOiJIUzM4NCJ9.eyJzdWIiOiJtaW5qdUBnbWFpbC5jb20iLCJhdXRoIjoibWluanVAZ21haWwuY29tIiwiaWF0IjoxNzU0MzgwMDMzLCJleHAiOjE3NTQzODM2MzN9.oiPdWtPVwvOC-ZRxEp63_HPKp3GtqU7iCq_93aLipi7J4LzSKoN5m-Bd0_tkAcz9";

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

  // 일정 관련 API

  // 월별 캘린더 데이터 조회
  async getMonthCalendar(date?: string): Promise<MonthSchedule> {
    // const url = date ? `/schedules?date=${date}` : "/schedules";
    const url = `/schedules?date=${date}`;
    const response: AxiosResponse<ApiResponse<MonthSchedule>> =
      await this.client.get(url);
    return response.data.result;
  }

  // 주별 캘린더 데이터 조회
  // async getWeekCalendar(date?: string): Promise<DaySchedule[]> {
  //   const url = `/schedules?date=${date}`;
  //   const response: AxiosResponse<ApiResponse<DaySchedule[]>> =
  //     await this.client.get(url);
  //   return response.data.result;
  // }

  // 개인 일정 추가
  async addSchedule(data: Partial<Schedule>): Promise<ApiResponseMsg> {
    const response: AxiosResponse<ApiResponseMsg> = await this.client.post(
      "/schedules/personal",
      data
    );
    return response.data;
  }

  // 개인 일정 수정
  async updateSchedule(
    scheduleId: number,
    data: Partial<Schedule>
  ): Promise<ApiResponseMsg> {
    const response: AxiosResponse<ApiResponseMsg> = await this.client.patch(
      `/schedules/personal/${scheduleId}`,
      data
    );
    return response.data;
  }

  // 개인 일정 삭제
  async deleteSchedule(scheduleId: number): Promise<void> {
    await this.client.delete(`/schedules/${scheduleId}`);
  }

  // 개인 일정 조회
  async getPersonalSchedule(scheduleId: number): Promise<Schedule> {
    const response: AxiosResponse<ApiResponse<Schedule>> =
      await this.client.get(`/schedules/personal/${scheduleId}`);
    if (!response.data.result) {
      throw new Error("일정 데이터를 찾을 수 없습니다.");
    }
    return response.data.result;
  }

  // 공연 일정 조회
  async getPerformanceSchedule(
    scheduleId: number
  ): Promise<PerformanceSchedule> {
    const response: AxiosResponse<ApiResponse<PerformanceSchedule>> =
      await this.client.get(`/schedules/performance/${scheduleId}`);
    return response.data.result;
  }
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

export const myCalApiClient = new ApiClient();
export default myCalApiClient;
