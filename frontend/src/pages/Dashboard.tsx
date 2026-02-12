import React from 'react';
import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  Button,
} from '@chakra-ui/react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Container maxW="container.lg" py={10}>
      <VStack spacing={6} align="stretch">
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Heading>Welcome, {user?.username}! 👋</Heading>
          <Button onClick={handleLogout} colorScheme="red" variant="outline">
            Logout
          </Button>
        </Box>
        <Text fontSize="lg">Your trips will appear here. Start by creating a new trip!</Text>
        <Button colorScheme="blue" size="lg" width="fit-content">
          + Create New Trip
        </Button>
      </VStack>
    </Container>
  );
};

export default Dashboard;