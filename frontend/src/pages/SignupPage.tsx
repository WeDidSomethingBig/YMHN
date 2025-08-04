import { useState, useRef } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { theme } from '../styles/GlobalStyles';
import HeaderNavigation from '../components/Layout/HeaderNavigation';
import EyeIcon from '/Eye.svg';
import EyeOffIcon from '/Eye_off.svg';

const SignupContainer = styled.div`
  width: 100%;
  min-height: 100vh;
  background: ${theme.colors.background};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding: 15px;
  box-sizing: border-box;
  overflow-y: auto;
`;

const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  flex: 1;
  width: 100%;
  max-width: 400px;
  padding: 2rem 0;
`;



const Logo = styled.div`
  width: 140px;
  height: 210px;
  background: url('/SignupLogo.svg') no-repeat center;
  background-size: contain;
  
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
  color: #4B4B4B;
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
  const navigate = useNavigate();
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
    // 에러 초기화
    const newErrors = {
      name: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: ''
    };

    // 이름 검사
    if (!name.trim()) {
      newErrors.name = '반드시 입력해야 하는 필수 사항입니다.';
    }

    // 이메일 검사
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      newErrors.email = '반드시 입력해야 하는 필수 사항입니다.';
    } else if (!emailRegex.test(email)) {
      newErrors.email = '이메일 형식이 적합하지 않습니다.';
    } else if (emailChecked && !emailAvailable) {
      newErrors.email = '이미 존재하는 이메일입니다.';
    }

    // 휴대번호 검사
    if (!phone.trim()) {
      newErrors.phone = '반드시 입력해야 하는 필수 사항입니다.';
    }

    // 비밀번호 검사
    if (!password.trim()) {
      newErrors.password = '반드시 입력해야 하는 필수 사항입니다.';
    } else if (password.length < 4) {
      newErrors.password = '비밀번호는 최소 4자리 이상입니다.';
    }

    // 비밀번호 확인 검사
    if (!confirmPassword.trim()) {
      newErrors.confirmPassword = '반드시 입력해야 하는 필수 사항입니다.';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = '비밀번호가 일치하지 않습니다.';
    }

    // 에러가 있으면 업데이트하고 리턴
    if (Object.values(newErrors).some(error => error !== '')) {
      setErrors(newErrors);
      return;
    }

    // 모든 검사 통과 시 회원가입 로직 실행
    console.log('Signup attempt:', { name, email, phone, password, confirmPassword });
  };

  const handleEmailCheck = () => {
    // 이메일 형식 검사
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      setErrors(prev => ({ ...prev, email: '반드시 입력해야 하는 필수 사항입니다.' }));
      return;
    }
    
    if (!emailRegex.test(email)) {
      setErrors(prev => ({ ...prev, email: '이메일 형식이 적합하지 않습니다.' }));
      return;
    }

    // 이메일 중복 검사 로직 (실제로는 API 호출)
    setEmailChecked(true);
    // 임시로 사용 가능한 이메일로 설정 (실제로는 API 응답에 따라 결정)
    setEmailAvailable(true);
    setErrors(prev => ({ ...prev, email: '' }));
    console.log('Email check for:', email);
  };

  const handleNameFocus = () => {
    if (!nameCleared) {
      setName('');
      setNameCleared(true);
    }
    // 에러 초기화
    setErrors(prev => ({ ...prev, name: '' }));
  };

  const handleEmailFocus = () => {
    if (!emailCleared) {
      setEmail('');
      setEmailCleared(true);
    }
    // 에러 초기화
    setErrors(prev => ({ ...prev, email: '' }));
  };

  const handlePhoneFocus = () => {
    if (!phoneCleared) {
      setPhone('');
      setPhoneCleared(true);
    }
    // 에러 초기화
    setErrors(prev => ({ ...prev, phone: '' }));
  };

  const handlePasswordFocus = () => {
    if (!passwordCleared) {
      setPassword('');
      setPasswordCleared(true);
    }
    // 에러 초기화
    setErrors(prev => ({ ...prev, password: '' }));
  };

  const handleConfirmPasswordFocus = () => {
    if (!confirmPasswordCleared) {
      setConfirmPassword('');
      setConfirmPasswordCleared(true);
    }
    // 에러 초기화
    setErrors(prev => ({ ...prev, confirmPassword: '' }));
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

  const handleUserClick = () => {
    navigate('/profile');
  };

  return (
    <SignupContainer>
      <HeaderNavigation showBackButton={false} showUserButton={false} />
      <ContentContainer>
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
              <EyeIconButton onClick={() => setShowPassword(!showPassword)}>
                <img src={showPassword ? EyeIcon : EyeOffIcon} alt="비밀번호 표시/숨김" />
              </EyeIconButton>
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
              <EyeIconButton onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                <img src={showConfirmPassword ? EyeIcon : EyeOffIcon} alt="비밀번호 확인 표시/숨김" />
              </EyeIconButton>
            </InputWrapper>
            {errors.confirmPassword && <MessageText type="error">{errors.confirmPassword}</MessageText>}
          </InputGroup>

          <SignupButton onClick={handleSignup}>
            SIGN UP
          </SignupButton>
        </FormContainer>
      </ContentContainer>
    </SignupContainer>
  );
};

export default SignupPage; 