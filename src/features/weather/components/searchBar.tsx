import {
  Button,
  HStack,
  Input,
} from '@chakra-ui/react';

import { useState } from 'react';

interface Props {
  onSearch: (location: string) => void;
}

export function SearchBar({
  onSearch,
}: Props) {
  const [location, setLocation] =
    useState('');

  const handleSearch = () => {
    if (!location.trim()) return;

    onSearch(location);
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
    </HStack>
  );
}