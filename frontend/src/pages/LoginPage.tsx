import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { theme } from "../styles/GlobalStyles";
import HeaderNavigation from "../components/Layout/HeaderNavigation";
import EyeIcon from "/Eye.svg";
import EyeOffIcon from "/Eye_off.svg";
import { loginApi } from "../services/loginApi";
import { useAuth } from "../contexts/AuthContext";

const LoginContainer = styled.div`
  width: 100%;
  min-height: 100vh;
  background: ${theme.colors.background};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding: 20px;
  box-sizing: border-box;
  overflow-y: auto;

  @media (max-height: 600px) {
    justify-content: flex-start;
    padding-top: 40px;
  }
`;

const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex: 1;
  width: 100%;
  max-width: 400px;
  padding: 2rem 0;
`;

const Logo = styled.div`
  width: 140px;
  height: 210px;
  background: url("/LoginLogo.svg") no-repeat center;
  background-size: contain;
  margin-bottom: 30px;

  @media (max-width: 360px) {
    width: 100px;
    height: 150px;
  }
`;

const FormContainer = styled.div`
  width: 100%;
  max-width: 400px;
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const InputLabel = styled.label`
  font-family: ${theme.fonts.primary};
  font-weight: ${theme.fontWeights.semibold};
  font-size: ${theme.fontSizes.base};
  color: #8b6852;
  margin-bottom: 4px;
`;

const InputWrapper = styled.div`
  position: relative;
  width: 100%;
`;

const StyledInput = styled.input`
  width: 100%;
  height: 44px;
  background: ${theme.colors.background};
  border: 1px solid #8b6852;
  border-radius: ${theme.borderRadius.md};
  padding: 0 16px;
  font-family: ${theme.fonts.primary};
  font-weight: ${theme.fontWeights.semibold};
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.text.primary};
  box-sizing: border-box;

  &:focus {
    border-color: #8b6852;
    outline: none;
  }
`;

const PasswordInput = styled(StyledInput)`
  padding-right: 50px;
`;

const EyeIconButton = styled.button`
  position: absolute;
  right: 0px;
  top: 50%;
  transform: translateY(-50%);
  height: 24px;
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #4b4b4b;
  font-size: 16px;

  img {
    width: 20px;
    height: 20px;
    opacity: 0.7;
  }

  &:hover img {
    opacity: 1;
  }
`;

const ForgotPassword = styled.button`
  font-family: ${theme.fonts.primary};
  font-weight: ${theme.fontWeights.semibold};
  font-size: ${theme.fontSizes.sm};
  color: #8b6852;
  background: none;
  border: none;
  cursor: pointer;
  text-align: center;
  margin: 8px 0;

  &:hover {
    text-decoration: underline;
  }
`;

const LoginButton = styled.button`
  width: 100%;
  height: 48px;
  background: #feecaa;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${theme.fonts.primary};
  font-weight: ${theme.fontWeights.semibold};
  font-size: ${theme.fontSizes.lg};
  color: ${theme.colors.background};
  margin-top: 15px;
  transition: all 0.2s ease;

  &:hover {
    background: #f5e6a0;
  }

  &:active {
    transform: scale(0.98);
  }
`;

const ErrorMessage = styled.div`
  font-family: ${theme.fonts.primary};
  font-weight: ${theme.fontWeights.semibold};
  font-size: ${theme.fontSizes.sm};
  color: #dc3545;
  text-align: center;
  margin: 8px 0;
`;

const SignupLink = styled.button`
  font-family: ${theme.fonts.primary};
  font-weight: ${theme.fontWeights.semibold};
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.text.primary};
  background: none;
  border: none;
  cursor: pointer;
  text-align: center;
  margin-top: 15px;

  &:hover {
    text-decoration: underline;
  }
`;

