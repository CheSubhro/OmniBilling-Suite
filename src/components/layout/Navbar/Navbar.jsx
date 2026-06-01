
import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Box, Flex, Heading, Button, HStack, Text } from '@chakra-ui/react'

export default function Navbar() {
    const location = useLocation()

    const menuItems = [
        { name: '📊 Dashboard', path: '/admin' },
        { name: '🗂️ Categories', path: '/admin/categories' },
        { name: '📦 Products', path: '/admin/products' },
        { name: '📜 Invoice', path: '/invoice-generator' }
    ]

    return (
        <Box
            as="header"
            w="100%"
            bg="indigo.950"
            backgroundColor="#1e1b4b" // Matching Sidebar Theme
            px={4}
            py={3}
            position="sticky"
            top="0"
            zIndex="100"
            boxShadow="md"
            display={{ base: 'block', md: 'none' }} // 🚀 Desktop layouts-e completely hidden
            _print={{ display: 'none !important' }} // 🖨️ Printing layout running obosthay component pipeline hide korbe
        >
            <Flex align="center" justify="space-between">
                {/* Brand Name Logo */}
                <Box>
                    <Heading size="xs" color="purple.300" letterSpacing="wider" textTransform="uppercase">
                        🛠️ BillCraft
                    </Heading>
                    <Text fontSize="10px" color="gray.400">Mobile Hub Node</Text>
                </Box>

                {/* Horizontal Scroll Menu for Touch Screen Primitives */}
                <HStack gap={1} overflowX="auto" maxW="70%" css={{ '&::-webkit-scrollbar': { display: 'none' } }}>
                    {menuItems.map((item) => {
                        const isActive = location.pathname === item.path
                        return (
                            <Box key={item.path} as={Link} to={item.path} style={{ textDecoration: 'none' }}>
                                <Button
                                    size="xs"
                                    variant={isActive ? 'solid' : 'ghost'}
                                    backgroundColor={isActive ? 'purple.600' : 'transparent'}
                                    color={isActive ? 'white' : 'gray.300'}
                                    fontWeight={isActive ? 'bold' : 'medium'}
                                    fontSize="11px"
                                    px={2.5}
                                    py={1.5}
                                    borderRadius="md"
                                    _hover={{ bg: isActive ? 'purple.600' : 'rgba(255,255,255,0.08)' }}
                                >
                                    {item.name}
                                </Button>
                            </Box>
                        )
                    })}
                </HStack>
            </Flex>
        </Box>
    )
}