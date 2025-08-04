interface SignupRequest {
  name: string;
  email: string;
  number: string;
  password: string;
}

interface SignupResponse {
  status: string;
  code: string;
  message: string;
  result: string;
}

interface EmailCheckResponse {
  status: string;
  code: string;
  message: string;
  result: {
    duplicated: boolean;
  } | null;
}

const API_BASE_URL = 'http://i13a308.p.ssafy.io:8000';

export const signupApi = async (signupData: SignupRequest): Promise<SignupResponse> => {
  console.log('🚀 회원가입 API 호출 시작:', signupData);
  
  try {
    const response = await fetch(`${API_BASE_URL}/members/me`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(signupData),
    });

    console.log('📡 API 응답 상태:', response.status, response.statusText);

    const data: SignupResponse = await response.json();
    
    if (!response.ok) {
      // 에러 응답도 data에 포함되어 있으므로 이를 throw
      throw { status: response.status, data };
    }

    console.log('✅ 회원가입 성공:', data);
    return data;
  } catch (error) {
    console.error('❌ 회원가입 API 에러:', error);
    throw error;
  }
};

export const checkEmailDuplication = async (email: string): Promise<EmailCheckResponse> => {
  console.log('🔍 이메일 중복 검사 시작:', email);
  
  try {
    const response = await fetch(`${API_BASE_URL}/members/duplication?email=${encodeURIComponent(email)}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    console.log('📡 이메일 중복 검사 응답 상태:', response.status, response.statusText);

    const data: EmailCheckResponse = await response.json();
    console.log('✅ 이메일 중복 검사 완료:', data);
    return data;
  } catch (error) {
    console.error('❌ 이메일 중복 검사 API 에러:', error);
    throw error;
  }
}; 