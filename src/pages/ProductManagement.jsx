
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

const ProductManagement = () => {

	const { products, categories, addProduct, deleteProduct } = useInventoryStore()

    // Form Management Local States
    const [name, setName] = useState('')
    const [categoryId, setCategoryId] = useState('')
    const [rate, setRate] = useState('')
    const [sku, setSku] = useState('')
    const [hsnCode, setHsnCode] = useState('')

    // Inline Editing Engine States
    const [editingId, setEditingId] = useState(null)
    const [editName, setEditName] = useState('')
    const [editRate, setEditRate] = useState('')
    const [editSku, setEditSku] = useState('')

    const handleCategoryChange = (catId) => {
        setCategoryId(catId)
        const selectedCategory = categories.find(c => c.id === catId)
        if (selectedCategory) {
            setHsnCode(selectedCategory.hsnCode)
            if (!sku) {
                const randomPrefix = selectedCategory.name.substring(0, 3).toUpperCase()
                setSku(`${randomPrefix}-${Math.floor(100 + Math.random() * 900)}`)
            }
        } else {
            setHsnCode('')
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!name.trim() || !categoryId || !rate || !sku.trim()) return

        addProduct({
            name,
            categoryId,
            rate: parseFloat(rate),
            hsnCode,
            sku: sku.toUpperCase()
        })

        setName('')
        setCategoryId('')
        setRate('')
        setSku('')
        setHsnCode('')
    }

    const startEditing = (prod) => {
        setEditingId(prod.id)
        setEditName(prod.name)
        setEditRate(prod.rate)
        setEditSku(prod.sku)
    }

    const handleSaveEdit = (id) => {
        if (!editName.trim() || !editRate || !editSku.trim()) return

        useInventoryStore.setState((state) => ({
            products: state.products.map((p) => 
                p.id === id ? { ...p, name: editName, rate: parseFloat(editRate), sku: editSku.toUpperCase() } : p
            )
        }))
        setEditingId(null)
    }

    const getCategoryName = (catId) => {
        const cat = categories.find(c => c.id === catId)
        return cat ? cat.name : 'Unassigned Category'
    }

	return (
		<>
			<Box w="100%" px={{ base: 2, md: 4 }} maxW="1600px" mx="auto">
            {/* Master Page Header Layout */}
            <Box mb={8}>
                <Heading as="h1" size="xl" fontWeight="bold" color="gray.900" tracking="-0.5px">
                    Product Inventory Hub
                </Heading>
                <Text color="gray.500" fontSize="sm" mt={1}>
                    Configure warehouse stock profiles, mapping target values to active commercial category streams.
                </Text>
            </Box>

            {/* 💳 TOP PANEL: Expanded 2-Row Grid Console Container Box */}
            <Box 
                bg="white" 
                p={8}  // Increased padding to make the container feel grand and spacious
                borderRadius="2xl" 
                boxShadow="0 4px 30px rgba(0, 0, 0, 0.03)"
                border="1px solid" 
                borderColor="gray.100" 
                mb={8}
                w="100%"
            >
                <Heading size="xs" textTransform="uppercase" tracking="wider" mb={6} color="purple.600" fontWeight="extrabold">
                    Register Stock SKU
                </Heading>
                
                <form onSubmit={handleSubmit}>
                    <VStack gap={6} align="stretch">
                        
                        {/* 📈 ROW 1: 3-Columns Layout Framework */}
                        <SimpleGrid columns={{ base: 1, lg: 3 }} gap={5} alignItems="flex-end">
                            {/* Product Item Name Input */}
                            <Box>
                                <Text fontSize="xs" fontWeight="bold" color="gray.700" mb={2}>Product Item Name</Text>
                                <Input 
                                    placeholder="e.g., Logitech MX Master" 
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    size="md" bg="gray.50" border="1px solid" borderColor="gray.200" borderRadius="xl" h="45px" fontSize="13px"
                                    _focus={{ bg: 'white', borderColor: 'purple.500', boxShadow: '0 0 0 1px #805ad5' }} required
                                />
                            </Box>

                            {/* Beautiful Modern Mapped Category Select Dropdown */}
                            <Box>
                                <Text fontSize="xs" fontWeight="bold" color="gray.700" mb={2}>Link Business Category</Text>
                                <select 
                                    value={categoryId} 
                                    onChange={(e) => handleCategoryChange(e.target.value)}
                                    style={{ 
                                        width: '100%', 
                                        height: '45px', 
                                        background: '#f7fafc', 
                                        border: '1px solid #e2e8f0', 
                                        borderRadius: '12px', 
                                        padding: '0 12px', 
                                        fontSize: '13px', 
                                        fontWeight: '500',
                                        color: '#4a5568',
                                        outline: 'none',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s'
                                    }}
                                    required
                                >
                                    <option value="">-- Select Category --</option>
                                    {categories.map(c => (
                                        <option key={c.id} value={c.id}>{c.name}</option>
                                    ))}
                                </select>
                            </Box>

                            {/* Auto-Fetched HSN display box */}
                            <Box>
                                <Text fontSize="xs" fontWeight="bold" color="gray.700" mb={2}>Auto-Fetched HSN</Text>
                                <Input 
                                    value={hsnCode}
                                    placeholder="Auto fill value"
                                    size="md" bg="gray.100" border="1px solid" borderColor="gray.200" borderRadius="xl" h="45px" fontSize="13px" isReadOnly color="purple.700" fontWeight="extrabold" textAlign="center"
                                />
                            </Box>
                        </SimpleGrid>

                        {/* 📉 ROW 2: Remaining Fields Matrix 3-Columns Layout Framework */}
                        <SimpleGrid columns={{ base: 1, lg: 3 }} gap={5} alignItems="flex-end">
                            {/* Base Pricing Unit Cost Rate */}
                            <Box>
                                <Text fontSize="xs" fontWeight="bold" color="gray.700" mb={2}>Base Rate Cost (₹ Price)</Text>
                                <Input 
                                    type="number" placeholder="e.g., 850" value={rate} onChange={(e) => setRate(e.target.value)}
                                    size="md" bg="gray.50" border="1px solid" borderColor="gray.200" borderRadius="xl" h="45px" fontSize="13px"
                                    _focus={{ bg: 'white', borderColor: 'purple.500', boxShadow: '0 0 0 1px #805ad5' }} required
                                />
                            </Box>

                            {/* SKU String Identification Tag */}
                            <Box>
                                <Text fontSize="xs" fontWeight="bold" color="gray.700" mb={2}>SKU Identifier</Text>
                                <Input 
                                    placeholder="e.g., MOUSE-LOG-902" value={sku} onChange={(e) => setSku(e.target.value)}
                                    size="md" bg="gray.50" border="1px solid" borderColor="gray.200" borderRadius="xl" h="45px" fontSize="13px"
                                    _focus={{ bg: 'white', borderColor: 'purple.500', boxShadow: '0 0 0 1px #805ad5' }} required
                                />
                            </Box>

                            {/* Deploy Form Submission Action Trigger */}
                            <Box w="100%">
                                <Button 
                                    type="submit" bg="purple.600" color="white" size="md" fontWeight="bold" w="100%" h="45px" borderRadius="xl" fontSize="13px"
                                    _hover={{ bg: 'purple.700', transform: 'translateY(-1px)' }} _active={{ transform: 'translateY(0)' }} transition="all 0.2s"
                                >
                                    📦 Deploy Stock Item
                                </Button>
                            </Box>
                        </SimpleGrid>

                    </VStack>
                </form>
            </Box>

            {/* 📊 Warehouse Stock Table Log Register */}
            <Box 
                bg="white" p={6} borderRadius="2xl" boxShadow="0 4px 24px rgba(0, 0, 0, 0.03)" border="1px solid" borderColor="gray.100" minH="340px" w="100%"
            >
                <Heading size="xs" textTransform="uppercase" tracking="wider" mb={6} color="gray.700" fontWeight="extrabold">
                    Warehouse Stock Register ({products.length})
                </Heading>
                
                {products.length === 0 ? (
                    <Flex direction="column" align="center" justify="center" py={16}>
                        <Text color="gray.400" fontSize="sm" fontWeight="medium">Inventory database empty. Deploy items to start billing.</Text>
                    </Flex>
                ) : (
                    <Box overflowX="auto">
                        <Table.Root variant="simple" size="md" w="100%">
                            <Table.Header borderBottom="2px solid" borderColor="gray.100">
                                <Table.Row>
                                    <Table.ColumnHeader color="gray.500" fontWeight="bold" fontSize="xs" textTransform="uppercase" py={4}>Product Specification</Table.ColumnHeader>
                                    <Table.ColumnHeader color="gray.500" fontWeight="bold" fontSize="xs" textTransform="uppercase" py={4} textAlign="center">SKU Node</Table.ColumnHeader>
                                    <Table.ColumnHeader color="gray.500" fontWeight="bold" fontSize="xs" textTransform="uppercase" py={4} textAlign="center">Base Rate</Table.ColumnHeader>
                                    <Table.ColumnHeader color="gray.500" fontWeight="bold" fontSize="xs" textTransform="uppercase" py={4} textAlign="right">Control Matrix</Table.ColumnHeader>
                                </Table.Row>
                            </Table.Header>
                            <Table.Body>
                                {products.map((prod) => {
                                    const isEditing = editingId === prod.id
                                    return (
                                        <Table.Row key={prod.id} _hover={{ bg: 'purple.50/10' }} transition="background 0.2s">
                                            
                                            <Table.Cell py={4}>
                                                {isEditing ? (
                                                    <Input 
                                                        size="sm" value={editName} onChange={(e) => setEditName(e.target.value)}
                                                        bg="white" borderRadius="md" borderColor="purple.400"
                                                    />
                                                ) : (
                                                    <Box>
                                                        <Text fontWeight="semibold" color="gray.800" fontSize="sm">{prod.name}</Text>
                                                        <Text fontSize="11px" color="gray.400" mt={0.5}>{getCategoryName(prod.categoryId)} (HSN: {prod.hsnCode})</Text>
                                                    </Box>
                                                )}
                                            </Table.Cell>
                                            
                                            <Table.Cell py={4} textAlign="center">
                                                {isEditing ? (
                                                    <Input 
                                                        size="sm" w="130px" mx="auto" value={editSku} onChange={(e) => setEditSku(e.target.value)}
                                                        bg="white" borderRadius="md" borderColor="purple.400" textAlign="center"
                                                    />
                                                ) : (
                                                    <Badge colorPalette="purple" variant="subtle" px={2.5} py={1} borderRadius="lg" fontFamily="monospace" fontSize="xs" fontWeight="bold">
                                                        {prod.sku}
                                                    </Badge>
                                                )}
                                            </Table.Cell>

                                            <Table.Cell py={4} textAlign="center">
                                                {isEditing ? (
                                                    <Input 
                                                        type="number" size="sm" w="100px" mx="auto" value={editRate} onChange={(e) => setEditRate(e.target.value)}
                                                        bg="white" borderRadius="md" borderColor="purple.400" textAlign="center"
                                                    />
                                                ) : (
                                                    <Text fontWeight="bold" color="gray.700" fontSize="sm">₹{prod.rate.toFixed(2)}</Text>
                                                )}
                                            </Table.Cell>
                                            
                                            <Table.Cell py={4} textAlign="right">
                                                <HStack gap={2} justify="flex-end">
                                                    {isEditing ? (
                                                        <>
                                                            <Button size="xs" bg="green.600" color="white" borderRadius="md" onClick={() => handleSaveEdit(prod.id)} _hover={{ bg: 'green.700' }}>Save</Button>
                                                            <Button size="xs" variant="outline" borderRadius="md" onClick={() => setEditingId(null)}>Cancel</Button>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Button size="xs" variant="ghost" colorPalette="blue" borderRadius="md" onClick={() => startEditing(prod)} _hover={{ bg: 'blue.50', color: 'blue.600' }}>Edit</Button>
                                                            <Button size="xs" variant="ghost" colorPalette="red" borderRadius="md" fontWeight="bold" onClick={() => deleteProduct(prod.id)} _hover={{ bg: 'red.50', color: 'red.600' }}>Remove</Button>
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

export default ProductManagement