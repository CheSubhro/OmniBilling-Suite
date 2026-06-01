
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useInventoryStore = create(
    persist(
        (set, get) => ({
            // 📁 Default Initial Core Framework Templates Database
            categories: [
                { id: 'cat-1', name: 'Apparel & Ready Garments', hsnCode: '6203' },
                { id: 'cat-2', name: 'Electronics Hardware', hsnCode: '8471' }
            ],
            products: [
                { id: 'prod-1', name: 'Premium Cotton Denim Jeans', categoryId: 'cat-1', rate: 1200, hsnCode: '6203', sku: 'DEN-001' },
                { id: 'prod-2', name: 'Wireless Ergonomic Mouse', categoryId: 'cat-2', rate: 850, hsnCode: '8471', sku: 'MS-902' }
            ],
            clients: [
                { id: 'cli-1', name: 'Mukherjee Garments Enterprise', gstin: '19AAECM1234F1Z5', address: 'MG Road, Burrabazar, Kolkata', stateCode: 'West Bengal - 19' }
            ],

            // 🧾 3. Active Invoice State 
            currentInvoiceItems: [],

            // 🗂️ Category Actions
            addCategory: (category) => set((state) => ({ 
                categories: [...state.categories, { id: `cat-${Date.now()}`, ...category }] 
            })),
            deleteCategory: (id) => set((state) => ({ 
                categories: state.categories.filter(c => c.id !== id),
                products: state.products.filter(p => p.categoryId !== id)
            })),
            // Component updates save korar inline engine convenience action:
            updateCategory: (id, updatedFields) => set((state) => ({
                categories: state.categories.map((c) => c.id === id ? { ...c, ...updatedFields } : c)
            })),

            // 📦 Product Inventory Core Actions
            addProduct: (product) => set((state) => ({ 
                products: [...state.products, { id: `prod-${Date.now()}`, ...product }] 
            })),
            deleteProduct: (id) => set((state) => ({ 
                products: state.products.filter(p => p.id !== id) 
            })),

            // 👥 Client Ledger Directories Actions
            addClient: (client) => set((state) => ({ 
                clients: [...state.clients, { id: `cli-${Date.now()}`, ...client }] 
            })),
            deleteClient: (id) => set((state) => ({ 
                clients: state.clients.filter(c => c.id !== id) 
            })),

            // 🧾 Invoice Builder Core Actions (Added for full app harmony)
            addInvoiceItem: (item) => set((state) => ({
                currentInvoiceItems: [...state.currentInvoiceItems, item]
            })),
            removeInvoiceItem: (productId) => set((state) => ({
                currentInvoiceItems: state.currentInvoiceItems.filter((item) => item.productId !== productId)
            })),
            clearInvoice: () => set({ currentInvoiceItems: [] })
        }),
        {
            name: 'omnibilling-storage' // Browser local storage cache binding
        }
    )
)