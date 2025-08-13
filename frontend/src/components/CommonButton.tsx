import styled from "styled-components";
import ticketButtonYellow from "/ticket_button_yellow.svg";
import ticketButtonGray from "/ticket_button_gray.svg";
import ticketButton from "/ticket_button.svg";

interface CommonButtonProps {
  variant?: "primary" | "secondary" | "delete" | "modify" | "save";
  size?: "small" | "medium" | "large";
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}

const StyledButton = styled.button<{
  variant: "primary" | "secondary" | "delete" | "modify" | "save";
  size: "small" | "medium" | "large";
}>`
  background: ${({ variant }) => {
    switch (variant) {
      case "primary":
      case "modify":
      case "save":
        return `url(${ticketButtonYellow}) no-repeat center/contain`;
      case "secondary":
        return `url(${ticketButton}) no-repeat center/contain`;
      case "delete":
        return `url(${ticketButtonGray}) no-repeat center/contain`;
      default:
        return `url(${ticketButtonYellow}) no-repeat center/contain`;
    }
  }};

  width: ${({ size }) => {
    switch (size) {
      case "small":
        return "100px";
      case "medium":
        return "128px";
      case "large":
        return "222px";
      default:
        return "128px";
    }
  }};

  height: ${({ size }) => {
    switch (size) {
      case "small":
        return "40px";
      case "medium":
        return "52px";
      case "large":
        return "66px";
      default:
        return "52px";
    }
  }};

  border: none;
  cursor: pointer;
  font-family: "Pretendard";
  font-style: normal;
  font-weight: 700;
  font-size: ${({ size }) => {
    switch (size) {
      case "small":
        return "14px";
      case "medium":
        return "20px";
      case "large":
        return "20px";
      default:
        return "20px";
    }
  }};
  line-height: 100%;
  color: #8b6852;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: ${({ size }) => {
    switch (size) {
      case "small":
        return "8px";
      case "medium":
        return "12px";
      case "large":
        return "20px";
      default:
        return "20px";
    }
  }};
  transition: transform 0.2s ease;
  margin: ${({ size }) => (size === "large" ? "2rem auto 1rem auto" : "0")};

  &:hover {
    transform: scale(1.02);
  }

  &:active {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }

  @media (max-width: 360px) {
    width: ${({ size }) => {
      switch (size) {
        case "small":
          return "80px";
        case "medium":
          return "100px";
        case "large":
          return "180px";
        default:
          return "100px";
      }
    }};

    height: ${({ size }) => {
      switch (size) {
        case "small":
          return "32px";
        case "medium":
          return "44px";
        case "large":
          return "54px";
        default:
          return "44px";
      }
    }};

    font-size: ${({ size }) => {
      switch (size) {
        case "small":
          return "12px";
        case "medium":
          return "18px";
        case "large":
          return "18px";
        default:
          return "18px";
      }
    }};

    padding-top: ${({ size }) => {
      switch (size) {
        case "small":
          return "8px";
        case "medium":
          return "12px";
        case "large":
          return "16px";
        default:
          return "16px";
      }
    }};
  }
`;

const CommonButton: React.FC<CommonButtonProps> = ({
  variant = "primary",
  size = "medium",
  children,
  onClick,
  disabled = false,
  ...props
}) => {
  return (
    <StyledButton
      variant={variant}
      size={size}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </StyledButton>
  );
};

export default CommonButton;
