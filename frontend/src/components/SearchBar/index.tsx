import styled from 'styled-components';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchInput from './SearchInput';
import SearchIcon from './SearchIcon';

const SearchContainer = styled.div`
  width: 100%;
  padding: 1rem;
  background: #FFFFFF;
  box-sizing: border-box;
`;

const SearchInputWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 48px;
  max-width: 292px;
  margin: 0 auto;
  background: #FFFFFF;
  border: 1px solid #8B6852;
  border-radius: 5px;
  display: flex;
  align-items: center;
  padding: 0 1rem;

  @media (max-width: 360px) {
    height: 40px;
    padding: 0 0.75rem;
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
    navigate('/search', { state: { query: searchQuery } });
  };

  return (
    <SearchContainer>
      <SearchInputWrapper>
        <SearchInput
          value={searchQuery}
          placeholder={placeholder}
          onChange={setSearchQuery}
          onKeyPress={handleKeyPress}
          onClick={handleInputClick}
        />
        <SearchIcon onClick={handleSearch} />
      </SearchInputWrapper>
    </SearchContainer>
  );
};

export default SearchBar; 