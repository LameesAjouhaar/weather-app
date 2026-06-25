import { Box, type BoxProps } from '@chakra-ui/react';
import { motion } from 'framer-motion';

const MotionBox = motion(Box);

interface CardProps extends BoxProps {
  isSelected?: boolean;
}

export function Card({
  children,
  isSelected = false,
  ...props
}: CardProps) {
  return (
    <MotionBox
  p={3}
  w="100%"
  minH="110px"
  borderRadius="lg"
  borderWidth={isSelected ? '2px' : '1px'}
  borderColor={isSelected ? 'blue.400' : 'gray.200'}
  bg={isSelected ? 'blue.50' : 'white'}
  cursor="pointer"
  layout
  initial={{ opacity: 0, y: 6 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.25 }}
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.98 }}
  _hover={{
    boxShadow: 'sm',
  }}
  {...props}
    >
      {children}
    </MotionBox>
  );
}