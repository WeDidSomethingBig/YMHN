import axios from 'axios';
import type { AxiosInstance, AxiosResponse } from 'axios';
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
  PaginationResponse
} from '../types';

// API 기본 설정
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // 요청 인터셉터 - 토큰 추가
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('accessToken');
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
          localStorage.removeItem('accessToken');
          localStorage.removeItem('refreshToken');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // 인증 관련 API
  async login(data: LoginRequest): Promise<LoginResponse> {
    const response: AxiosResponse<ApiResponse<LoginResponse>> = await this.client.post('/auth/login', data);
    return response.data.data;
  }

  async signup(data: SignupRequest): Promise<User> {
    const response: AxiosResponse<ApiResponse<User>> = await this.client.post('/members/me', data);
    return response.data.data;
  }

  async logout(): Promise<void> {
    await this.client.post('/auth/logout');
  }

  async checkEmailDuplication(email: string): Promise<boolean> {
    const response: AxiosResponse<ApiResponse<{ isDuplicate: boolean }>> = await this.client.get(`/members/duplication?email=${email}`);
    return response.data.data.isDuplicate;
  }

  async getMyInfo(): Promise<User> {
    const response: AxiosResponse<ApiResponse<User>> = await this.client.get('/members/me');
    return response.data.data;
  }

  async updateMyInfo(data: Partial<User>): Promise<User> {
    const response: AxiosResponse<ApiResponse<User>> = await this.client.put('/members/me', data);
    return response.data.data;
  }

  // 공연 관련 API
  async getPerformances(): Promise<Performance[]> {
    const response: AxiosResponse<ApiResponse<Performance[]>> = await this.client.get('/performances');
    return response.data.data;
  }

  async getPerformance(id: number): Promise<Performance> {
    const response: AxiosResponse<ApiResponse<Performance>> = await this.client.get(`/performances/${id}`);
    return response.data.data;
  }

  async getRecommendedPerformances(): Promise<Performance[]> {
    const response: AxiosResponse<ApiResponse<Performance[]>> = await this.client.get('/performances/recommendation');
    return response.data.data;
  }

  async getPreferredPerformances(): Promise<Performance[]> {
    const response: AxiosResponse<ApiResponse<Performance[]>> = await this.client.get('/performances/preferred');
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
    const response: AxiosResponse<ApiResponse<Round[]>> = await this.client.get('/ticketing');
    return response.data.data;
  }

  async getTicketingRound(roundId: number): Promise<Round> {
    const response: AxiosResponse<ApiResponse<Round>> = await this.client.get(`/ticketing/${roundId}`);
    return response.data.data;
  }

  // 티켓 관련 API
  async getMyTickets(): Promise<Ticket[]> {
    const response: AxiosResponse<ApiResponse<Ticket[]>> = await this.client.get('/tickets/owned');
    return response.data.data;
  }

  async getTicket(ticketId: number): Promise<Ticket> {
    const response: AxiosResponse<ApiResponse<Ticket>> = await this.client.get(`/tickets/owned/${ticketId}`);
    return response.data.data;
  }

  async addTicket(data: FormData): Promise<Ticket> {
    const response: AxiosResponse<ApiResponse<Ticket>> = await this.client.post('/tickets/owned', data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data.data;
  }

  async updateTicket(data: Partial<Ticket>): Promise<Ticket> {
    const response: AxiosResponse<ApiResponse<Ticket>> = await this.client.put('/tickets/owned', data);
    return response.data.data;
  }

  async deleteTicket(ticketId: number): Promise<void> {
    await this.client.delete(`/tickets/owned/${ticketId}`);
  }

  async getWishlistTickets(): Promise<Ticket[]> {
    const response: AxiosResponse<ApiResponse<Ticket[]>> = await this.client.get('/tickets/wishlist');
    return response.data.data;
  }

  async addWishlistTicket(data: Partial<Ticket>): Promise<Ticket> {
    const response: AxiosResponse<ApiResponse<Ticket>> = await this.client.post('/tickets/wishlist', data);
    return response.data.data;
  }

  async removeWishlistTicket(ticketId: number): Promise<void> {
    await this.client.delete(`/tickets/wishlist/${ticketId}`);
  }

  // 일정 관련 API
  async getSchedules(month?: string): Promise<Schedule[]> {
    const url = month ? `/schedules?month=${month}` : '/schedules';
    const response: AxiosResponse<ApiResponse<Schedule[]>> = await this.client.get(url);
    return response.data.data;
  }

  async addSchedule(data: Omit<Schedule, 'id' | 'member_id'>): Promise<Schedule> {
    const response: AxiosResponse<ApiResponse<Schedule>> = await this.client.post('/schedules', data);
    return response.data.data;
  }

  async updateSchedule(scheduleId: number, data: Partial<Schedule>): Promise<Schedule> {
    const response: AxiosResponse<ApiResponse<Schedule>> = await this.client.put(`/schedules/${scheduleId}`, data);
    return response.data.data;
  }

  async deleteSchedule(scheduleId: number): Promise<void> {
    await this.client.delete(`/schedules/${scheduleId}`);
  }

  async getPersonalSchedule(scheduleId: number): Promise<Schedule> {
    const response: AxiosResponse<ApiResponse<Schedule>> = await this.client.get(`/schedules/personal/${scheduleId}`);
    return response.data.data;
  }

  async getPerformanceSchedule(scheduleId: number): Promise<Schedule> {
    const response: AxiosResponse<ApiResponse<Schedule>> = await this.client.get(`/schedules/performance/${scheduleId}`);
    return response.data.data;
  }
}

export const apiClient = new ApiClient();
export default apiClient; 