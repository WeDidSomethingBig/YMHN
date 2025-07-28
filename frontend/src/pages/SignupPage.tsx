import { useState, useRef } from 'react';
import styled from 'styled-components';
import { theme } from '../styles/GlobalStyles';

const SignupContainer = styled.div`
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
  padding-top: 40px;
`;



const Logo = styled.div`
  width: 140px;
  height: 210px;
  background: url('/SignupLogo.svg') no-repeat center;
  background-size: contain;
  margin-bottom: 8px;
  
  @media (max-width: 360px) {
    width: 110px;
    height: 165px;
  }
`;

const FormContainer = styled.div`
  width: 100%;
  max-width: 400px;
  display: flex;
  flex-direction: column;
  gap: 12px;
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

const EmailCheckButton = styled.button`
  position: absolute;
  right: 0;
  top: 0;
  height: 44px;
  background: #8B6852;
  border: 1px solid #8B6852;
  border-radius: ${theme.borderRadius.md};
  color: ${theme.colors.background};
  font-family: ${theme.fonts.primary};
  font-weight: ${theme.fontWeights.semibold};
  font-size: 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 12px;
  white-space: nowrap;
  
  &:hover {
    background: #7A5A42;
  }
`;

const EmailInputWrapper = styled.div`
  position: relative;
  width: 100%;
`;

const EmailInput = styled(StyledInput)`
  padding-right: 80px;
`;

const MessageText = styled.div<{ type: 'success' | 'error' }>`
  font-family: ${theme.fonts.primary};
  font-weight: ${theme.fontWeights.semibold};
  font-size: ${theme.fontSizes.sm};
  color: ${props => props.type === 'success' ? '#0161D0' : '#DC3545'};
  margin-top: 4px;
`;

const SignupButton = styled.button`
  width: 100%;
  height: 50px;
  background: #8B6852;
  border-radius: ${theme.borderRadius.lg};
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Poppins', sans-serif;
  font-weight: ${theme.fontWeights.semibold};
  font-size: ${theme.fontSizes.lg};
  color: ${theme.colors.background};
  margin-top: 20px;
  transition: all 0.2s ease;
  
  &:hover {
    background: #7A5A42;
  }
  
  &:active {
    transform: scale(0.98);
  }
`;

const SignupPage = () => {
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const confirmPasswordRef = useRef<HTMLInputElement>(null);
  
  const [name, setName] = useState('example');
  const [email, setEmail] = useState('example@example.com');
  const [phone, setPhone] = useState('example1234');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const [nameCleared, setNameCleared] = useState(false);
  const [emailCleared, setEmailCleared] = useState(false);
  const [phoneCleared, setPhoneCleared] = useState(false);
  const [passwordCleared, setPasswordCleared] = useState(false);
  const [confirmPasswordCleared, setConfirmPasswordCleared] = useState(false);
  
  const [emailChecked, setEmailChecked] = useState(false);
  const [emailAvailable, setEmailAvailable] = useState(false);
  
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });

  const handleSignup = () => {
    // 회원가입 로직 구현
    console.log('Signup attempt:', { name, email, phone, password, confirmPassword });
  };

  const handleEmailCheck = () => {
    // 이메일 중복 검사 로직
    setEmailChecked(true);
    setEmailAvailable(true);
    console.log('Email check for:', email);
  };

  const handleNameFocus = () => {
    if (!nameCleared) {
      setName('');
      setNameCleared(true);
    }
  };

  const handleEmailFocus = () => {
    if (!emailCleared) {
      setEmail('');
      setEmailCleared(true);
    }
  };

  const handlePhoneFocus = () => {
    if (!phoneCleared) {
      setPhone('');
      setPhoneCleared(true);
    }
  };

  const handlePasswordFocus = () => {
    if (!passwordCleared) {
      setPassword('');
      setPasswordCleared(true);
    }
  };

  const handleConfirmPasswordFocus = () => {
    if (!confirmPasswordCleared) {
      setConfirmPassword('');
      setConfirmPasswordCleared(true);
    }
  };

  const scrollToInput = (ref: React.RefObject<HTMLInputElement | null>) => {
    setTimeout(() => {
      ref.current?.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'center',
        inline: 'nearest'
      });
    }, 300);
  };

  return (
    <SignupContainer>
      <Logo />
      <FormContainer>
        <InputGroup>
          <InputLabel>이름</InputLabel>
          <InputWrapper>
            <StyledInput
              ref={nameRef}
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onFocus={() => {
                handleNameFocus();
                scrollToInput(nameRef);
              }}
            />
          </InputWrapper>
          {errors.name && <MessageText type="error">{errors.name}</MessageText>}
        </InputGroup>

        <InputGroup>
          <InputLabel>이메일</InputLabel>
          <EmailInputWrapper>
            <EmailInput
              ref={emailRef}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => {
                handleEmailFocus();
                scrollToInput(emailRef);
              }}
            />
            <EmailCheckButton onClick={handleEmailCheck}>
              중복검사
            </EmailCheckButton>
          </EmailInputWrapper>
          {emailChecked && emailAvailable && (
            <MessageText type="success">사용가능한 이메일 입니다.</MessageText>
          )}
          {errors.email && <MessageText type="error">{errors.email}</MessageText>}
        </InputGroup>

        <InputGroup>
          <InputLabel>휴대번호</InputLabel>
          <InputWrapper>
            <StyledInput
              ref={phoneRef}
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              onFocus={() => {
                handlePhoneFocus();
                scrollToInput(phoneRef);
              }}
            />
          </InputWrapper>
          {errors.phone && <MessageText type="error">{errors.phone}</MessageText>}
        </InputGroup>

        <InputGroup>
          <InputLabel>비밀번호</InputLabel>
          <InputWrapper>
            <PasswordInput
              ref={passwordRef}
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => {
                handlePasswordFocus();
                scrollToInput(passwordRef);
              }}
            />
            <EyeIcon onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? '👁️' : '👁️‍🗨️'}
            </EyeIcon>
          </InputWrapper>
          {errors.password && <MessageText type="error">{errors.password}</MessageText>}
        </InputGroup>

        <InputGroup>
          <InputLabel>비밀번호 확인</InputLabel>
          <InputWrapper>
            <PasswordInput
              ref={confirmPasswordRef}
              type={showConfirmPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              onFocus={() => {
                handleConfirmPasswordFocus();
                scrollToInput(confirmPasswordRef);
              }}
            />
            <EyeIcon onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
              {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
            </EyeIcon>
          </InputWrapper>
          {errors.confirmPassword && <MessageText type="error">{errors.confirmPassword}</MessageText>}
        </InputGroup>

        <SignupButton onClick={handleSignup}>
          SIGN UP
        </SignupButton>
      </FormContainer>
    </SignupContainer>
  );
};

export default SignupPage; 