import styled from 'styled-components';
import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import SearchInput from './SearchInput';
import SearchIcon from './SearchIcon';

const SearchContainer = styled.div`
  width: 100%;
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
  source?: "ticketing" | "performance";
}

const SearchBar = ({ 
  onSearch, 
  placeholder = "제목으로 검색해보라냥",
  source
}: SearchBarProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const inputRef = useRef<HTMLInputElement>(null);

  // URL state에서 검색어 가져오기
  useEffect(() => {
    const state = location.state as { query?: string };
    if (state?.query) {
      setSearchQuery(state.query);
    }
  }, [location.state]);

  // SearchPage에 도착했을 때 자동으로 input에 포커스
  useEffect(() => {
    if (location.pathname === '/search' && inputRef.current) {
      // 약간의 지연을 두어 페이지 렌더링 완료 후 포커스
      const timer = setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus();
        }
      }, 100);
      
      return () => clearTimeout(timer);
    }
  }, [location.pathname]);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      onSearch?.(searchQuery);
      // source 정보를 포함하여 검색 페이지로 이동
      navigate('/search', { 
        state: { 
          query: searchQuery,
          source: source 
        } 
      });
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleInputClick = () => {
    // 검색 결과 페이지에서는 클릭 시 아무것도 하지 않음
    if (location.pathname !== '/search') {
      navigate('/search', { 
        state: { 
          query: searchQuery,
          source: source 
        } 
      });
    }
  };

  const handleSearchIconClick = () => {
    // 검색 아이콘 클릭 시 input에 포커스
    if (inputRef.current) {
      inputRef.current.focus();
    }
    // 검색어가 있으면 검색 실행
    if (searchQuery.trim()) {
      handleSearch();
    }
  };

  return (
    <SearchContainer>
      <SearchInputWrapper>
        <SearchInput
          ref={inputRef}
          value={searchQuery}
          placeholder={placeholder}
          onChange={setSearchQuery}
          onKeyPress={handleKeyPress}
          onClick={handleInputClick}
        />
        <SearchIcon onClick={handleSearchIconClick} />
      </SearchInputWrapper>
    </SearchContainer>
  );
};

export default SearchBar; 