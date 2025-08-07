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
  ticketType?: number; // string에서 number로 변경
  note?: string;
}

interface TicketUpdateResponse {
  status: string;
  code: string;
  message: string;
  result: null;
}

interface TicketDeleteResponse {
  status: string;
  code: string;
  message: string;
  result: null;
}

interface TicketRegisterResponse {
  status: string;
  code: string;
  message: string;
  result: {
    successCount: number;
    failureCount: number;
    successTicketList: Array<{
      ticketId: number;
      seat: string;
      name: string;
      phoneTail: string;
      discountType: string;
      ticketType: string;
      receiptImg: string;
      note: string;
      session: {
        sessionId: number;
        poster: string;
        name: string;
        actorList: string;
        datetime: string;
      };
      code: string;
    }>;
    failureTicketList: any[];
  };
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://i13a308.p.ssafy.io:8000';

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

    return data;
  } catch (error) {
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

    return data;
  } catch (error) {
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

    return data;
  } catch (error) {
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

    return data;
  } catch (error) {
    throw error;
  }
};

export const updateTicket = async (ticketId: number, updateData: TicketUpdateRequest): Promise<TicketUpdateResponse> => {
  try {
    const accessToken = localStorage.getItem('accessToken');
    
    if (!accessToken) {
      throw new Error('AccessToken이 없습니다.');
    }

    // 티켓 타입을 숫자로 변환
    const processedUpdateData = { ...updateData };
    if (updateData.ticketType !== undefined) {
      
      // 문자열을 숫자로 변환
      if (typeof updateData.ticketType === 'string') {
        const ticketTypeMap: { [key: string]: number } = {
          '직접 예매': 0,
          '양도': 1,
          '양수': 2
        };
        const convertedType = ticketTypeMap[updateData.ticketType] || 0;
        processedUpdateData.ticketType = convertedType;
      } else if (typeof updateData.ticketType === 'number') {
      }
    }

    const response = await fetch(`${API_BASE_URL}/tickets/owned/${ticketId}`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(processedUpdateData),
    });

    // 204 No Content 응답 처리
    if (response.status === 204) {
      return {
        status: '204 NO_CONTENT',
        code: '1000',
        message: '티켓 수정에 성공하였습니다.',
        result: null
      };
    }

    const data: TicketUpdateResponse = await response.json();

    if (!response.ok) {
      throw { status: response.status, data };
    }

    return data;
  } catch (error) {
    throw error;
  }
};

export const deleteTicket = async (ticketId: number): Promise<TicketDeleteResponse> => {
  try {
    const accessToken = localStorage.getItem('accessToken');
    
    if (!accessToken) {
      throw new Error('AccessToken이 없습니다.');
    }

    const response = await fetch(`${API_BASE_URL}/tickets/owned/${ticketId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    });

    // 204 No Content 응답 처리
    if (response.status === 204) {
      return {
        status: '204 NO_CONTENT',
        code: '1000',
        message: '티켓 삭제에 성공하였습니다.',
        result: null
      };
    }

    const data: TicketDeleteResponse = await response.json();

    if (!response.ok) {
      throw { status: response.status, data };
    }

    return data;
  } catch (error) {
    throw error;
  }
};

export const analyzeOCR = async (files: File[]): Promise<TicketRegisterResponse> => {
  try {
    const accessToken = localStorage.getItem('accessToken');
    
    if (!accessToken) {
      console.error('❌ AccessToken이 없습니다.');
      throw new Error('AccessToken이 없습니다.');
    }

    const formData = new FormData();
    files.forEach((file, index) => {
      formData.append('receipts', file);
    });

    for (let [key, value] of formData.entries()) {
    }

    const requestOptions = {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        // Content-Type은 FormData를 사용하므로 자동으로 설정됨
      },
      body: formData,
    };

    // 네트워크 연결 테스트
    try {
      const testResponse = await fetch(`${API_BASE_URL}/health`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
    } catch (testError) {
      
      // 다른 가능한 URL들 테스트
      const testUrls = [
        'http://i13a308.p.ssafy.io:8000',
        'http://i13a308.p.ssafy.io:8080',
        'http://localhost:8000',
        'http://localhost:8080'
      ];
      
      console.log('🔍 다른 URL들 테스트 중...');
      for (const testUrl of testUrls) {
        try {
          const testRes = await fetch(`${testUrl}/health`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
          });
          console.log(`✅ ${testUrl} 연결 성공:`, testRes.status);
        } catch (err) {
          console.log(`❌ ${testUrl} 연결 실패:`, err);
        }
      }
    }

    const response = await fetch(`${API_BASE_URL}/tickets/ocr`, requestOptions);

    // 응답이 JSON이 아닐 수 있으므로 확인
    const contentType = response.headers.get('content-type');

    let data: TicketRegisterResponse;
    
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    } else {
      const textResponse = await response.text();
      throw new Error(`예상치 못한 응답 형식: ${contentType}`);
    }

    if (!response.ok) {
      throw { status: response.status, data };
    }

    return data;
  } catch (error) {
    throw error;
  }
};

// 티켓 저장 함수 (POST) - 배열 형태로 여러 티켓을 한 번에 저장
export const registerTickets = async (ticketDataList: Array<{
  seat: string;
  code: string;
  name: string;
  phoneTail: string;
  discountType: string;
  ticketType: string;
  receiptImg: string;
  note: string;
  sessionId: number;
}>): Promise<any> => {
  try {
    const accessToken = localStorage.getItem('accessToken');
    
    if (!accessToken) {
      console.error('❌ AccessToken이 없습니다.');
      throw new Error('AccessToken이 없습니다.');
    }

    // 티켓 타입을 숫자로 변환
    const ticketTypeMap: { [key: string]: number } = {
      '직접예매': 0,
      '양도': 1,
      '양수': 2
    };
    
    // 각 티켓 데이터를 처리
    const processedTicketDataList = ticketDataList.map(ticketData => ({
      ...ticketData,
      ticketType: ticketTypeMap[ticketData.ticketType] || 0,
      // sessionId가 0이면 undefined로 처리 (서버에서 자동 할당)
      ...(ticketData.sessionId === 0 && { sessionId: undefined })
    }));

    console.log('📤 전송할 티켓 데이터 배열:', processedTicketDataList);

    const response = await fetch(`${API_BASE_URL}/tickets/owned`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(processedTicketDataList),
    });

    console.log('📥 서버 응답 상태:', response.status);
    console.log('📥 서버 응답 헤더:', response.headers);

    const contentType = response.headers.get('content-type');
    let data;
    
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
      console.log('📥 서버 응답 데이터:', data);
    } else {
      const textResponse = await response.text();
      console.log('📥 서버 응답 텍스트:', textResponse);
      throw new Error(`예상치 못한 응답 형식: ${contentType}`);
    }

    if (!response.ok) {
      console.error('❌ 서버 에러:', response.status, data);
      throw { status: response.status, data };
    }

    return data;
  } catch (error) {
    console.error('💥 registerTickets 에러:', error);
    throw error;
  }
};