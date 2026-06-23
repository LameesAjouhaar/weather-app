import { ChakraProvider } from '@chakra-ui/react';
import type { ReactNode } from 'react';

export function ChakraUIProvider({ children }: { children: ReactNode }) {
  return <ChakraProvider>{children}</ChakraProvider>;
}
