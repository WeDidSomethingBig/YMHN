import axios from 'axios';
import type { AxiosRequestConfig } from 'axios';

// 실제 API 응답 데이터 인터페이스
export interface RawTicketingPerformanceRO {
  roundId: number;
  ticketingDatetime: string;
  roundNum: number;
  performanceId: number;
  name: string;
  kopisId: string;
  poster: string;
  place: string;
  startDatetime: string;
  endDatetime: string;
  isPreferred: boolean;
}

// 화면 구성에 필요한 가공된 데이터 인터페이스
export interface TicketingPerformanceRO {
  roundId: number;
  ticketingDatetime: string;
  roundNum: number;
  performanceId: number;
  name: string;
  poster: string;
  place: string;
  isPreferred: boolean;
}

export interface TicketingResponse {
  status: string;
  code: string;
  message: string;
  result: {
    performanceList: RawTicketingPerformanceRO[];
  };
}

export interface TicketingSearchParams {
  type: 'date' | 'name';
  year?: number;
  month?: number;
  day?: number;
  name?: string;
  state?: string;
}

export class TicketingService {
  private static baseURL = import.meta.env.VITE_API_BASE_URL || 'https://i13a308.p.ssafy.io';

  /**
   * 토큰을 헤더에 포함한 요청 설정 생성
   */
  private static getRequestConfig(): AxiosRequestConfig {
    const token = localStorage.getItem('accessToken');
    const config: AxiosRequestConfig = {};
    
    if (token) {
      config.headers = {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      };
    }
    
    return config;
  }

  /**
   * API 응답 데이터를 화면 구성에 필요한 정보만 가공
   */
  private static processTicketingData(rawData: RawTicketingPerformanceRO[]): TicketingPerformanceRO[] {
    return rawData.map(item => ({
      roundId: item.roundId,
      ticketingDatetime: item.ticketingDatetime,
      roundNum: item.roundNum,
      performanceId: item.performanceId,
      name: item.name,
      poster: item.poster,
      place: item.place,
      isPreferred: item.isPreferred,
    }));
  }

  /**
   * 날짜별 티켓팅 정보 조회
   */
  static async getTicketingByDate(
    year: number,
    month: number,
    day: number,
  ): Promise<TicketingPerformanceRO[]> {
    try {
      const params = new URLSearchParams({
        type: 'date',
        year: year.toString(),
        month: month.toString(),
        day: day.toString(),
      });

      const response = await axios.get<TicketingResponse>(
        `${this.baseURL}/ticketing?${params}`,
        this.getRequestConfig()
      );
      
      if (response.data.status === 'SUCCESS') {
        // API 응답 데이터를 가공하여 반환
        return this.processTicketingData(response.data.result.performanceList);
      } else {
        throw new Error(response.data.message || '티켓팅 정보 조회에 실패했습니다.');
      }
    } catch (error) {
      console.error('Error fetching ticketing data:', error);
      throw error;
    }
  }

  /**
   * 공연명으로 티켓팅 정보 검색
   */
  static async getTicketingByName(
    name: string,
    state?: string
  ): Promise<TicketingPerformanceRO[]> {
    try {
      const params = new URLSearchParams({
        type: 'name',
        name: name,
      });

      if (state) {
        params.append('state', state);
      }

      const response = await axios.get<TicketingResponse>(
        `${this.baseURL}/ticketing?${params}`,
        this.getRequestConfig()
      );
      
      if (response.data.status === 'SUCCESS') {
        return this.processTicketingData(response.data.result.performanceList);
      } else {
        throw new Error(response.data.message || '티켓팅 정보 검색에 실패했습니다.');
      }
    } catch (error) {
      console.error('Error searching ticketing data:', error);
      throw error;
    }
  }
} 