import { useState, useRef } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { theme } from "../styles/GlobalStyles";
import HeaderNavigation from "../components/Layout/HeaderNavigation";
import EyeIcon from "/Eye.svg";
import EyeOffIcon from "/Eye_off.svg";
import { signupApi, checkEmailDuplication } from "../services/signupApi";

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
  background: url("/SignupLogo.svg") no-repeat center;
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

const EmailCheckButton = styled.button`
  position: absolute;
  right: 0;
  top: 0;
  height: 44px;
  background: #8b6852;
  border: 1px solid #8b6852;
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
    background: #7a5a42;
  }
`;

const EmailInputWrapper = styled.div`
  position: relative;
  width: 100%;
`;

const EmailInput = styled(StyledInput)`
  padding-right: 80px;
`;

const MessageText = styled.div<{ type: "success" | "error" }>`
  font-family: ${theme.fonts.primary};
  font-weight: ${theme.fontWeights.semibold};
  font-size: ${theme.fontSizes.sm};
  color: ${(props) => (props.type === "success" ? "#0161D0" : "#DC3545")};
  margin-top: 4px;
`;

const SignupButton = styled.button`
  width: 100%;
  height: 50px;
  background: #8b6852;
  border-radius: ${theme.borderRadius.lg};
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: "Poppins", sans-serif;
  font-weight: ${theme.fontWeights.semibold};
  font-size: ${theme.fontSizes.lg};
  color: ${theme.colors.background};
  margin-top: 20px;
  transition: all 0.2s ease;

  &:hover {
    background: #7a5a42;
  }

  &:active {
    transform: scale(0.98);
  }
`;

// 성공 모달 스타일
const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: ${theme.colors.background};
  border-radius: ${theme.borderRadius.lg};
  padding: 2rem;
  max-width: 400px;
  width: 90%;
  text-align: center;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
`;

const ModalTitle = styled.h2`
  font-family: ${theme.fonts.primary};
  font-weight: ${theme.fontWeights.bold};
  font-size: ${theme.fontSizes.xl};
  color: #8b6852;
  margin-bottom: 1rem;
`;

const ModalMessage = styled.p`
  font-family: ${theme.fonts.primary};
  font-weight: ${theme.fontWeights.medium};
  font-size: ${theme.fontSizes.base};
  color: ${theme.colors.text.primary};
  margin-bottom: 2rem;
  line-height: 1.5;
