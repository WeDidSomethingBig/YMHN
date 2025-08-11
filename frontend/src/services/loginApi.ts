interface LoginRequest {
  email: string;
  password: string;
}

interface LoginResponse {
  status: string;
  code: string;
  message: string;
  result: {
    name: string;
  };
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://i13a308.p.ssafy.io';

export const loginApi = async (loginData: LoginRequest): Promise<LoginResponse> => {
  
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(loginData),
      credentials: 'include', // 쿠키를 포함하여 요청
    });

    const data: LoginResponse = await response.json();
    
    if (!response.ok) {
      // 에러 응답도 data에 포함되어 있으므로 이를 throw
      throw { status: response.status, data };
    }

    // 헤더에서 accessToken 추출
    const authorizationHeader = response.headers.get('Authorization');
    if (authorizationHeader && authorizationHeader.startsWith('Bearer ')) {
      const accessToken = authorizationHeader.substring(7);
      localStorage.setItem('accessToken', accessToken);
      console.log('AccessToken 저장 완료');
    } else {
      console.warn('⚠️ Authorization 헤더를 찾을 수 없습니다.');
    }

    // 쿠키에서 refreshToken은 자동으로 브라우저가 관리
    console.log('RefreshToken은 쿠키로 자동 관리됨');

    console.log('로그인 성공:', data);
    return data;
  } catch (error) {
    console.error('❌ 로그인 API 에러:', error);
    throw error;
  }
};
