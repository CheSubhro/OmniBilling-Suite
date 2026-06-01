
import React, { useState } from 'react'
import { useInventoryStore } from '../store/useInventoryStore'
import { 
    Box, 
    Heading, 
    Text, 
    Input, 
    Button, 
    Table, 
    Flex,
    Badge,
    HStack,
    SimpleGrid,
    VStack
} from '@chakra-ui/react'

const CategoryManagement = () => {

	const { categories, addCategory, deleteCategory, products } = useInventoryStore()
    
    // Core Registry State Hooks
    const [name, setName] = useState('')
    const [hsnCode, setHsnCode] = useState('')

    // 🔄 Inline Editing Engine States
    const [editingId, setEditingId] = useState(null)
    const [editName, setEditName] = useState('')
    const [editHsnCode, setEditHsnCode] = useState('')

    // Standard creation submission logic
    const handleSubmit = (e) => {
        e.preventDefault()
        if (!name.trim() || !hsnCode.trim()) return
        addCategory({ name, hsnCode })
        setName('')
        setHsnCode('')
    }

    // 🛠️ Trigger Edit Session Setup Mode
    const startEditing = (cat) => {
        setEditingId(cat.id)
        setEditName(cat.name)
        setEditHsnCode(cat.hsnCode)
    }

    // 💾 Save Target Update Block Matrix directly to Zustand Storage Memory
    const handleSaveEdit = (id) => {
		if (!editName.trim() || !editHsnCode.trim()) return
		
		// Store er integrated structural action matrix calling
		const updateCategory = useInventoryStore.getState().updateCategory
		if (updateCategory) {
			updateCategory(id, { name: editName, hsnCode: editHsnCode })
		} else {
			// Fallback jodi action na thake
			useInventoryStore.setState((state) => ({
				categories: state.categories.map((c) => 
					c.id === id ? { ...c, name: editName, hsnCode: editHsnCode } : c
				)
			}))
		}
	
		setEditingId(null)
	}

    const getProductCount = (catId) => {
        return products.filter(p => p.categoryId === catId).length
    }

    return (
		<>
			<Box w="100%" px={{ base: 2, md: 4 }} maxW="1600px" mx="auto">
				{/* Master Page Header Layout */}
				<Box mb={8}>
					<Heading as="h1" size="xl" fontWeight="bold" color="gray.900" tracking="-0.5px">
						Category Management Matrix
					</Heading>
					<Text color="gray.500" fontSize="sm" mt={1}>
						Register master business verticals, configure tax mappings, and control entry states.
					</Text>
				</Box>

				{/* 💳 TOP PANEL: Expanded Integrated Horizontal Row Console Box */}
				<Box 
					bg="white" 
					p={8} // Grand premium padding to feel wide and spacious
					borderRadius="2xl" 
					boxShadow="0 4px 30px rgba(0, 0, 0, 0.03)"
					border="1px solid" 
					borderColor="gray.100" 
					mb={8}
					w="100%"
				>
					<Heading size="xs" textTransform="uppercase" tracking="wider" mb={6} color="purple.600" fontWeight="extrabold">
						Add Master Vertical
					</Heading>
					
					<form onSubmit={handleSubmit}>
						{/* 🚀 FIXED: Dynamic 3-Column Mesh Row Configuration for absolute linear harmony */}
						<SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={5} alignItems="flex-end">
							
							{/* Field 1: Category Name Description */}
							<Box>
								<Text fontSize="xs" fontWeight="bold" color="gray.700" mb={2}>Category Description Name</Text>
								<Input 
									placeholder="e.g., Electronic Accessories" 
									value={name}
									onChange={(e) => setName(e.target.value)}
									size="md" bg="gray.50" border="1px solid" borderColor="gray.200" borderRadius="xl" h="45px" fontSize="13px"
									_focus={{ bg: 'white', borderColor: 'purple.500', boxShadow: '0 0 0 1px #805ad5' }} required
								/>
							</Box>

							{/* Field 2: Primary HSN Code Mapping */}
							<Box>
								<Text fontSize="xs" fontWeight="bold" color="gray.700" mb={2}>Primary HSN Mapping Code</Text>
								<Input 
									placeholder="e.g., 8471" 
									value={hsnCode}
									onChange={(e) => setHsnCode(e.target.value)}
									size="md" bg="gray.50" border="1px solid" borderColor="gray.200" borderRadius="xl" h="45px" fontSize="13px"
									_focus={{ bg: 'white', borderColor: 'purple.500', boxShadow: '0 0 0 1px #805ad5' }} required
								/>
							</Box>

							{/* Field 3: Action Submission Node perfectly matching on the exact same line baseline */}
							<Box w="100%">
								<Button 
									type="submit" bg="purple.600" color="white" size="md" fontWeight="bold" w="100%" h="45px" borderRadius="xl" fontSize="13px"
									_hover={{ bg: 'purple.700', transform: 'translateY(-1px)' }} _active={{ transform: 'translateY(0)' }} transition="all 0.2s"
								>
									➕ Register Component
								</Button>
							</Box>

						</SimpleGrid>
					</form>
				</Box>

				{/* 📊 BOTTOM PANEL: Database Table Logs Ledger View Area Layout */}
				<Box 
					bg="white" p={6} borderRadius="2xl" boxShadow="0 4px 24px rgba(0, 0, 0, 0.03)" border="1px solid" borderColor="gray.100" minH="340px" w="100%"
				>
					<Heading size="xs" textTransform="uppercase" tracking="wider" mb={6} color="gray.700" fontWeight="extrabold">
						Active Database Logs ({categories.length})
					</Heading>
					
					{categories.length === 0 ? (
						<Flex direction="column" align="center" justify="center" py={24}>
							<Text color="gray.400" fontSize="sm" fontWeight="medium">Operational records directory empty.</Text>
						</Flex>
					) : (
						<Box overflowX="auto">
							<Table.Root variant="simple" size="md" w="100%">
								<Table.Header borderBottom="2px solid" borderColor="gray.100">
									<Table.Row>
										<Table.ColumnHeader color="gray.500" fontWeight="bold" fontSize="xs" textTransform="uppercase" py={4}>Category Vertical</Table.ColumnHeader>
										<Table.ColumnHeader color="gray.500" fontWeight="bold" fontSize="xs" textTransform="uppercase" py={4} textAlign="center">HSN Struct</Table.ColumnHeader>
										<Table.ColumnHeader color="gray.500" fontWeight="bold" fontSize="xs" textTransform="uppercase" py={4} textAlign="center">Inventory Mapping</Table.ColumnHeader>
										<Table.ColumnHeader color="gray.500" fontWeight="bold" fontSize="xs" textTransform="uppercase" py={4} textAlign="right">Control</Table.ColumnHeader>
									</Table.Row>
								</Table.Header>
								<Table.Body>
									{categories.map((cat) => {
										const isEditing = editingId === cat.id
										return (
											<Table.Row key={cat.id} _hover={{ bg: 'purple.50/10' }} transition="background 0.2s">
												
												{/* Category Name Column Render */}
												<Table.Cell py={4}>
													{isEditing ? (
														<Input 
															size="sm" value={editName} onChange={(e) => setEditName(e.target.value)}
															bg="white" borderRadius="md" borderColor="purple.400"
														/>
													) : (
														<Text fontWeight="semibold" color="gray.800" fontSize="sm">{cat.name}</Text>
													)}
												</Table.Cell>
												
												{/* HSN Code Column Render */}
												<Table.Cell py={4} textAlign="center">
													{isEditing ? (
														<Input 
															size="sm" w="110px" mx="auto" value={editHsnCode} onChange={(e) => setEditHsnCode(e.target.value)}
															bg="white" borderRadius="md" borderColor="purple.400" textAlign="center"
														/>
													) : (
														<Badge colorPalette="purple" variant="subtle" px={3} py={1.5} borderRadius="lg" fontFamily="monospace" fontSize="xs" fontWeight="bold">
															{cat.hsnCode}
														</Badge>
													)}
												</Table.Cell>

												{/* SKUs Counter Indicator Mapping */}
												<Table.Cell py={4} textAlign="center">
													<Badge colorPalette="gray" variant="surface" px={3} py={1} borderRadius="full" fontSize="xs" fontWeight="medium">
														{getProductCount(cat.id)} SKUs
													</Badge>
												</Table.Cell>
												
												{/* Dynamic Action Trigger Buttons Matrix */}
												<Table.Cell py={4} textAlign="right">
													<HStack gap={2} justify="flex-end">
														{isEditing ? (
															<>
																<Button size="xs" bg="green.600" color="white" borderRadius="md" onClick={() => handleSaveEdit(cat.id)} _hover={{ bg: 'green.700' }}>Save</Button>
																<Button size="xs" variant="outline" borderRadius="md" onClick={() => setEditingId(null)}>Cancel</Button>
															</>
														) : (
															<>
																<Button size="xs" variant="ghost" colorPalette="blue" borderRadius="md" onClick={() => startEditing(cat)} _hover={{ bg: 'blue.50', color: 'blue.600' }}>Edit</Button>
																<Button size="xs" variant="ghost" colorPalette="red" borderRadius="md" fontWeight="bold" onClick={() => deleteCategory(cat.id)} _hover={{ bg: 'red.50', color: 'red.600' }}>Remove</Button>
															</>
														)}
													</HStack>
												</Table.Cell>

											</Table.Row>
										)
									})}
								</Table.Body>
							</Table.Root>
						</Box>
					)}
				</Box>
        	</Box>
		</>
    )
}

export default CategoryManagement