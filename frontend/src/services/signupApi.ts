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

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://i13a308.p.ssafy.io";

export const signupApi = async (
  signupData: SignupRequest
): Promise<SignupResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/members/me`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(signupData),
    });

    const data: SignupResponse = await response.json();

    if (!response.ok) {
      // 에러 응답도 data에 포함되어 있으므로 이를 throw
      throw { status: response.status, data };
    }

    return data;
  } catch (error) {
    console.error("❌ 회원가입 API 에러:", error);
    throw error;
  }
};

export const checkEmailDuplication = async (
  email: string
): Promise<EmailCheckResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/email-duplication`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: EmailCheckResponse = await response.json();
    return data;
  } catch (error) {
    console.error("❌ 이메일 중복 검사 API 에러:", error);
    throw error;
  }
};
