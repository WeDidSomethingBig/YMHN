import { apiClient } from './api';

export interface PerformanceDetailResponse {
  status: string;
  code: string;
  message: string;
  result: {
    performance: {
      id: number;
      name: string;
      state: string;
      startDateTime: string;
      endDateTime: string;
      runTime: string;
      genre: string;
      poster: string;
      is_preferred: boolean;
      infoImg: string[];
    };
    sessions: Array<{
      sessionId: number;
      date: string;
      time: string;
      actors: string;
      sessionStatus: 'WISH' | 'OWNED' | 'NONE';
    }>;
    roles: Array<{
      roleName: string;
      actorList: string[];
    }>;
  };
}

export interface PerformanceRecommendationResponse {
  status: string;
  code: string;
  message: string;
  result: {
    recommendationList: Array<{
      id: number;
      name: string;
      poster: string;
      place: string;
      startDateTime: string;
      endDateTime: string;
      genre: string;
    }>;
  };
}

export interface PerformanceSearchResponse {
  status: string;
  code: string;
  message: string;
  result: {
    nextPage: number;
    size: number;
    performanceList: Array<{
      id: number;
      name: string;
      poster: string;
      place: string;
      startDateTime: string;
      endDateTime: string;
      genre: string;
    }>;
  };
}

export interface PerformanceSearchParams {
  order?: 'latest' | 'rank';
  page?: number;
  size?: number;
  genre?: '뮤지컬' | '연극' | 'all';
  type?: 'page' | 'name';
  state?: 'active' | 'inactive';
  query?: string;
}

export interface PerformanceFilterParams {
  type?: 'date' | 'cast';
  character?: string;
  actor?: string;
}

class PerformanceService {
  async getPerformanceDetail(
    performanceId: number, 
    filterParams?: PerformanceFilterParams
  ): Promise<PerformanceDetailResponse> {
    try {
      const data = await apiClient.getPerformanceDetailWithFilter(performanceId, filterParams);
      return data;
    } catch (error) {
      console.error('Error fetching performance detail:', error);
      throw error;
    }
  }

  async getPerformanceDetailByDate(performanceId: number): Promise<PerformanceDetailResponse> {
    return this.getPerformanceDetail(performanceId, { type: 'date' });
  }

  async getPerformanceDetailByCast(
    performanceId: number, 
    character: string, 
    actor?: string
  ): Promise<PerformanceDetailResponse> {
    const params: PerformanceFilterParams = {
      type: 'cast',
      character
    };
    
    if (actor) {
      params.actor = actor;
    }
    
    return this.getPerformanceDetail(performanceId, params);
  }

  async getPerformanceRecommendation(): Promise<PerformanceRecommendationResponse> {
    try {
      const data = await apiClient.getPerformanceRecommendation();
      return data;
    } catch (error) {
      console.error('Error fetching performance recommendation:', error);
      throw error;
    }
  }

  async searchPerformances(params?: PerformanceSearchParams): Promise<PerformanceSearchResponse> {
    try {
      const data = await apiClient.searchPerformances(params);
      return data;
    } catch (error) {
      console.error('Error searching performances:', error);
      throw error;
    }
  }

  async searchPerformancesByName(name: string): Promise<PerformanceSearchResponse> {
    try {
      const data = await apiClient.searchPerformances({
        type: 'name',
        query: name
      });
      return data;
    } catch (error) {
      console.error('Error searching performances by name:', error);
      throw error;
    }
  }

  async getTop5Performances(): Promise<PerformanceSearchResponse> {
    try {
      const data = await this.searchPerformances({
        order: 'rank',
        page: 0,
        size: 5,
        type: 'page'
      });
      return data;
    } catch (error) {
      console.error('Error fetching top 5 performances:', error);
      throw error;
    }
  }
}

export const performanceService = new PerformanceService();
export default performanceService; 