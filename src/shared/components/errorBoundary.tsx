import React, { type ReactNode } from 'react';
import {
  Box,
  Heading,
  Text,
  Button,
  VStack,
} from '@chakra-ui/react';

interface Props {
  children: ReactNode;
}

interface State {
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error) {
    console.error('Error caught by boundary:', error);
  }

  handleReset = () => {
    this.setState({ error: null });
  };

  render() {
    if (this.state.error) {
      return (
        <Box p={8} minH="100vh" bg="gray.50">
          <VStack spacing={4} align="flex-start">
            <Heading color="red.600">
              Something went wrong
            </Heading>

            <Text color="gray.700">
              {this.state.error.message ||
                'An unexpected error occurred'}
            </Text>

            <Button
              colorScheme="blue"
              onClick={this.handleReset}
            >
              Try Again
            </Button>

            <Button
              variant="outline"
              onClick={() => window.location.reload()}
            >
              Reload Application
            </Button>
          </VStack>
        </Box>
      );
    }

    return this.props.children;
  }
}