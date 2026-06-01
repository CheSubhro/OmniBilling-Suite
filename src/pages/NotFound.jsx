
import React from 'react';
import { Box, Heading, Text, Button, VStack } from '@chakra-ui/react';
import { Link } from 'react-router-dom';

const NotFound = () => {
    return (
		<>
			<Box
				textAlign="center"
				py={10}
				px={6}
				minH="100vh"
				display="flex"
				alignItems="center"
				justifyContent="center"
				bg="gray.50"
			>
				<VStack spacing={6}>
					<Heading
					display="inline-block"
					as="h1"
					size="4xl"
					bgGradient="linear(to-r, teal.400, teal.600)"
					backgroundClip="text"
					>
					404
					</Heading>
					
					<Text fontSize="24px" mt={3} mb={2} fontWeight="bold" color="gray.800">
					Page Not Found
					</Text>
					
					<Text color={'gray.500'} mb={6} maxW="md">
					Url Error
					</Text>

					<Button
					as={Link}
					to="/"
					colorScheme="teal"
					bgGradient="linear(to-r, teal.400, teal.500, teal.600)"
					color="white"
					variant="solid"
					size="lg"
					_hover={{
						bgGradient: "linear(to-r, teal.500, teal.600, teal.700)",
						boxShadow: "xl",
					}}
					>
					Go to Home
					</Button>
				</VStack>
			</Box>
		</>
    )
}

export default NotFound