
import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '../store/useAuthStore'
import { 
    Center, 
    Heading, 
    VStack, 
    Box, 
    Input, 
    Text, 
    Button,
    Card
  } from '@chakra-ui/react'

const LoginPage = () => {

    const login = useAuthStore((state) => state.login)
    const navigate = useNavigate()
    const location = useLocation()
    
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')

    const from = location.state?.from?.pathname || "/admin"

    const handleSubmit = (e) => {
        e.preventDefault()
        setError('')
        setIsLoading(true)
    
        // Dummy Authentication Validation
        setTimeout(() => {
          if (email === 'admin@omnibilling.com' && password === 'admin123') {
            login({ email, name: 'OmniAdmin' })
            setIsLoading(false)
            navigate(from, { replace: true })
          } else {
            setError('Invalid credentials! Use: admin@omnibilling.com / admin123')
            setIsLoading(false)
          }
        }, 1000)
    }
    return (
        <>
            <Center minH="100vh" bg="gray.100" p={4}>
                <Card.Root maxW="md" w="full" p={8} boxShadow="xl" borderRadius="lg" bg="white">
                    <VStack spacing={6} align="stretch">
                    <Box textAlign="center" mb={2}>
                        <Heading size="2xl" fontWeight="bold" color="teal.600">
                        OmniBilling Suite
                        </Heading>
                        <Text color="gray.500" mt={1}>
                        Sign in to manage your dashboard
                        </Text>
                    </Box>

                    {error && (
                        <Box bg="red.50" p={3} borderRadius="md" borderLeft="4px solid" borderColor="red.500">
                        <Text color="red.700" fontSize="sm">{error}</Text>
                        </Box>
                    )}

                    <form onSubmit={handleSubmit}>
                        <VStack spacing={4} align="stretch">
                        <Box mb={4}>
                            <Text fontWeight="medium" mb={1} fontSize="sm" color="gray.700">Email Address</Text>
                            <Input 
                            type="email" 
                            placeholder="admin@omnibilling.com" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            />
                        </Box>

                        <Box mb={6}>
                            <Text fontWeight="medium" mb={1} fontSize="sm" color="gray.700">Password</Text>
                            <Input 
                            type="password" 
                            placeholder="••••••••" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            />
                        </Box>

                        <Button 
                            type="submit" 
                            colorScheme="teal" 
                            loading={isLoading}
                            bg="teal.600" 
                            _hover={{ bg: 'teal.700' }}
                            color="white" 
                            w="full"
                            size="lg"
                        >
                            Sign In
                        </Button>
                        </VStack>
                    </form>
                    </VStack>
                </Card.Root>
            </Center>
        </>
    )
}

export default LoginPage