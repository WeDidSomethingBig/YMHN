import axios from 'axios';

export interface PlatformRO {
  platformId: number;
  name: string;
  link: string;
}

export interface RoundInfoRO {
  roundId: number;
  roundNum: number;
  ticketingDatetime: string;
  openStart: string;
  openEnd: string;
}

export interface PerformanceInfoRO {
  performanceId: number;
  name: string;
  kopisId: string;
  poster: string;
  place: string;
  startDatetime: string;
  endDatetime: string;
  genre: string;
  cast: string;
  runtime: string;
  enterprise: string;
  price: string;
  state: string;
  performanceRank: number;
  infoImages: string[];
  isPreferred: boolean;
  platforms: PlatformRO[];
}

export interface SessionRO {
  sessionId: number;
  datetime: string;
  performanceId: number;
  actorList: string;
  ticketingState: 'WISH' | 'OWNED' | 'NONE';
}

export interface TicketingDetailResponseRO {
  roundInfo: RoundInfoRO;
  performanceInfo: PerformanceInfoRO;
  sessions: SessionRO[];
}

export class TicketingDetailService {
  static async getTicketingDetail(roundId: number): Promise<TicketingDetailResponseRO> {
    try {
      const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://i13a308.p.ssafy.io:8000';
      
      // 토큰 가져오기
      const token = localStorage.getItem('accessToken');
      
      const response = await axios.get(`${API_BASE_URL}/ticketing/${roundId}`, {
        headers: {
          'Authorization': token ? `Bearer ${token}` : '',
        }
      });
      
      // API 응답 구조에 맞게 처리
      if (response.data.status === 'SUCCESS') {
        return response.data.result;
      } else {
        throw new Error(response.data.message || '티켓팅 상세 정보를 불러오는데 실패했습니다.');
      }
    } catch (error) {
      console.error('Error fetching ticketing detail:', error);
      throw error;
    }
  }
} 