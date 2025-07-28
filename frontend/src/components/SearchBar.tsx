import styled from 'styled-components';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SearchContainer = styled.div`
  width: 100%;
  padding: 1rem;
  background: #FFFFFF;
  box-sizing: border-box;
`;

const SearchInput = styled.div`
  position: relative;
  width: 100%;
  height: 3rem;
  max-width: 292px;
  margin: 0 auto;
  background: #FFFFFF;
  border: 2px solid #D2B48C;
  border-radius: 1.5rem;
  display: flex;
  align-items: center;
  padding: 0 1rem;
  transition: border-color 0.2s ease;
  
  &:focus-within {
    border-color: #FF6B9D;
  }

  @media (max-width: 360px) {
    height: 2.5rem;
    padding: 0 0.75rem;
  }
`;

const SearchField = styled.input`
  flex: 1;
  height: 100%;
  border: none;
  outline: none;
  background: transparent;
  font-size: 0.9375rem;
  color: #8B4513;
  
  &::placeholder {
    color: #D2B48C;
    font-style: italic;
  }

  @media (max-width: 360px) {
    font-size: 0.875rem;
  }
`;

const SearchIcon = styled.div`
  width: 1.5rem;
  height: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  
  &::before {
    content: '🔍';
    font-size: 1.125rem;
  }

  @media (max-width: 360px) {
    width: 1.25rem;
    height: 1.25rem;
    &::before {
      font-size: 1rem;
    }
  }
`;

interface SearchBarProps {
  onSearch?: (query: string) => void;
  placeholder?: string;
}

const SearchBar = ({ 
  onSearch, 
  placeholder = "제목으로 검색해보라냥" 
}: SearchBarProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = () => {
    onSearch?.(searchQuery);
    navigate('/search', { state: { query: searchQuery } });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleInputClick = () => {
    // 검색 페이지로 이동 (검색어 유지)
    navigate('/search', { state: { query: searchQuery } });
  };

  return (
    <SearchContainer>
      <SearchInput>
        <SearchField
          type="text"
          placeholder={placeholder}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyPress={handleKeyPress}
          onClick={handleInputClick}
        />
        <SearchIcon onClick={handleSearch} />
      </SearchInput>
    </SearchContainer>
  );
};

export default SearchBar; 