'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useQuery, useMutation } from '@tanstack/react-query'
import { createClient } from '@/lib/supabase/client'
import { useCartStore } from '@/lib/store/cart-store'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { useToast } from '@/components/ui/use-toast'
import { formatCurrency } from '@/lib/utils'
import { ShoppingCart, Trash2, Plus, Minus, Search } from 'lucide-react'
import { Database } from '@/lib/types/database.types'

type Product = Database['public']['Tables']['products']['Row']
type Category = Database['public']['Tables']['categories']['Row']

export default function POSPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [customerName, setCustomerName] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('cash')
  const [isProcessing, setIsProcessing] = useState(false)

  const supabase = createClient()
  const { toast } = useToast()
  const { items, addItem, removeItem, updateQuantity, clearCart, getTotalPrice } = useCartStore()

  // Fetch categories
  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name')

      if (error) throw error
      return data as Category[]
    },
  })

  // Fetch products
  const { data: products } = useQuery({
    queryKey: ['products', selectedCategory, searchQuery],
    queryFn: async () => {
      let query = supabase
        .from('products')
        .select('*')
        .eq('is_available', true)
        .order('name')

      if (selectedCategory !== 'all') {
        query = query.eq('category_id', selectedCategory)
      }

      if (searchQuery) {
        query = query.ilike('name', `%${searchQuery}%`)
      }

      const { data, error } = await query
      if (error) throw error
      return data as Product[]
    },
  })

  const handleAddToCart = (product: Product) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image_url: product.image_url,
    })
    toast({
      title: 'Ditambahkan ke keranjang',
      description: `${product.name} telah ditambahkan.`,
    })
  }

  const handleCheckout = async () => {
    if (items.length === 0) {
      toast({
        variant: 'destructive',
        title: 'Keranjang kosong',
        description: 'Tambahkan produk terlebih dahulu.',
      })
      return
    }

    setIsProcessing(true)

    try {
      const { data: { user } } = await supabase.auth.getUser()
      
      // Generate order number
      const orderNumber = `ORD-${Date.now()}`
      const totalAmount = getTotalPrice()

      // Create order
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert([
          {
            order_number: orderNumber,
            customer_name: customerName || null,
            total_amount: totalAmount,
            payment_method: paymentMethod,
            payment_status: paymentMethod === 'cash' ? 'paid' : 'pending',
            status: 'completed',
            created_by: user?.id,
          },
        ])
        .select()
        .single()

      if (orderError) throw orderError

      // Create order items
      const orderItems = items.map((item) => ({
        order_id: order.id,
        product_id: item.id,
        product_name: item.name,
        quantity: item.quantity,
        price: item.price,
        subtotal: item.price * item.quantity,
      }))

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems)

      if (itemsError) throw itemsError

      // If payment method is not cash, create Midtrans transaction
      if (paymentMethod !== 'cash') {
        // TODO: Implement Midtrans integration
        // For now, we'll just show a message
        toast({
          title: 'Transaksi berhasil!',
          description: 'Silakan lanjutkan pembayaran digital.',
        })
      } else {
        toast({
          title: 'Transaksi berhasil!',
          description: `Order ${orderNumber} telah dibuat.`,
        })
      }

      // Clear cart and reset form
      clearCart()
      setCustomerName('')
      setPaymentMethod('cash')
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error.message,
      })
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Products Section */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-4">Point of Sale</h1>
          
          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Cari Produk</Label>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Cari produk..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <div>
              <Label>Kategori</Label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Kategori</SelectItem>
                  {categories?.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products?.map((product) => (
            <Card
              key={product.id}
              className="cursor-pointer hover:shadow-lg transition-shadow overflow-hidden"
              onClick={() => handleAddToCart(product)}
            >
              {/* Product Image */}
              <div className="relative w-full h-48 bg-gray-100">
                {product.image_url ? (
                  <Image
                    src={product.image_url}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    <ShoppingCart className="h-12 w-12" />
                  </div>
                )}
              </div>
              
              <CardHeader className="pb-3">
                <CardTitle className="text-base line-clamp-2">{product.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xl font-bold text-primary mb-2">
                  {formatCurrency(product.price)}
                </p>
                <p className="text-sm text-muted-foreground">
                  Stok: {product.stock}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {!products || products.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Tidak ada produk ditemukan.</p>
          </div>
        )}
      </div>

      {/* Cart Section */}
      <div className="w-96 border-l bg-white p-6 overflow-y-auto">
        <div className="flex items-center gap-2 mb-6">
          <ShoppingCart className="h-6 w-6" />
          <h2 className="text-2xl font-bold">Keranjang</h2>
        </div>

        {/* Cart Items */}
        <div className="space-y-4 mb-6">
          {items.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              Keranjang kosong
            </p>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex items-start gap-3 p-3 border rounded-lg">
                {/* Product Image in Cart */}
                <div className="relative w-16 h-16 rounded-md overflow-hidden bg-gray-100 flex-shrink-0">
                  {item.image_url ? (
                    <Image
                      src={item.image_url}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      <ShoppingCart className="h-6 w-6" />
                    </div>
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium truncate">{item.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {formatCurrency(item.price)}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="h-7 w-7 p-0"
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="h-7 w-7 p-0"
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => removeItem(item.id)}
                      className="h-7 w-7 p-0 ml-auto"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Customer Info */}
        <div className="space-y-4 mb-6">
          <div>
            <Label htmlFor="customer">Nama Customer (Opsional)</Label>
            <Input
              id="customer"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Masukkan nama customer"
            />
          </div>
          <div>
            <Label htmlFor="payment">Metode Pembayaran</Label>
            <Select value={paymentMethod} onValueChange={setPaymentMethod}>
              <SelectTrigger id="payment">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cash">Cash</SelectItem>
                <SelectItem value="qris">QRIS</SelectItem>
                <SelectItem value="credit_card">Credit Card</SelectItem>
                <SelectItem value="debit_card">Debit Card</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Total */}
        <div className="border-t pt-4 mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-medium">{formatCurrency(getTotalPrice())}</span>
          </div>
          <div className="flex justify-between items-center text-lg font-bold">
            <span>Total</span>
            <span>{formatCurrency(getTotalPrice())}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-2">
          <Button
            className="w-full"
            size="lg"
            onClick={handleCheckout}
            disabled={items.length === 0 || isProcessing}
          >
            {isProcessing ? 'Memproses...' : 'Proses Pembayaran'}
          </Button>
          <Button
            className="w-full"
            variant="outline"
            onClick={clearCart}
            disabled={items.length === 0}
          >
            Hapus Semua
          </Button>
        </div>
      </div>
    </div>
  )
}

