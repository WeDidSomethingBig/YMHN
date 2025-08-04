interface LoginRequest {
  email: string;
  password: string;
}

interface LoginResponse {
  status: string;
  code: string;
  message: string;
  result: any;
}

const API_BASE_URL = 'http://i13a308.p.ssafy.io:8000';

export const loginApi = async (loginData: LoginRequest): Promise<LoginResponse> => {
  console.log('🔐 로그인 API 호출 시작:', loginData);
  
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(loginData),
    });

    console.log('📡 로그인 API 응답 상태:', response.status, response.statusText);

    const data: LoginResponse = await response.json();
    
    if (!response.ok) {
      // 에러 응답도 data에 포함되어 있으므로 이를 throw
      throw { status: response.status, data };
    }

    console.log('✅ 로그인 성공:', data);
    return data;
  } catch (error) {
    console.error('❌ 로그인 API 에러:', error);
    throw error;
  }
};
