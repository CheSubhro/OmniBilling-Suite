
import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { ChakraProvider, defaultSystem } from '@chakra-ui/react'
import { useAuthStore } from './store/useAuthStore'

// Layouts & Protection
import AdminLayout from './components/layout/AdminLayout/AdminLayout'
import ProtectedRoute from './components/auth/ProtectedRoute'

// Pages
import LoginPage from './pages/LoginPage'
import AdminDashboard from './pages/AdminDashboard'
import CategoryManagement from './pages/CategoryManagement'
import ProductManagement from './pages/ProductManagement'
import InvoiceBuilderPage from './pages/InvoiceBuilderPage'
import NotFound from './pages/NotFound' 

export default function App() {
    return (
        <>
			<ChakraProvider value={defaultSystem}>
				<Router>
					<Routes>
						{/* Public Routes (No Sidebar/Navbar) */}
							<Route path="/login" element={<LoginPage />} />	

						{/* Private Admin Routes (With Sidebar & Navbar via Layout) */}
						<Route element={
							<ProtectedRoute>
							<AdminLayout />
							</ProtectedRoute>
						}>
							<Route path="/" element={<Navigate to="/admin" replace />} />
							<Route path="/admin" element={<AdminDashboard />} />
							<Route path="/admin/categories" element={<CategoryManagement />} />
							<Route path="/admin/products" element={<ProductManagement />} />
							<Route path="/invoice-generator" element={<InvoiceBuilderPage />} />
						</Route>

						{/* Catch-all */}
							<Route path="*" element={<NotFound />} />
					</Routes>
				</Router>
        	</ChakraProvider>
		</>
    )
}