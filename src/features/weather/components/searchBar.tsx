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
    <HStack 
      as="form" 
      onSubmit={(e) => e.preventDefault()} 
      spacing={2} 
      width="100%"
    >
      <FormControl>
        <Input
          placeholder="Search location..."
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Search location"
          size="sm"
          h="36px"
          borderRadius="md"
          bg="gray.50"
          borderWidth="1px"
          borderColor="gray.200"
          fontSize="xs"
          _placeholder={{ color: 'gray.500' }}
          _focus={{
            bg: 'white',
            borderColor: '#c084fc !important',
            boxShadow: '0 0 0 1px #c084fc !important',
          }}
          transition="all 0.15s ease-in-out"
        />
      </FormControl>

      <Button
        onClick={handleSearch}
        size="sm"
        h="36px"
        px={5}
        fontSize="xs"
        fontWeight="bold"
        borderRadius="md"
        isLoading={isLoading}
        bg="#151632"
        color="white"
        _hover={{ 
          bg: '#1b172b',
          transform: 'translateY(-1px)' 
        }}
        _active={{ 
          bg: '#0f1123',
          transform: 'translateY(0)' 
        }}
        transition="all 0.15s ease"
      >
        Search
      </Button>

      <Button
        onClick={handleReset}
        color="gray.500"
        size="sm"
        h="36px"
        px={3}
        fontSize="xs"
        fontWeight="medium"
        borderRadius="md"
        isDisabled={isLoading}
        _hover={{ bg: 'gray.100', color: 'gray.700' }}
      >
        Clear
      </Button>
    </HStack>
  );
}