import { Box, type BoxProps } from '@chakra-ui/react';
import { motion } from 'framer-motion';

const MotionBox = motion(Box);

interface CardProps extends BoxProps {
  children: React.ReactNode;
  isSelected?: boolean;
}

export function Card({ children, isSelected = false, ...props }: CardProps) {
  return (
    <MotionBox
      p={4}
      borderRadius="lg"
      borderWidth={isSelected ? "2px" : "1px"}
      borderColor={isSelected ? "blue.400" : "gray.200"}
      bg={isSelected ? "blue.50" : "white"}
      whileHover={{ scale: 1.02, boxShadow: "md" }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
      {...props}
    >
      {children}
    </MotionBox>
  );
}