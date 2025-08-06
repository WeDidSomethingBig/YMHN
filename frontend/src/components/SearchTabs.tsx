import styled from "styled-components";


const Tabs = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 8px 0 0 0;
  padding-left: 11px;
`;



const Tab = styled.button<{ $active?: boolean }>`
  background: transparent;
  border: none;
  outline: none;
  font-family: 'Pretendard', sans-serif;
  font-size: 20px;
  font-weight: ${(props) => (props.$active ? "700" : "400")};
  color: ${(props) => (props.$active ? "#8B6B4A" : "#BCA89B")};
  padding: 0 0px 0 0px;
  cursor: pointer;
  box-shadow: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  
  &:focus {
    outline: none;
    border: none;
    box-shadow: none;
  }
  
  &:active {
    outline: none;
    border: none;
    box-shadow: none;
  }
  
  &:hover {
    outline: none;
    border: none;
    box-shadow: none;
  }
`;

interface SearchTabsProps {
  activeTab: "공연" | "공연 종료";
  onTabChange: (tab: "공연" | "공연 종료") => void;
}

const SearchTabs = ({ activeTab, onTabChange }: SearchTabsProps) => {
  return (
    <Tabs>
      <Tab $active={activeTab === "공연"} onClick={() => onTabChange("공연")}>
        공연
      </Tab>
      <span style={{ color: "#BCA89B", fontSize: "20px" }}>|</span>
      <Tab
        $active={activeTab === "공연 종료"}
        onClick={() => onTabChange("공연 종료")}
      >
        공연 종료
      </Tab>
    </Tabs>
  );
};

export default SearchTabs; 