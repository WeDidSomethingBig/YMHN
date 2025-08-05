import styled from 'styled-components';

const ButtonContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  margin-bottom: 40px;
`;

const Button = styled.button`
  width: 125px;
  height: 39px;
  background: #FDFDFD;
  border: 1px solid #8B6852;
  border-radius: 10px;
  font-family: 'Pretendard', sans-serif;
  font-weight: 700;
  font-size: 16px;
  color: #8B6852;
  text-align: center;
  cursor: pointer;
  transition: background 0.2s;
  margin-bottom: 20px;
  &:hover {
    background: #FFF3CD;
  }
`;

interface MoreButtonProps {
  onClick?: () => void;
}

const MoreButton = ({ onClick }: MoreButtonProps) => {
  return (
    <ButtonContainer>
      <Button onClick={onClick}>더보기</Button>
    </ButtonContainer>
  );
};

export default MoreButton; 