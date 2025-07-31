import styled from 'styled-components';

const SearchField = styled.input`
  flex: 1;
  height: 100%;
  border: none;
  outline: none;
  background: transparent;
  font-size: 0.9375rem;
  color: #8B4513;
  line-height: 14px;
  
  &::placeholder {
    color: #D2B48C;
    font-style: italic;
    line-height: 14px;
  }

  @media (max-width: 360px) {
    font-size: 0.875rem;
    line-height: 14px;
  }
`;

interface SearchInputProps {
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
  onKeyPress: (e: React.KeyboardEvent) => void;
  onClick?: () => void;
}

const SearchInput = ({ 
  value, 
  placeholder = "위",
  onChange,
  onKeyPress,
  onClick
}: SearchInputProps) => {
  return (
    <SearchField
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyPress={onKeyPress}
      onClick={onClick}
    />
  );
};

export default SearchInput; 