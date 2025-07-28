import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { theme } from '../styles/GlobalStyles';

const LoginContainer = styled.div`
  width: 100%;
  min-height: 100vh;
  background: ${theme.colors.background};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
  box-sizing: border-box;
  overflow-y: auto;
  
  @media (max-height: 600px) {
    justify-content: flex-start;
    padding-top: 40px;
  }
`;

const Logo = styled.div`
  width: 120px;
  height: 180px;
  background: url('/LoginLogo.svg') no-repeat center;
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
  color: #8B6852;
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
  border: 1px solid #8B6852;
  border-radius: ${theme.borderRadius.md};
  padding: 0 16px;
  font-family: ${theme.fonts.primary};
  font-weight: ${theme.fontWeights.semibold};
  font-size: ${theme.fontSizes.sm};
  color: ${theme.colors.text.primary};
  box-sizing: border-box;
  
  &:focus {
    border-color: #8B6852;
    outline: none;
  }
`;

const PasswordInput = styled(StyledInput)`
  padding-right: 50px;
`;

const EyeIcon = styled.button`
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  width: 24px;
  height: 24px;
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #4B4B4B;
  font-size: 16px;
`;

const ForgotPassword = styled.button`
  font-family: ${theme.fonts.primary};
  font-weight: ${theme.fontWeights.semibold};
  font-size: ${theme.fontSizes.sm};
  color: #8B6852;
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
  background: #FEECAA;
  border-radius: ${theme.borderRadius.lg};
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
    background: #F5E6A0;
  }
  
  &:active {
    transform: scale(0.98);
  }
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

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('example@example.com');
  const [password, setPassword] = useState('example1234');
  const [showPassword, setShowPassword] = useState(false);
  const [emailCleared, setEmailCleared] = useState(false);
  const [passwordCleared, setPasswordCleared] = useState(false);

  const handleLogin = () => {
    // 로그인 로직 구현
    console.log('Login attempt:', { email, password });
  };

  const handleForgotPassword = () => {
    // 비밀번호 찾기 로직 구현
    console.log('Forgot password clicked');
  };

  const handleSignup = () => {
    // 회원가입 페이지로 이동
    navigate('/signup');
  };

  const handleEmailFocus = () => {
    if (!emailCleared) {
      setEmail('');
      setEmailCleared(true);
    }
  };

  const handlePasswordFocus = () => {
    if (!passwordCleared) {
      setPassword('');
      setPasswordCleared(true);
    }
  };

  return (
    <LoginContainer>
      <Logo />
      
      <FormContainer>
        <InputGroup>
          <InputLabel>이메일</InputLabel>
          <InputWrapper>
            <StyledInput
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={handleEmailFocus}
            />
          </InputWrapper>
        </InputGroup>

        <InputGroup>
          <InputLabel>비밀번호</InputLabel>
          <InputWrapper>
            <PasswordInput
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={handlePasswordFocus}
            />
            <EyeIcon onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? '👁️' : '👁️‍🗨️'}
            </EyeIcon>
          </InputWrapper>
        </InputGroup>

        <ForgotPassword onClick={handleForgotPassword}>
          비밀번호 잊어버렸냥?
        </ForgotPassword>

        <LoginButton onClick={handleLogin}>
          LOG IN
        </LoginButton>

        <SignupLink onClick={handleSignup}>
          회원가입 안 했냥? 회원가입
        </SignupLink>
      </FormContainer>
    </LoginContainer>
  );
};

export default LoginPage; 