import { useState } from "react";
import { Search } from "lucide-react";
import styled from "styled-components";

const SearchContainer = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
  max-width: 400px;
  border: 1px solid #40A750;
  border-radius: 8px;
  overflow: hidden;
`;

const SearchInput = styled.input`
  flex: 1;
  padding: 10px;
  border: none;
  outline: none;
`;

const SearchButton = styled.button`
  display: flex;
  align-items: center;
  gap: 5px;
  background-color: #40A750;
  color: white;
  border: none;
  padding: 10px;
  cursor: pointer;
  font-size: 14px;

  &:hover {
    background-color: #368a40;
  }
`;

interface FiltroNoticiasProps {
  onFilter: (searchTerm: string) => void;
}

const FiltroNoticias: React.FC<FiltroNoticiasProps> = ({ onFilter }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const handleFilterClick = () => {
    onFilter(searchTerm);
  };

  return (
    <SearchContainer>
      <SearchInput
        type="text"
        placeholder="Filtrar por categoria..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <SearchButton onClick={handleFilterClick}>
        <Search size={18} /> Filtrar
      </SearchButton>
    </SearchContainer>
  );
};

export default FiltroNoticias;
