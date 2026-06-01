
import React from 'react'
import { Outlet } from 'react-router-dom'
import { Flex, Box } from '@chakra-ui/react'
import Navbar from '../Navbar/Navbar'
import Sidebar from '../Sidebar/Sidebar'


const AdminLayout = () => {
    return (
        <>
            <Flex direction="column" minH="100vh" bg="gray.50" color="gray.800">
                {/* 📱 Mobile Top Navbar */}
                <Navbar />

                {/* Core Body Container */}
                <Flex flex="1" position="relative">
                    <Sidebar />
                    
                    <Box 
                    flex="1" 
                    p={{ base: 4, md: 8 }} 
                    ml={{ base: 0, md: '260px' }} 
                    transition="margin 0.2s"
                    >
                   <Outlet />
                    </Box>
                </Flex>
            </Flex>
        </>
    )
}

export default AdminLayout