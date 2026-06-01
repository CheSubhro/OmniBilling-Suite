
import React, { useState, useEffect } from 'react'
import { useInventoryStore } from '../store/useInventoryStore'
import { 
    Box, 
    Heading, 
    Text, 
    Button, 
    Flex,
    Badge,
    SimpleGrid,
} from '@chakra-ui/react'

const InvoiceBuilderPage = () => {
    const { products } = useInventoryStore()

    // 📄 Client & Meta Configurations States
    const [customerName, setCustomerName] = useState('')
    const [invoiceId, setInvoiceId] = useState(`INV-${Math.floor(100000 + Math.random() * 900000)}`)
    const [invoiceDate, setInvoiceDate] = useState(new Date().toISOString().split('T')[0])

    // 🛒 Current Line Item Builder States
    const [selectedProductId, setSelectedProductId] = useState('')
    const [currentPrice, setCurrentPrice] = useState(0)
    const [currentHsn, setCurrentHsn] = useState('')
    const [quantity, setQuantity] = useState('1')
    const [activeGstRate, setActiveGstRate] = useState(18)

    // 🧾 Final Invoice Basket Ledger State
    const [invoiceItems, setInvoiceItems] = useState([])

    // ⚡ Auto-Fetch Price, HSN, and TAX when Product selection changes
    useEffect(() => {
        if (!selectedProductId) {
            setCurrentPrice(0)
            setCurrentHsn('')
            setActiveGstRate(18)
            return
        }
        const prod = products.find(p => String(p.id) === String(selectedProductId))
        if (prod) {
            const priceValue = prod.price || prod.basePrice || prod.rate || 0
            const parsedPrice = typeof priceValue === 'string' ? parseFloat(priceValue.replace(/[^0-9.]/g, '')) : parseFloat(priceValue)
            
            setCurrentPrice(isNaN(parsedPrice) ? 0 : parsedPrice)
            setCurrentHsn(prod.hsnCode || prod.hsn || 'N/A')
            
            let assignedGst = 18 
            if (prod.gstRate) {
                assignedGst = parseFloat(prod.gstRate)
            } else if (prod.hsnCode === '6203' || prod.hsn === '6203' || prod.hsnCode === '6204' || prod.hsn === '6204') { 
                assignedGst = 12 
            } else if (prod.hsnCode === '8471' || prod.hsnCode === '8472') {
                assignedGst = 18 
            }
            
            setActiveGstRate(isNaN(assignedGst) ? 18 : assignedGst) 
        }
    }, [selectedProductId, products])

    const handleAddItem = (e) => {
        e.preventDefault()
        if (!selectedProductId || !quantity || parseInt(quantity) <= 0) return

        const prod = products.find(p => String(p.id) === String(selectedProductId))
        if (!prod) return

        const itemGstRate = parseFloat(activeGstRate) || 18
        const targetPrice = parseFloat(currentPrice) || 0
        const targetQty = parseInt(quantity) || 1
        const itemSubtotal = targetQty * targetPrice

        const existingItemIndex = invoiceItems.findIndex(item => String(item.productId) === String(selectedProductId))
        
        if (existingItemIndex > -1) {
            const updatedItems = [...invoiceItems]
            const newQty = updatedItems[existingItemIndex].quantity + targetQty
            const newSubtotal = newQty * targetPrice
            
            updatedItems[existingItemIndex].quantity = newQty
            updatedItems[existingItemIndex].totalPrice = newSubtotal
            updatedItems[existingItemIndex].cgstAmount = newSubtotal * ((updatedItems[existingItemIndex].gstRate / 2) / 100)
            updatedItems[existingItemIndex].sgstAmount = newSubtotal * ((updatedItems[existingItemIndex].gstRate / 2) / 100)
            
            setInvoiceItems(updatedItems)
        } else {
            setInvoiceItems([...invoiceItems, {
                id: crypto.randomUUID(),
                productId: selectedProductId,
                name: prod.name || prod.productName,
                sku: prod.sku || 'N/A',
                hsnCode: currentHsn,
                price: targetPrice,
                quantity: targetQty,
                gstRate: itemGstRate, 
                totalPrice: itemSubtotal,
                cgstAmount: itemSubtotal * ((itemGstRate / 2) / 100),
                sgstAmount: itemSubtotal * ((itemGstRate / 2) / 100)
            }])
        }

        setSelectedProductId('')
        setCurrentPrice(0)
        setCurrentHsn('')
        setQuantity('1')
        setActiveGstRate(18)
    }

    const handleRemoveItem = (itemId) => {
        setInvoiceItems(invoiceItems.filter(item => item.id !== itemId))
    }

    // 💰 Financial Calculations
    const subtotal = invoiceItems.reduce((acc, item) => acc + (parseFloat(item.totalPrice) || 0), 0)
    const cgstTax = invoiceItems.reduce((acc, item) => acc + (parseFloat(item.cgstAmount) || 0), 0)
    const sgstTax = invoiceItems.reduce((acc, item) => acc + (parseFloat(item.sgstAmount) || 0), 0)
    const grandTotal = subtotal + cgstTax + sgstTax

    const handlePrintInvoice = () => {
        if (!customerName.trim() || invoiceItems.length === 0) {
            alert('Please add Customer Name and at least one item before printing!')
            return
        }
        window.print()
    }

    const inputStyle = {
        width: '100%',
        height: '45px',
        padding: '0 12px',
        backgroundColor: '#F7FAFC',
        border: '1px solid #E2E8F0',
        borderRadius: '12px',
        fontSize: '13px',
        outline: 'none',
        boxSizing: 'border-box'
    }

    return (
        <Box w="100%" px={{ base: 2, md: 4 }} maxW="1600px" mx="auto" pt={4}>
            
            {/* 🛑 GLOBAL CSS PRINT MEDIA INJECTION RULESET */}
            <style>{`
                .printable-invoice-sheet {
                    display: none;
                }

                @media print {
                    @page {
                        size: A4 portrait;
                        margin: 10mm !important;
                    }
                    html, body {
                        height: 100%;
                        background: #FFF !important;
                        font-size: 11pt !important;
                        color: #000 !important;
                    }
                    body * {
                        visibility: hidden !important;
                    }
                    .printable-invoice-sheet, .printable-invoice-sheet * {
                        visibility: visible !important;
                    }
                    .printable-invoice-sheet {
                        display: block !important;
                        position: absolute !important;
                        left: 0 !important;
                        top: 0 !important;
                        width: 100% !important;
                        height: auto !important;
                        background: white !important;
                        padding: 0px !important;
                        margin: 0px !important;
                    }
                    .no-print, .no-print * {
                        display: none !important;
                        visibility: hidden !important;
                    }
                }
            `}</style>

            {/* SCREEN WRAPPER CONSOLE */}
            <Box className="no-print">
                <Box mb={8}>
                    <Heading as="h1" size="xl" fontWeight="bold" color="gray.900" tracking="-0.5px">
                        Invoice Generator Node
                    </Heading>
                    <Text color="gray.500" fontSize="sm" mt={1}>
                        Instantly provision customer billing profiles, compile ledger streams, and dispatch commercial breakdown assets.
                    </Text>
                </Box>

                {/* 💳 TOP CONSOLE */}
                <Box bg="white" p={6} borderRadius="2xl" boxShadow="0 4px 30px rgba(0, 0, 0, 0.03)" border="1px solid" borderColor="gray.100" mb={6}>
                    <SimpleGrid columns={{ base: 1, md: 3 }} gap={5}>
                        <Box>
                            <Text fontSize="xs" fontWeight="bold" color="gray.700" mb={2}>Customer Name / Entity</Text>
                            <input 
                                style={inputStyle}
                                placeholder="e.g., Acme Corporate Solutions" 
                                value={customerName}
                                onChange={(e) => setCustomerName(e.target.value)}
                            />
                        </Box>
                        <Box>
                            <Text fontSize="xs" fontWeight="bold" color="gray.700" mb={2}>Invoice Token Identification</Text>
                            <input 
                                style={{ ...inputStyle, backgroundColor: '#EDF2F7', color: '#4A5568', fontWeight: '600' }}
                                value={invoiceId}
                                readOnly
                            />
                        </Box>
                        <Box>
                            <Text fontSize="xs" fontWeight="bold" color="gray.700" mb={2}>Deployment Date</Text>
                            <input 
                                type="date"
                                style={inputStyle}
                                value={invoiceDate}
                                onChange={(e) => setInvoiceDate(e.target.value)}
                            />
                        </Box>
                    </SimpleGrid>
                </Box>

                {/* 🛒 MIDDLE CONSOLE */}
                <Box bg="white" p={6} borderRadius="2xl" boxShadow="0 4px 30px rgba(0, 0, 0, 0.03)" border="1px solid" borderColor="gray.100" mb={6}>
                    <Heading size="xs" textTransform="uppercase" tracking="wider" mb={5} color="purple.600" fontWeight="extrabold">
                        Compile Invoice Items
                    </Heading>
                    <form onSubmit={handleAddItem}>
                        <SimpleGrid columns={{ base: 1, sm: 2, md: 5 }} gap={4} alignItems="flex-end">
                            <Box>
                                <Text fontSize="xs" fontWeight="bold" color="gray.700" mb={2}>Select Stock Product</Text>
                                <select style={inputStyle} value={selectedProductId} onChange={(e) => setSelectedProductId(e.target.value)} required>
                                    <option value="">-- Select Item --</option>
                                    {products && products.map((prod) => (
                                        <option key={prod.id} value={prod.id}>
                                            {prod.name || prod.productName} ({prod.sku || 'N/A'})
                                        </option>
                                    ))}
                                </select>
                            </Box>
                            <Box>
                                <Text fontSize="xs" fontWeight="bold" color="gray.700" mb={2}>Rate Cost (₹)</Text>
                                <input style={{ ...inputStyle, backgroundColor: '#EDF2F7', color: '#4A5568', fontWeight: '600' }} value={currentPrice ? `₹${parseFloat(currentPrice).toFixed(2)}` : '₹0.00'} readOnly />
                            </Box>
                            <Box>
                                <Text fontSize="xs" fontWeight="bold" color="gray.700" mb={2}>HSN (GST Map)</Text>
                                <input style={{ ...inputStyle, backgroundColor: '#EDF2F7', color: '#4A5568', fontWeight: '600' }} value={currentHsn ? `${currentHsn} (${activeGstRate}%)` : 'N/A'} readOnly />
                            </Box>
                            <Box>
                                <Text fontSize="xs" fontWeight="bold" color="gray.700" mb={2}>Quantity Unit</Text>
                                <input type="number" min="1" style={inputStyle} value={quantity} onChange={(e) => setQuantity(e.target.value)} required />
                            </Box>
                            <Box w="100%">
                                <Button type="submit" bg="purple.600" color="white" size="md" fontWeight="bold" w="100%" h="45px" borderRadius="xl" fontSize="13px" _hover={{ bg: 'purple.700' }}>
                                    ➕ Add Item
                                </Button>
                            </Box>
                        </SimpleGrid>
                    </form>
                </Box>
            </Box>

            {/* SCREEN VIEW LEDGER LAYOUT */}
            <Box className="no-print" mb={10}>
                <SimpleGrid columns={{ base: 1, lg: 3 }} gap={6} alignItems="flex-start">
                    <Box bg="white" p={6} borderRadius="2xl" boxShadow="0 4px 24px rgba(0, 0, 0, 0.03)" border="1px solid" borderColor="gray.100" gridColumn={{ lg: "span 2" }} minH="340px">
                        <Heading size="xs" textTransform="uppercase" tracking="wider" mb={6} color="gray.700" fontWeight="extrabold">
                            Draft Invoice Breakdown Ledger ({invoiceItems.length})
                        </Heading>
                        {invoiceItems.length === 0 ? (
                            <Flex direction="column" align="center" justify="center" py={20}>
                                <Text color="gray.400" fontSize="sm" fontWeight="medium">No entries staged yet. Build pipeline parameters above.</Text>
                            </Flex>
                        ) : (
                            <Box overflowX="auto">
                                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                    <thead>
                                        <tr style={{ borderBottom: "2px solid #EDF2F7" }}>
                                            <th style={{ color: "#718096", fontWeight: "bold", fontSize: "12px", padding: "12px 8px" }}>Staged SKU Item</th>
                                            <th style={{ color: "#718096", fontWeight: "bold", fontSize: "12px", padding: "12px 8px", textAlign: "center" }}>HSN</th>
                                            <th style={{ color: "#718096", fontWeight: "bold", fontSize: "12px", padding: "12px 8px", textAlign: "right" }}>Unit Cost</th>
                                            <th style={{ color: "#718096", fontWeight: "bold", fontSize: "12px", padding: "12px 8px", textAlign: "center" }}>Qty</th>
                                            <th style={{ color: "#718096", fontWeight: "bold", fontSize: "12px", padding: "12px 8px", textAlign: "right" }}>Gross Amt</th>
                                            <th style={{ color: "#718096", fontWeight: "bold", fontSize: "12px", padding: "12px 8px", textAlign: "right" }}>Control</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {invoiceItems.map((item) => (
                                            <tr key={item.id} style={{ borderBottom: "1px solid #F7FAFC" }}>
                                                <td style={{ padding: "12px 8px" }}>
                                                    <Text fontWeight="semibold" color="gray.800" fontSize="sm">{item.name}</Text>
                                                    <Text fontSize="11px" color="gray.400" fontFamily="monospace">{item.sku}</Text>
                                                </td>
                                                <td style={{ padding: "12px 8px", textAlign: "center" }}>
                                                    <Badge fontSize="11px" fontFamily="monospace">{item.hsnCode} ({item.gstRate}%)</Badge>
                                                </td>
                                                <td style={{ padding: "12px 8px", textAlign: "right", fontSize: "sm", color: "gray.700" }}>₹{(item.price || 0).toFixed(2)}</td>
                                                <td style={{ padding: "12px 8px", textAlign: "center", fontWeight: "bold", fontSize: "sm", color: "gray.900" }}>{item.quantity}</td>
                                                <td style={{ padding: "12px 8px", textAlign: "right", fontWeight: "bold", fontSize: "sm", color: "gray.900" }}>₹{(item.totalPrice || 0).toFixed(2)}</td>
                                                <td style={{ padding: "12px 8px", textAlign: "right" }}>
                                                    <Button size="xs" colorPalette="red" variant="subtle" onClick={() => handleRemoveItem(item.id)}>Remove</Button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </Box>
                        )}
                    </Box>

                    <Box bg="white" p={6} borderRadius="2xl" boxShadow="0 4px 24px rgba(0, 0, 0, 0.03)" border="1px solid" borderColor="gray.100">
                        <Heading size="xs" textTransform="uppercase" tracking="wider" mb={6} color="gray.700" fontWeight="extrabold">
                            Financial Summary Matrix
                        </Heading>
                        <Flex direction="column" gap={4}>
                            <Flex justify="between" fontSize="sm" color="gray.600">
                                <Text>Subtotal Gross Stream</Text>
                                <Text fontWeight="semibold" color="gray.800">₹{subtotal.toFixed(2)}</Text>
                            </Flex>
                            <Flex justify="between" fontSize="sm" color="gray.600">
                                <Text>Central GST (CGST)</Text>
                                <Text fontWeight="semibold" color="gray.800">₹{cgstTax.toFixed(2)}</Text>
                            </Flex>
                            <Flex justify="between" fontSize="sm" color="gray.600">
                                <Text>State GST (SGST)</Text>
                                <Text fontWeight="semibold" color="gray.800">₹{sgstTax.toFixed(2)}</Text>
                            </Flex>
                            <Box borderTop="1px solid" borderColor="gray.100" my={2} w="100%" />
                            <Flex justify="between" align="center">
                                <Text fontWeight="extrabold" color="gray.800" fontSize="md">Grand Net Total</Text>
                                <Text fontWeight="extrabold" color="purple.600" fontSize="xl">₹{grandTotal.toFixed(2)}</Text>
                            </Flex>

                            <Button 
                                onClick={handlePrintInvoice}
                                disabled={!customerName.trim() || invoiceItems.length === 0}
                                bg={customerName.trim() && invoiceItems.length > 0 ? "purple.600" : "gray.200"}
                                color={customerName.trim() && invoiceItems.length > 0 ? "white" : "gray.400"}
                                size="md" fontWeight="bold" w="100%" h="48px" borderRadius="xl" mt={4} fontSize="13px"
                                _hover={customerName.trim() && invoiceItems.length > 0 ? { bg: 'purple.700' } : {}}
                            >
                                🖨️ Print & Save as PDF
                            </Button>
                        </Flex>
                    </Box>
                </SimpleGrid>
            </Box>

            {/* =========================================================================
                ✨ MASTER HIGH-FIDELITY PRINT TEMPLATE (SAFFRON THEME - HIGH-CONTRAST)
               ========================================================================= */}
            <div className="printable-invoice-sheet" style={{ fontFamily: '"Segoe UI", Roboto, Arial, sans-serif', color: '#000000', padding: '0px', backgroundColor: '#FFFFFF' }}>
                
                {/* BRAND HEADER AREA (SAFFRON GOLD TINTED FRAME) */}
                <div style={{ backgroundColor: '#FFF7ED', padding: '35px 30px 45px 30px', borderBottomRightRadius: '80px', borderBottom: '4px solid #EA580C', position: 'relative' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <h2 style={{ margin: 0, color: '#EA580C', fontSize: '32px', fontWeight: '900', letterSpacing: '-0.5px', textTransform: 'uppercase' }}>
                                OmniBilling Suite
                            </h2>
                            <p style={{ margin: '8px 0 0 0', fontSize: '13px', color: '#444444', fontWeight: '600', lineHeight: '1.5' }}>
                                <strong style={{ color: '#000000' }}>OmniBilling Corporation Pvt. Ltd.</strong><br />
                                BTM Layout, 2nd Stage,<br />
                                Bengaluru, Karnataka - 560068
                            </p>
                        </div>

                        <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                            <div style={{ width: '70px', height: '70px', backgroundColor: '#EA580C', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFFFFF', fontWeight: '900', fontSize: '15px', letterSpacing: '0.5px', boxShadow: '0 4px 10px rgba(234, 88, 12, 0.2)' }}>
                                OBS
                            </div>
                        </div>
                    </div>
                </div>

                {/* INVOICE META & CUSTOMER DETAILS INFOBAR */}
                <div style={{ padding: '0 30px', marginTop: '-25px', position: 'relative', zIndex: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', backgroundColor: '#FFFFFF', padding: '22px', borderRadius: '16px', border: '2px solid #EA580C', boxShadow: '0 6px 20px rgba(0,0,0,0.05)' }}>
                        
                        {/* Billing Target Metadata */}
                        <div style={{ width: '35%' }}>
                            <span style={{ fontSize: '11px', fontWeight: '900', color: '#EA580C', textTransform: 'uppercase', letterSpacing: '0.8px' }}>Customer / Bill To:</span>
                            <h3 style={{ margin: '6px 0 4px 0', fontSize: '16px', fontWeight: '900', color: '#000000' }}>{customerName || 'Staged Customer Entity'}</h3>
                            <p style={{ margin: 0, fontSize: '12px', color: '#444444', fontWeight: '600', lineHeight: '1.4' }}>Destination State: Karnataka (29)<br />Country: India</p>
                        </div>

                        {/* Shipping Coordinates */}
                        <div style={{ width: '32%', borderLeft: '2px dashed #FED7AA', paddingLeft: '24px' }}>
                            <span style={{ fontSize: '11px', fontWeight: '900', color: '#EA580C', textTransform: 'uppercase', letterSpacing: '0.8px' }}>Ship To / Delivery Point:</span>
                            <h3 style={{ margin: '6px 0 4px 0', fontSize: '15px', fontWeight: '800', color: '#222222' }}>{customerName || 'Staged Customer Entity'}</h3>
                            <p style={{ margin: 0, fontSize: '12px', color: '#444444', fontWeight: '600' }}>Supply Chain Logistics Gateway</p>
                        </div>

                        {/* core Document Token Meta */}
                        <div style={{ width: '30%', textAlign: 'right', display: 'flex', flexDirection: 'column', justify: 'center', gap: '5px' }}>
                            <div>
                                <span style={{ fontSize: '12px', fontWeight: '700', color: '#444444' }}>Invoice Token: </span>
                                <span style={{ fontSize: '14px', fontWeight: '900', color: '#000000', fontFamily: 'monospace' }}>{invoiceId}</span>
                            </div>
                            <div>
                                <span style={{ fontSize: '12px', fontWeight: '700', color: '#444444' }}>Generation Date: </span>
                                <span style={{ fontSize: '13px', fontWeight: '800', color: '#000000' }}>{invoiceDate.split('-').reverse().join('/')}</span>
                            </div>
                            <div>
                                <span style={{ fontSize: '12px', fontWeight: '700', color: '#444444' }}>Payment Terms: </span>
                                <span style={{ fontSize: '12px', fontWeight: '800', color: '#EA580C' }}>Due on Receipt</span>
                            </div>
                        </div>

                    </div>
                </div>

                {/* LINE ITEMS BLOCK (RIGID BORDER CONTRAST ENGINE) */}
                <div style={{ padding: '30px 30px 10px 30px' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', border: '2px solid #000000' }}>
                        <thead>
                            <tr style={{ backgroundColor: '#F8FAFC', color: '#000000', borderBottom: '2px solid #000000' }}>
                                <th style={{ padding: '12px 10px', fontSize: '12px', fontWeight: '900', textTransform: 'uppercase', width: '8%', textAlign: 'center', borderRight: '1px solid #000000', color: '#000000' }}>Units</th>
                                <th style={{ padding: '12px 12px', fontSize: '12px', fontWeight: '900', textTransform: 'uppercase', width: '47%', textAlign: 'left', borderRight: '1px solid #000000', color: '#000000' }}>Item Description Inventory Specifications</th>
                                <th style={{ padding: '12px 10px', fontSize: '12px', fontWeight: '900', textTransform: 'uppercase', width: '15%', textAlign: 'center', borderRight: '1px solid #000000', color: '#000000' }}>HSN Code</th>
                                <th style={{ padding: '12px 12px', fontSize: '12px', fontWeight: '900', textTransform: 'uppercase', width: '14%', textAlign: 'right', borderRight: '1px solid #000000', color: '#000000' }}>Rate Cost</th>
                                <th style={{ padding: '12px 12px', fontSize: '12px', fontWeight: '900', textTransform: 'uppercase', width: '14%', textAlign: 'right', color: '#000000' }}>Gross Valuation</th>
                            </tr>
                        </thead>
                        <tbody>
                            {invoiceItems.map((item) => (
                                <tr key={item.id} style={{ borderBottom: '1px solid #000000', backgroundColor: '#FFFFFF' }}>
                                    <td style={{ padding: '12px 10px', fontSize: '13px', textAlign: 'center', fontWeight: '900', color: '#000000', borderRight: '1px solid #000000' }}>
                                        {item.quantity}
                                    </td>
                                    <td style={{ padding: '12px', fontSize: '13px', borderRight: '1px solid #000000' }}>
                                        <div style={{ fontWeight: '900', color: '#000000', fontSize: '14px' }}>{item.name}</div>
                                        <div style={{ fontSize: '11px', color: '#555555', fontWeight: '700', fontFamily: 'monospace', marginTop: '3px' }}>SKU Core Token: {item.sku}</div>
                                    </td>
                                    <td style={{ padding: '12px 10px', fontSize: '13px', textAlign: 'center', fontFamily: 'monospace', fontWeight: '800', color: '#000000', borderRight: '1px solid #000000' }}>
                                        {item.hsnCode} <span style={{ color: '#EA580C', fontWeight: '900' }}>({item.gstRate}%)</span>
                                    </td>
                                    <td style={{ padding: '12px', fontSize: '13px', textAlign: 'right', fontWeight: '800', color: '#000000', borderRight: '1px solid #000000' }}>
                                        ₹{parseFloat(item.price || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                    </td>
                                    <td style={{ padding: '12px', fontSize: '13px', textAlign: 'right', fontWeight: '900', color: '#000000' }}>
                                        ₹{parseFloat(item.totalPrice || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* FINANCIAL ACCOUNTING DATA SPLIT SUMMARY CONTAINER */}
                <div style={{ padding: '10px 30px', display: 'flex', justifyContent: 'flex-end' }}>
                    <div style={{ width: '100%', maxWidth: '360px', backgroundColor: '#FFFFFF', padding: '18px', borderRadius: '12px', border: '2px solid #000000' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: '13px', color: '#333333', fontWeight: '700' }}>
                            <span>Subtotal Gross Balance:</span>
                            <span style={{ fontWeight: '900', color: '#000000' }}>₹{subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: '13px', color: '#333333', fontWeight: '700' }}>
                            <span>Central Tax (CGST Pool):</span>
                            <span style={{ fontWeight: '900', color: '#000000' }}>₹{cgstTax.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: '13px', color: '#333333', fontWeight: '700' }}>
                            <span>State Tax (SGST Pool):</span>
                            <span style={{ fontWeight: '900', color: '#000000' }}>₹{sgstTax.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0 2px 0', marginTop: '10px', borderTop: '2px solid #EA580C', fontSize: '18px', color: '#000000' }}>
                            <span style={{ fontWeight: '900', color: '#EA580C' }}>Grand Net Total:</span>
                            <span style={{ fontWeight: '950', color: '#000000' }}>₹{grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                        </div>
                    </div>
                </div>

                {/* TERMS & VERIFICATION SIGNATURE BENCH */}
                <div style={{ marginTop: '50px', padding: '0 30px', backgroundColor: '#FFFFFF' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                        <div style={{ fontSize: '11px', color: '#333333', maxWidth: '360px', fontWeight: '700', lineHeight: '1.5' }}>
                            <h4 style={{ margin: '0 0 6px 0', fontSize: '12px', fontWeight: '900', color: '#EA580C', textTransform: 'uppercase' }}>Terms & Statutory Clauses:</h4>
                            <p style={{ margin: 0 }}>1. Goods once distributed cannot be returned or processed for operational reversals.<br />2. Standard commercial penalties apply for overdue payments beyond 15 target baseline cycles.</p>
                        </div>

                        <div style={{ textAlign: 'center', width: '200px' }}>
                            <div style={{ borderTop: '2px solid #000000', paddingTop: '8px', marginTop: '50px' }}>
                                <p style={{ margin: 0, fontSize: '12px', fontWeight: '900', color: '#000000', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Authorized Signatory</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </Box>
    )
}

export default InvoiceBuilderPage