import { Button, HStack, Input, FormControl } from '@chakra-ui/react';
import { useState } from 'react';

interface Props {
  onSearch: (location: string) => void;
  onReset: () => void;
  isLoading?: boolean;
}

export function SearchBar({
  onSearch,
  onReset,
  isLoading = false,
}: Props) {
  const [location, setLocation] = useState('');

  const handleSearch = () => {
    const trimmed = location.trim();
    if (!trimmed) return;

    onSearch(trimmed);
  };

  const handleReset = () => {
    setLocation('');
    onReset();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <HStack as="form" onSubmit={(e) => e.preventDefault()}>
      <FormControl>
        <Input
          placeholder="Search location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Search location"
        />
      </FormControl>

      <Button
        onClick={handleSearch}
        colorScheme="blue"
        isDisabled={isLoading}
      >
        Search
      </Button>

      <Button
        onClick={handleReset}
        colorScheme="gray"
        variant="outline"
        isDisabled={isLoading}
      >
        Clear
      </Button>
    </HStack>
  );
}