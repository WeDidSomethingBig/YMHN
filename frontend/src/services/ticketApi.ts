interface TicketWishlistItem {
  id: number;
  name: string;
  actorList: string;
  date: string;
}

interface TicketWishlistResponse {
  status: string;
  code: string;
  message: string;
  result: {
    ticketWishlist: TicketWishlistItem[];
    nextPage: number;
    size: number;
  };
}

interface DeleteWishlistRequest {
  session_id: number;
}

interface DeleteWishlistResponse {
  status: string;
  code: string;
  message: string;
  result: any;
}

interface OwnedTicketItem {
  ticketId: number;
  genre: string;
  performanceName: string;
  seat: string;
  code: string;
  bookerName: string;
  phoneTail: string;
  ticketType: string;
  poster: string;
  datetime: string;
}

interface OwnedTicketsResponse {
  status: string;
  code: string;
  message: string;
  result: OwnedTicketItem[];
}

interface TicketDetailSession {
  sessionId: number;
  poster: string;
  name: string;
  actorList: string;
  datetime: string;
}

interface TicketDetailResponse {
  status: string;
  code: string;
  message: string;
  result: {
    ticketId: number;
    seat: string;
    code: string;
    name: string;
    phoneTail: string;
    discountType: string;
    ticketType: string;
    receiptImg: string;
    note: string;
    session: TicketDetailSession;
  };
}

interface TicketUpdateRequest {
  seat?: string;
  code?: string;
  name?: string;
  phoneTail?: string;
  discountType?: string;
  ticketType?: string;
  note?: string;
}

interface TicketUpdateResponse {
  status: string;
  code: string;
  message: string;
  result: null;
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://i13a308.p.ssafy.io';

export const getTicketWishlist = async (sort: 'name' | 'date', page: number = 0): Promise<TicketWishlistResponse> => {
  try {
    const accessToken = localStorage.getItem('accessToken');
    
    if (!accessToken) {
      throw new Error('AccessToken이 없습니다.');
    }

    const response = await fetch(`${API_BASE_URL}/tickets/wishlist?sort=${sort}&page=${page}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    });

    const data: TicketWishlistResponse = await response.json();

    if (!response.ok) {
      throw { status: response.status, data };
    }

    console.log('✅ 예매 예정 티켓 조회 성공:', data);
    return data;
  } catch (error) {
    console.error('❌ 예매 예정 티켓 조회 API 에러:', error);
    throw error;
  }
};

export const deleteTicketWishlist = async (sessionId: number): Promise<DeleteWishlistResponse> => {
  try {
    const accessToken = localStorage.getItem('accessToken');
    
    if (!accessToken) {
      throw new Error('AccessToken이 없습니다.');
    }

    const requestBody: DeleteWishlistRequest = {
      session_id: sessionId
    };

    const response = await fetch(`${API_BASE_URL}/tickets/wishlist`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    const data: DeleteWishlistResponse = await response.json();

    if (!response.ok) {
      throw { status: response.status, data };
    }

    console.log('✅ 예매 예정 티켓 삭제 성공:', data);
    return data;
  } catch (error) {
    console.error('❌ 예매 예정 티켓 삭제 API 에러:', error);
    throw error;
  }
};

export const getOwnedTickets = async (): Promise<OwnedTicketsResponse> => {
  try {
    const accessToken = localStorage.getItem('accessToken');
    
    if (!accessToken) {
      throw new Error('AccessToken이 없습니다.');
    }

    const response = await fetch(`${API_BASE_URL}/tickets/owned`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    });

    const data: OwnedTicketsResponse = await response.json();

    if (!response.ok) {
      throw { status: response.status, data };
    }

    console.log('✅ 보유 티켓 조회 성공:', data);
    return data;
  } catch (error) {
    console.error('❌ 보유 티켓 조회 API 에러:', error);
    throw error;
  }
};

export const getTicketDetail = async (ticketId: number): Promise<TicketDetailResponse> => {
  try {
    const accessToken = localStorage.getItem('accessToken');
    
    if (!accessToken) {
      throw new Error('AccessToken이 없습니다.');
    }

    const response = await fetch(`${API_BASE_URL}/tickets/owned/${ticketId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    });

    const data: TicketDetailResponse = await response.json();

    if (!response.ok) {
      throw { status: response.status, data };
    }

    console.log('✅ 티켓 상세 조회 성공:', data);
    return data;
  } catch (error) {
    console.error('❌ 티켓 상세 조회 API 에러:', error);
    throw error;
  }
};

export const updateTicket = async (ticketId: number, updateData: TicketUpdateRequest): Promise<TicketUpdateResponse> => {
  try {
    const accessToken = localStorage.getItem('accessToken');
    
    if (!accessToken) {
      throw new Error('AccessToken이 없습니다.');
    }

    const response = await fetch(`${API_BASE_URL}/tickets/owned/${ticketId}`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updateData),
    });

    const data: TicketUpdateResponse = await response.json();

    if (!response.ok) {
      throw { status: response.status, data };
    }

    console.log('✅ 티켓 수정 성공:', data);
    return data;
  } catch (error) {
    console.error('❌ 티켓 수정 API 에러:', error);
    throw error;
  }
}; 