`;

const ModalButton = styled.button`
  background: #8b6852;
  color: ${theme.colors.background};
  border: none;
  border-radius: ${theme.borderRadius.md};
  padding: 12px 24px;
  font-family: ${theme.fonts.primary};
  font-weight: ${theme.fontWeights.semibold};
  font-size: ${theme.fontSizes.base};
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #7a5a42;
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

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [nameCleared, setNameCleared] = useState(false);
  const [emailCleared, setEmailCleared] = useState(false);
  const [phoneCleared, setPhoneCleared] = useState(false);
  const [passwordCleared, setPasswordCleared] = useState(false);
  const [confirmPasswordCleared, setConfirmPasswordCleared] = useState(false);

  const [emailChecked, setEmailChecked] = useState(false);
  const [emailAvailable, setEmailAvailable] = useState(false);
  const [emailCheckMessage, setEmailCheckMessage] = useState("");

  // 성공 모달 상태 추가
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleSignup = async () => {
    // 에러 초기화
    const newErrors = {
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    };

    // 이름 검사
    if (!name.trim()) {
      newErrors.name = "반드시 입력해야 하는 필수 사항입니다.";
    }

    // 이메일 검사
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      newErrors.email = "반드시 입력해야 하는 필수 사항입니다.";
    } else if (!emailRegex.test(email)) {
      newErrors.email = "이메일 형식이 적합하지 않습니다.";
    } else if (emailChecked && !emailAvailable) {
      newErrors.email = "이미 존재하는 이메일입니다.";
    }

    // 휴대번호 검사
    if (!phone.trim()) {
      newErrors.phone = "반드시 입력해야 하는 필수 사항입니다.";
    } else {
      const phoneRegex = /^010-\d{4}-\d{4}$/;
      if (!phoneRegex.test(phone)) {
        newErrors.phone = "휴대번호 형식이 올바르지 않습니다. (010-xxxx-xxxx)";
      }
    }

    // 비밀번호 검사
    if (!password.trim()) {
      newErrors.password = "반드시 입력해야 하는 필수 사항입니다.";
    } else if (password.length < 8) {
      newErrors.password = "비밀번호는 최소 8자리 이상입니다.";
    }

    // 비밀번호 확인 검사
    if (!confirmPassword.trim()) {
      newErrors.confirmPassword = "반드시 입력해야 하는 필수 사항입니다.";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "비밀번호가 일치하지 않습니다.";
    }

    // 에러가 있으면 업데이트하고 리턴
    if (Object.values(newErrors).some((error) => error !== "")) {
      setErrors(newErrors);
      return;
    }

    // 모든 검사 통과 시 회원가입 API 호출
    try {
      const signupData = {
        email: email,
        password: password,
        name: name,
        number: phone, // phone을 number로 매핑
      };

      console.log("🚀 회원가입 시도:", signupData);
      const response = await signupApi(signupData);
      console.log("📡 회원가입 응답:", response);

      // 응답 구조 확인 및 성공 판단
      if (response.status === "SUCCESS" && response.result === "CREATED") {
        console.log("✅ 회원가입 성공! 모달 표시");
        // 회원가입 성공 시 성공 모달 표시
        setShowSuccessModal(true);
      } else {
        console.error("⚠️ 회원가입 실패:", response);
        setErrors((prev) => ({ ...prev, email: "회원가입에 실패했습니다." }));
      }
    } catch (error: any) {
      console.error("💥 회원가입 중 에러 발생:", error);

      // 서버에서 받은 에러 메시지 처리
      if (error.status === 409 && error.data) {
        // 이메일 중복 에러인 경우
        setEmailChecked(true);
        setEmailAvailable(false);
        setEmailCheckMessage(error.data.message);
        setErrors((prev) => ({ ...prev, email: error.data.message }));
      } else {
        // 기타 에러
        setErrors((prev) => ({ ...prev, email: "회원가입 중 오류가 발생했습니다." }));
      }
    }
  };

  // 성공 모달에서 로그인 페이지로 이동하는 함수
  const handleSuccessModalConfirm = () => {
    setShowSuccessModal(false);
    navigate("/login");
  };

  const handleEmailCheck = async () => {
    // 이메일 형식 검사
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      setErrors((prev) => ({
        ...prev,
        email: "반드시 입력해야 하는 필수 사항입니다.",
      }));
      return;
    }

    if (!emailRegex.test(email)) {
      setErrors((prev) => ({
        ...prev,
        email: "이메일 형식이 적합하지 않습니다.",
      }));
      return;
    }

    // 이메일 중복 검사 API 호출
    try {
      const response = await checkEmailDuplication(email.trim());

      setEmailChecked(true);

      if (response.status === "200 OK") {
        // 사용 가능한 이메일
        setEmailAvailable(true);
        setEmailCheckMessage(response.message);
        setErrors((prev) => ({ ...prev, email: "" }));
      } else if (response.status === "409 CONFLICT") {
        // 이미 존재하는 이메일
        setEmailAvailable(false);
        setEmailCheckMessage(response.message);
        setErrors((prev) => ({ ...prev, email: response.message }));
      } else {
        // 기타 에러
        setEmailAvailable(false);
        setEmailCheckMessage("이메일 중복 검사 중 오류가 발생했습니다.");
        setErrors((prev) => ({
          ...prev,
          email: "이메일 중복 검사 중 오류가 발생했습니다.",
        }));
      }
    } catch (error) {
      console.error("이메일 중복 검사 에러:", error);
      setEmailChecked(true);
      setEmailAvailable(false);
      setEmailCheckMessage("이메일 중복 검사 중 오류가 발생했습니다.");
      setErrors((prev) => ({
        ...prev,
        email: "이메일 중복 검사 중 오류가 발생했습니다.",
      }));
    }
  };

  const handleNameFocus = () => {
    if (!nameCleared) {
      setName("");
      setNameCleared(true);
    }
    // 에러 초기화
    setErrors((prev) => ({ ...prev, name: "" }));
  };

  const handleEmailFocus = () => {
    if (!emailCleared) {
      setEmail("");
      setEmailCleared(true);
    }
    // 에러 초기화
    setErrors((prev) => ({ ...prev, email: "" }));
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    // 이메일이 변경되면 중복 검사 상태 초기화
    if (emailChecked) {
      setEmailChecked(false);
      setEmailAvailable(false);
      setEmailCheckMessage("");
    }
  };

  const formatPhoneNumber = (value: string) => {
    // 숫자만 추출
    const numbers = value.replace(/[^0-9]/g, "");

    // 길이에 따라 포맷팅
    if (numbers.length <= 3) {
      return numbers;
    } else if (numbers.length <= 7) {
      return `${numbers.slice(0, 3)}-${numbers.slice(3)}`;
    } else {
      return `${numbers.slice(0, 3)}-${numbers.slice(3, 7)}-${numbers.slice(
        7,
        11
      )}`;
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;

    // 숫자와 하이픈만 허용하는 정규식
    const numericValue = inputValue.replace(/[^0-9-]/g, "");

    // 원본 값과 정제된 값이 다르면 (숫자가 아닌 문자가 포함된 경우)
    if (inputValue !== numericValue) {
      // alert 대신 에러 메시지 표시
      setErrors((prev) => ({ ...prev, phone: "숫자만 입력 가능합니다." }));
      return;
    }

    // 에러 메시지 초기화
    setErrors((prev) => ({ ...prev, phone: "" }));

    const formattedValue = formatPhoneNumber(inputValue);
    setPhone(formattedValue);
  };

  const handlePhoneFocus = () => {
    if (!phoneCleared) {
      setPhone("");
      setPhoneCleared(true);
    }
    // 에러 초기화
    setErrors((prev) => ({ ...prev, phone: "" }));
  };

  const handlePasswordFocus = () => {
    if (!passwordCleared) {
      setPassword("");
      setPasswordCleared(true);
    }
    // 에러 초기화
    setErrors((prev) => ({ ...prev, password: "" }));
  };

  const handleConfirmPasswordFocus = () => {
    if (!confirmPasswordCleared) {
      setConfirmPassword("");
      setConfirmPasswordCleared(true);
    }
    // 에러 초기화
    setErrors((prev) => ({ ...prev, confirmPassword: "" }));
  };

  const scrollToInput = (ref: React.RefObject<HTMLInputElement | null>) => {
    setTimeout(() => {
      ref.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
        inline: "nearest",
      });
    }, 300);
  };

  const handleUserClick = () => {
    navigate("/profile");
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
                placeholder="이름을 입력하라냥"
                onChange={(e) => setName(e.target.value)}
                onFocus={() => {
                  handleNameFocus();
                  scrollToInput(nameRef);
                }}
              />
            </InputWrapper>
            {errors.name && (
              <MessageText type="error">{errors.name}</MessageText>
            )}
          </InputGroup>

          <InputGroup>
            <InputLabel>이메일</InputLabel>
            <EmailInputWrapper>
              <EmailInput
                ref={emailRef}
                type="email"
                value={email}
                placeholder="이메일을 입력하라냥"
                onChange={handleEmailChange}
                onFocus={() => {
                  handleEmailFocus();
                  scrollToInput(emailRef);
                }}
              />
              <EmailCheckButton onClick={handleEmailCheck}>
                중복검사
              </EmailCheckButton>
            </EmailInputWrapper>
            {emailChecked && emailCheckMessage && (
              <MessageText type={emailAvailable ? "success" : "error"}>
                {emailCheckMessage}
              </MessageText>
            )}
            {!emailChecked && errors.email && (
              <MessageText type="error">{errors.email}</MessageText>
            )}
          </InputGroup>

          <InputGroup>
            <InputLabel>휴대번호</InputLabel>
            <InputWrapper>
              <StyledInput
                ref={phoneRef}
                type="tel"
                value={phone}
                placeholder="휴대번호를 입력하라냥"
                onChange={handlePhoneChange}
                onFocus={() => {
                  handlePhoneFocus();
                  scrollToInput(phoneRef);
                }}
              />
            </InputWrapper>
            {errors.phone && (
              <MessageText type="error">{errors.phone}</MessageText>
            )}
          </InputGroup>

          <InputGroup>
            <InputLabel>비밀번호</InputLabel>
            <InputWrapper>
              <PasswordInput
                ref={passwordRef}
                type={showPassword ? "text" : "password"}
                value={password}
                placeholder="비밀번호를 입력하라냥 (8자리 이상)"
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => {
                  handlePasswordFocus();
                  scrollToInput(passwordRef);
                }}
              />
              <EyeIconButton onClick={() => setShowPassword(!showPassword)}>
                <img
                  src={showPassword ? EyeIcon : EyeOffIcon}
                  alt="비밀번호 표시/숨김"
                />
              </EyeIconButton>
            </InputWrapper>
            {errors.password && (
              <MessageText type="error">{errors.password}</MessageText>
            )}
          </InputGroup>

          <InputGroup>
            <InputLabel>비밀번호 확인</InputLabel>
            <InputWrapper>
              <PasswordInput
                ref={confirmPasswordRef}
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                placeholder="비밀번호를 다시 입력하라냥"
                onChange={(e) => setConfirmPassword(e.target.value)}
                onFocus={() => {
                  handleConfirmPasswordFocus();
                  scrollToInput(confirmPasswordRef);
                }}
              />
              <EyeIconButton
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                <img
                  src={showConfirmPassword ? EyeIcon : EyeOffIcon}
                  alt="비밀번호 확인 표시/숨김"
                />
              </EyeIconButton>
            </InputWrapper>
            {errors.confirmPassword && (
              <MessageText type="error">{errors.confirmPassword}</MessageText>
            )}
          </InputGroup>

          <SignupButton onClick={handleSignup}>SIGN UP</SignupButton>
        </FormContainer>
      </ContentContainer>

      {/* 성공 모달 */}
      {showSuccessModal && (
        <ModalOverlay>
          <ModalContent>
            <ModalTitle>🎉 회원가입 완료!</ModalTitle>
            <ModalMessage>
              환영합니다! 회원가입이 성공적으로 완료되었습니다.<br />
              이제 로그인하여 서비스를 이용해보세요.
            </ModalMessage>
            <ModalButton onClick={handleSuccessModalConfirm}>
              로그인하기
            </ModalButton>
          </ModalContent>
        </ModalOverlay>
      )}
    </SignupContainer>
  );
};

export default SignupPage;
