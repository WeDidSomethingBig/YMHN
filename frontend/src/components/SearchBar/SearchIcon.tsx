import styled from 'styled-components';

const SearchIconContainer = styled.div`
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  @media (max-width: 360px) {
    width: 20px;
    height: 20px;
  }
`;

interface SearchIconProps {
  onClick: () => void;
}

const SearchIcon = ({ onClick }: SearchIconProps) => {
  return (
    <SearchIconContainer onClick={onClick}>
      <img src="/searchIcon.svg" alt="검색" />
    </SearchIconContainer>
  );
};

export default SearchIcon; 