import { apiClient } from './api';
import { deleteTicketWishlist } from './ticketApi';

export interface WishlistRequest {
  session_id: number;
}

export interface WishlistResponse {
  status: number;
  code: number;
  message: string;
}

export const wishlistService = {
  /**
   * 세션을 위시리스트에 추가
   * @param sessionId - 추가할 세션 ID
   * @returns Promise<WishlistResponse>
   */
  addToWishlist: async (sessionId: number): Promise<WishlistResponse> => {
    try {
      const response = await apiClient.addToWishlist(sessionId);
      return response;
    } catch (error) {
      console.error('위시리스트 추가 실패:', error);
      throw error;
    }
  },

  /**
   * 세션을 위시리스트에서 삭제
   * @param sessionId - 삭제할 세션 ID
   * @returns Promise<any>
   */
  removeFromWishlist: async (sessionId: number): Promise<any> => {
    try {
      const response = await deleteTicketWishlist(sessionId);
      return response;
    } catch (error) {
      console.error('위시리스트 삭제 실패:', error);
      throw error;
    }
  }
}; 