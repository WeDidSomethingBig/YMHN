import { apiClient } from './api';

export interface PerformanceDetailResponse {
  status: number;
  code: number;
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
      preferenceId: number;
      infoImg: string[];
    };
    roundList: Array<{
      actorList: string[];
      date: string;
      time: string;
      preferenceId: number;
    }>;
    roleList: Array<{
      roleName: string;
      actorList: string[];
    }>;
  };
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
}

export const performanceService = new PerformanceService();
export default performanceService; 