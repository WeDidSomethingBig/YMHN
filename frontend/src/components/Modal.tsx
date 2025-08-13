import styled from 'styled-components';
import { useEffect } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
  type?: 'success' | 'error' | 'warning';
  showConfirm?: boolean;
  onConfirm?: () => void;
  confirmText?: string;
  cancelText?: string;
}

const Overlay = styled.div<{ isOpen: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: ${props => props.isOpen ? 'flex' : 'none'};
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 20px;
`;

const ModalContainer = styled.div`
  background: white;
  border-radius: 16px;
  padding: 24px;
  max-width: 320px;
  width: 100%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  animation: slideIn 0.3s ease-out;
  
  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateY(-20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const Icon = styled.div<{ type: string }>`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
  font-size: 24px;
  background: ${props => {
    switch (props.type) {
      case 'success':
        return '#4CAF50';
      case 'error':
        return '#F44336';
      case 'warning':
        return '#FF9800';
      default:
        return '#8B6852';
    }
  }};
  color: white;
`;

const Title = styled.h3`
  font-size: 18px;
  font-weight: 700;
  color: #3F3F3F;
  text-align: center;
  margin: 0 0 8px 0;
`;

const Message = styled.p`
  font-size: 14px;
  color: #666;
  text-align: center;
  line-height: 1.5;
  margin: 0 0 24px 0;
`;

const Button = styled.button`
  width: 100%;
  padding: 12px 24px;
  background: #8B6852;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
  
  &:hover {
    background: #7A5A47;
  }
  
  &:active {
    transform: scale(0.98);
  }
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
`;

const CancelButton = styled.button`
  padding: 12px 24px;
  background: #BCA89B;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
  
  &:hover {
    background: #A89A8F;
  }
  
  &:active {
    transform: scale(0.98);
  }
`;

const ConfirmButton = styled.button`
  padding: 12px 24px;
  background: #FF6B6B;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
  
  &:hover {
    background: #FF5252;
  }
  
  &:active {
    transform: scale(0.98);
  }
`;

const Modal: React.FC<ModalProps> = ({ 
  isOpen, 
  onClose, 
  title, 
  message, 
  type = 'success',
  showConfirm = false,
  onConfirm,
  confirmText = '확인',
  cancelText = '취소'
}) => {
  useEffect(() => {
    if (isOpen) {
      // 모달이 열렸을 때 body 스크롤 방지
      document.body.style.overflow = 'hidden';
    } else {
      // 모달이 닫혔을 때 body 스크롤 복원
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const getIcon = () => {
    switch (type) {
      case 'success':
        return '✓';
      case 'error':
        return '✕';
      case 'warning':
        return '⚠';
      default:
        return 'ℹ';
    }
  };

  if (!isOpen) return null;

  return (
    <Overlay isOpen={isOpen} onClick={onClose}>
      <ModalContainer onClick={(e) => e.stopPropagation()}>
        <Icon type={type}>{getIcon()}</Icon>
        <Title>{title}</Title>
        <Message>{message}</Message>
        {showConfirm ? (
          <ButtonContainer>
            <CancelButton onClick={onClose}>
              {cancelText}
            </CancelButton>
            <ConfirmButton onClick={onConfirm}>
              {confirmText}
            </ConfirmButton>
          </ButtonContainer>
        ) : (
          <Button onClick={onClose}>
            확인
          </Button>
        )}
      </ModalContainer>
    </Overlay>
  );
};

export default Modal; 