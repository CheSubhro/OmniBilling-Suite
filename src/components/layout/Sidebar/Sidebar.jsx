
import React from 'react'
import { VStack, Button, Text, Box } from '@chakra-ui/react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '../../../store/useAuthStore'

const Sidebar = () => {

	const navigate = useNavigate()
    const location = useLocation() 
    const logout = useAuthStore((state) => state.logout)
    
    const menuItems = [
        { name: 'Dashboard', path: '/admin' },
        { name: 'Categories', path: '/admin/categories' },
        { name: 'Products', path: '/admin/products' },
        { name: 'Invoice Builder', path: '/invoice-generator' },
    ]

    return (
      	<>
			<VStack 
                w="260px" 
                h="100vh" 
                bg="white" 
                borderRight="1px solid" 
                borderColor="gray.200"
                position="fixed" 
                left={0} 
                top={0}
                justifyContent="space-between" 
                p={4}
                display={{ base: 'none', md: 'flex' }} 
            >
                {/* 🧭 Navigation links */}
                <VStack align="stretch" w="full" spacing={2}>
                    <Box pb={4}>
                    <Text fontWeight="bold" fontSize="xl" color="teal.600">OmniBilling</Text>
                    </Box>
                    
                    {menuItems.map((item) => {
                    const isActive = location.pathname === item.path
                    return (
                        <Button
                        key={item.path}
                        variant={isActive ? 'solid' : 'ghost'}
                        colorPalette="teal" // Chakra v3 style
                        justifyContent="flex-start"
                        w="full"
                        onClick={() => navigate(item.path)}
                        >
                        {item.name}
                        </Button>
                    )
                    })}
                </VStack>

                {/* 🚪 Logout Button */}
                <Button 
                    colorPalette="red" 
                    variant="ghost" 
                    w="full" 
                    justifyContent="flex-start"
                    onClick={() => {
                    logout()
                    navigate('/login', { replace: true })
                    }}
                >
                    Logout
                </Button>
            </VStack>
		</>
    )
}

export default Sidebar