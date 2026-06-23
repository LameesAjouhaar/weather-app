import {
  Button,
  HStack,
  Input,
} from '@chakra-ui/react';

import { useState } from 'react';

interface Props {
  onSearch: (location: string) => void;
  onReset: () => void;
}

export function SearchBar({
  onSearch,
  onReset,
}: Props) {
  const [location, setLocation] =
    useState('');

  const handleSearch = () => {
    if (!location.trim()) return;

    onSearch(location);
  };

  const handleReset = () => {
    setLocation('');
    onReset();
  };

  return (
    <HStack>
      <Input
        placeholder="Search location"
        value={location}
        onChange={(e) =>
          setLocation(e.target.value)
        }
      />

      <Button
        onClick={handleSearch}
        colorScheme="blue"
      >
        Search
      </Button>

    <Button 
      onClick={handleReset} 
      colorScheme="gray" 
      variant="outline">
      Clear
    </Button>
    </HStack>
  );
}