const SignupHighlight = styled.span`
  color: #8b6852;
  font-weight: bold;
  transition: all 0.2s ease;
  cursor: pointer;
`;

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, setUserId } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [emailCleared, setEmailCleared] = useState(false);
  const [passwordCleared, setPasswordCleared] = useState(false);
  const [loginError, setLoginError] = useState("");

  const handleLogin = async () => {
    // 로그인 에러 초기화
    setLoginError("");

    // 기본 유효성 검사
    if (!email.trim() || !password.trim()) {
      setLoginError("이메일과 비밀번호를 입력해주세요.");
      return;
    }

    // 로그인 API 호출
    try {
      const loginData = {
        email: email.trim(),
        password: password,
      };

      const response = await loginApi(loginData);

      if (response.status === "201 CREATED") {
        console.log("🎉 로그인 성공! 홈페이지로 이동합니다.");
        
        // 사용자 ID 설정 (API 응답에서 가져오거나 이메일을 ID로 사용)
        const userId = email.trim();
        setUserId(userId);
        
        // AuthContext 업데이트 (API에서 받은 name 전달)
        const userName = response.result?.name; // 안전한 접근
        await login(email.trim(), password, userName);
        
        // 로그인 성공 시 홈페이지로 이동
        navigate("/");
      } else {
        console.error("⚠️ 로그인 실패:", response);
        setLoginError("로그인에 실패했습니다.");
      }
    } catch (error: any) {
      console.error("💥 로그인 중 에러 발생:", error);

      // 서버에서 받은 에러 메시지 처리
      if (error.data && error.data.message) {
        setLoginError(error.data.message);
      } else {
        setLoginError("로그인 중 오류가 발생했습니다.");
      }
    }
  };

  const handleForgotPassword = () => {
    // 비밀번호 찾기 로직 구현
    console.log("Forgot password clicked");
  };

  const handleSignup = () => {
    // 회원가입 페이지로 이동
    navigate("/signup");
  };

  const handleEmailFocus = () => {
    if (!emailCleared) {
      setEmail("");
      setEmailCleared(true);
    }
    // 에러 초기화
    setLoginError("");
  };

  const handlePasswordFocus = () => {
    if (!passwordCleared) {
      setPassword("");
      setPasswordCleared(true);
    }
    // 에러 초기화
    setLoginError("");
  };

  const handleUserClick = () => {
    navigate("/profile");
  };

  return (
    <LoginContainer>
      <HeaderNavigation showBackButton={false} showUserButton={false} />
      <ContentContainer>
        <Logo />

        <FormContainer>
          <InputGroup>
            <InputLabel>이메일</InputLabel>
            <InputWrapper>
              <StyledInput
                type="email"
                value={email}
                placeholder="이메일을 입력하라냥"
                onChange={(e) => setEmail(e.target.value)}
                onFocus={handleEmailFocus}
              />
            </InputWrapper>
          </InputGroup>

          <InputGroup>
            <InputLabel>비밀번호</InputLabel>
            <InputWrapper>
              <PasswordInput
                type={showPassword ? "text" : "password"}
                value={password}
                placeholder="비밀번호를 입력하라냥"
                onChange={(e) => setPassword(e.target.value)}
                onFocus={handlePasswordFocus}
              />
              <EyeIconButton onClick={() => setShowPassword(!showPassword)}>
                <img
                  src={showPassword ? EyeIcon : EyeOffIcon}
                  alt="비밀번호 표시/숨김"
                />
              </EyeIconButton>
            </InputWrapper>
          </InputGroup>

          {loginError && <ErrorMessage>{loginError}</ErrorMessage>}

          <ForgotPassword onClick={handleForgotPassword}>
            비밀번호 잊어버렸냥?
          </ForgotPassword>

          <LoginButton onClick={handleLogin}>LOG IN</LoginButton>

          <SignupLink onClick={handleSignup}>
            회원가입 안 했냥? <SignupHighlight>회원가입</SignupHighlight>
          </SignupLink>
        </FormContainer>
      </ContentContainer>
    </LoginContainer>
  );
};

export default LoginPage;
