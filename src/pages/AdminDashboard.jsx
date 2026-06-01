
import React from 'react'
import { useInventoryStore } from '../store/useInventoryStore'
import { Box, SimpleGrid, Heading, Text, Flex, Stat } from '@chakra-ui/react'
import { Link } from 'react-router-dom'

const AdminDashboard = () => {

    const { products, categories, clients } = useInventoryStore()
    // Mock analytical static counters for local simulation metrics logs 
    const totalSalesVolume = products.reduce((acc, p) => acc + p.rate, 0) * 4 // Simulation equation multiplier

    return (
        <>
            <Box>
                {/* Greeting Core */}
                <Box mb={6}>
                    <Heading as="h2" size="xl" color="gray.800">System Dashboard Overview</Heading>
                    <Text color="gray.500" mt={1}>Welcome to BillCraft control matrix. Real-time operation metrics mapping ledger states.</Text>
                </Box>

                {/* Matrix Data Blocks Grid Grid */}
                <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} gap={6} mb={10}>
                    <Box p={5} bg="white" borderRadius="xl" border="1px solid" borderColor="gray.100" boxShadow="sm">
                        <Text fontSize="xs" fontWeight="bold" color="purple.500" textTransform="uppercase">Total Active Catalog Items</Text>
                        <Heading size="lg" mt={2} color="gray.700">{products.length} Items</Heading>
                        <Text fontSize="xs" color="gray.400" mt={2} as={Link} to="/admin/products" style={{ color: '#4f46e5' }}>Configure list ➔</Text>
                    </Box>

                    <Box p={5} bg="white" borderRadius="xl" border="1px solid" borderColor="gray.100" boxShadow="sm">
                        <Text fontSize="xs" fontWeight="bold" color="blue.500" textTransform="uppercase">Stored Business Verticals</Text>
                        <Heading size="lg" mt={2} color="gray.700">{categories.length} Categories</Heading>
                        <Text fontSize="xs" color="gray.400" mt={2} as={Link} to="/admin/categories" style={{ color: '#4f46e5' }}>View Categories ➔</Text>
                    </Box>

                    <Box p={5} bg="white" borderRadius="xl" border="1px solid" borderColor="gray.100" boxShadow="sm">
                        <Text fontSize="xs" fontWeight="bold" color="green.500" textTransform="uppercase">Client Directories Records</Text>
                        <Heading size="lg" mt={2} color="gray.700">{clients.length} Clients</Heading>
                        <Text fontSize="xs" color="gray.400" mt={2}>Auto sync activated</Text>
                    </Box>

                    <Box p={5} bg="white" borderRadius="xl" border="1px solid" borderColor="gray.100" boxShadow="sm">
                        <Text fontSize="xs" fontWeight="bold" color="orange.500" textTransform="uppercase">Simulated Gross Transactions</Text>
                        <Heading size="lg" mt={2} color="gray.700">₹{totalSalesVolume.toFixed(2)}</Heading>
                        <Text fontSize="xs" color="green.500" mt={2} fontWeight="medium">⚡ Operational Stability Max</Text>
                    </Box>
                </SimpleGrid>

                {/* Quick Action Router Panel */}
                <Box bg="purple.600" p={6} borderRadius="xl" color="white" boxShadow="md">
                    <Heading size="md" mb={2}>Ready to balance a commercial statement ledger ledger?</Heading>
                    <Text fontSize="sm" opacity="0.9" mb={4} maxW="600px">
                        Launch the core wizard controller loop to deploy a new Indian standard automated CGST/SGST multi-line invoice sheet right now.
                    </Text>
                    <Box as={Link} to="/invoice-generator" display="inline-block" bg="white" color="purple.700" px={5} py={2} borderRadius="lg" fontWeight="bold" fontSize="sm" _hover={{ bg: 'gray.100' }}>
                        🚀 Launch Invoice Engine
                    </Box>
                </Box>
            </Box>
        </>
    )
}

export default AdminDashboard