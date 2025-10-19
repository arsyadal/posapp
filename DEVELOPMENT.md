# 📘 Development Guide

Panduan lengkap untuk developer yang ingin mengembangkan atau memodifikasi aplikasi POS ini.

## 🏗️ Architecture Overview

### Technology Stack

```
┌─────────────────────────────────────────┐
│           Next.js 15 App Router         │
├─────────────────────────────────────────┤
│  React 19 │ TypeScript │ Tailwind CSS   │
├─────────────────────────────────────────┤
│  Shadcn UI │ Zustand │ React Query      │
├─────────────────────────────────────────┤
│         Supabase (PostgreSQL)           │
│    Auth │ Realtime │ Row Level Security │
├─────────────────────────────────────────┤
│         Midtrans Payment Gateway        │
└─────────────────────────────────────────┘
```

### Data Flow

```
User Interaction
      ↓
React Components
      ↓
Zustand (Local State) ←→ React Query (Server State)
      ↓                          ↓
Supabase Client ←────────→ Supabase Server
      ↓
PostgreSQL + Realtime
```

## 📁 Detailed File Structure

```
posapp/
│
├── app/                                  # Next.js 15 App Directory
│   ├── (dashboard)/                     # Route group dengan layout
│   │   ├── layout.tsx                   # Shared layout untuk dashboard
│   │   ├── dashboard/page.tsx           # Dashboard homepage
│   │   ├── categories/page.tsx          # Category management
│   │   ├── products/page.tsx            # Product management
│   │   ├── pos/page.tsx                 # Point of Sale interface
│   │   └── reports/page.tsx             # Reports & analytics
│   │
│   ├── api/                             # API Routes (Server-side)
│   │   └── midtrans/
│   │       ├── create-transaction/route.ts
│   │       └── notification/route.ts
│   │
│   ├── login/page.tsx                   # Login page (public)
│   ├── layout.tsx                       # Root layout
│   ├── page.tsx                         # Root page (redirect)
│   └── globals.css                      # Global styles
│
├── components/                           # Reusable components
│   ├── ui/                              # Shadcn UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── dialog.tsx
│   │   ├── table.tsx
│   │   ├── select.tsx
│   │   ├── badge.tsx
│   │   ├── label.tsx
│   │   ├── toast.tsx
│   │   ├── toaster.tsx
│   │   └── use-toast.ts
│   │
│   └── layout/
│       └── sidebar.tsx                  # Dashboard sidebar
│
├── lib/                                 # Core libraries & utilities
│   ├── supabase/                        # Supabase integration
│   │   ├── client.ts                    # Browser client
│   │   ├── server.ts                    # Server client
│   │   └── middleware.ts                # Auth middleware
│   │
│   ├── store/                           # Zustand stores
│   │   └── cart-store.ts                # Shopping cart state
│   │
│   ├── hooks/                           # Custom React hooks
│   │   ├── use-realtime-orders.ts       # Realtime orders hook
│   │   └── use-realtime-products.ts     # Realtime products hook
│   │
│   ├── types/                           # TypeScript definitions
│   │   └── database.types.ts            # Supabase generated types
│   │
│   ├── providers/                       # React Context Providers
│   │   └── query-provider.tsx           # React Query provider
│   │
│   ├── utils.ts                         # Utility functions
│   └── midtrans.ts                      # Midtrans helpers
│
├── supabase/                            # Supabase configuration
│   ├── migrations/
│   │   └── 001_initial_schema.sql       # Database schema
│   └── README.md                        # Supabase setup guide
│
├── public/                              # Static assets
│
├── middleware.ts                        # Next.js middleware (auth)
├── .env.local.example                   # Environment template
├── .gitignore
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.mjs
├── next.config.js
└── README.md
```

## 🔧 Key Concepts

### 1. Authentication Flow

```typescript
// middleware.ts - Protects routes
export async function middleware(request: NextRequest) {
  const supabase = createServerClient(...)
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user && !isPublicRoute) {
    return redirect('/login')
  }
  
  return response
}

// app/login/page.tsx - Login component
const { error } = await supabase.auth.signInWithPassword({
  email,
  password,
})
```

### 2. Data Fetching with React Query

```typescript
// Fetch data
const { data, isLoading } = useQuery({
  queryKey: ['products'],
  queryFn: async () => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
    
    if (error) throw error
    return data
  },
})

// Mutate data
const mutation = useMutation({
  mutationFn: async (newProduct) => {
    const { error } = await supabase
      .from('products')
      .insert([newProduct])
    
    if (error) throw error
  },
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['products'] })
  },
})
```

### 3. State Management with Zustand

```typescript
// lib/store/cart-store.ts
export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        // Add or update item in cart
      },
      removeItem: (id) => {
        // Remove item from cart
      },
      clearCart: () => {
        set({ items: [] })
      },
    }),
    {
      name: 'cart-storage', // LocalStorage key
    }
  )
)

// Usage in component
const { items, addItem } = useCartStore()
```

### 4. Realtime Subscriptions

```typescript
// lib/hooks/use-realtime-orders.ts
export function useRealtimeOrders() {
  const queryClient = useQueryClient()
  const supabase = createClient()

  useEffect(() => {
    const channel = supabase
      .channel('orders-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'orders' },
        (payload) => {
          queryClient.invalidateQueries({ queryKey: ['orders'] })
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])
}
```

### 5. API Routes (Server-side)

```typescript
// app/api/midtrans/create-transaction/route.ts
export async function POST(request: NextRequest) {
  const body = await request.json()
  
  // Call Midtrans API
  const response = await fetch(snapUrl, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${authString}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(parameter),
  })
  
  const data = await response.json()
  return NextResponse.json(data)
}
```

## 🎨 UI Components

### Using Shadcn UI Components

```typescript
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'

function MyComponent() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Card</CardTitle>
      </CardHeader>
      <CardContent>
        <Button>Click Me</Button>
      </CardContent>
    </Card>
  )
}
```

### Adding New Components

```bash
# Install new Shadcn component
npx shadcn-ui@latest add [component-name]

# Example
npx shadcn-ui@latest add alert-dialog
npx shadcn-ui@latest add dropdown-menu
```

## 🗄️ Database Operations

### Basic CRUD Operations

```typescript
// Create
const { data, error } = await supabase
  .from('products')
  .insert([{ name: 'New Product', price: 10000 }])

// Read
const { data, error } = await supabase
  .from('products')
  .select('*')
  .eq('id', productId)

// Update
const { data, error } = await supabase
  .from('products')
  .update({ name: 'Updated Name' })
  .eq('id', productId)

// Delete
const { data, error } = await supabase
  .from('products')
  .delete()
  .eq('id', productId)
```

### Advanced Queries

```typescript
// Join tables
const { data } = await supabase
  .from('products')
  .select(`
    *,
    categories (
      name
    )
  `)

// Filter
const { data } = await supabase
  .from('products')
  .select('*')
  .eq('is_available', true)
  .gte('price', 10000)
  .order('name')

// Search
const { data } = await supabase
  .from('products')
  .select('*')
  .ilike('name', '%search%')
```

## 🧪 Testing

### Manual Testing Checklist

- [ ] Login with valid credentials
- [ ] Login with invalid credentials (should fail)
- [ ] Add new category
- [ ] Edit category
- [ ] Delete category
- [ ] Add new product
- [ ] Edit product
- [ ] Delete product
- [ ] Add product to cart in POS
- [ ] Update quantity in cart
- [ ] Remove item from cart
- [ ] Complete transaction with cash
- [ ] Complete transaction with digital payment
- [ ] View dashboard statistics
- [ ] View reports
- [ ] Test realtime updates (open in 2 browsers)
- [ ] Logout

### Testing Payment (Sandbox)

1. Set `MIDTRANS_IS_PRODUCTION=false`
2. Use test card numbers from Midtrans documentation
3. Check webhook notifications

## 🔐 Security Best Practices

### Environment Variables
- Never commit `.env.local`
- Use different keys for development and production
- Rotate keys regularly

### Supabase RLS
```sql
-- Example RLS policy
CREATE POLICY "Users can only view their own orders"
ON orders FOR SELECT
USING (auth.uid() = created_by);
```

### Input Validation
```typescript
import { z } from 'zod'

const productSchema = z.object({
  name: z.string().min(1).max(255),
  price: z.number().positive(),
  stock: z.number().int().min(0),
})

// Validate input
const result = productSchema.safeParse(formData)
if (!result.success) {
  // Handle validation errors
}
```

## 🚀 Performance Optimization

### 1. React Query Caching
```typescript
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000, // 1 minute
      refetchOnWindowFocus: false,
    },
  },
})
```

### 2. Image Optimization
```typescript
import Image from 'next/image'

<Image
  src={product.image_url}
  alt={product.name}
  width={300}
  height={300}
  priority
/>
```

### 3. Code Splitting
```typescript
// Dynamic import
const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <p>Loading...</p>,
})
```

## 📚 Common Tasks

### Add New Page
1. Create new folder in `app/(dashboard)/`
2. Add `page.tsx`
3. Add menu item in `components/layout/sidebar.tsx`

### Add New API Route
1. Create folder in `app/api/`
2. Add `route.ts` with handler functions
3. Export `GET`, `POST`, `PUT`, `DELETE` as needed

### Update Database Schema
1. Write SQL migration in `supabase/migrations/`
2. Run in Supabase SQL Editor
3. Update `database.types.ts` if needed

### Add Realtime Feature
1. Create custom hook in `lib/hooks/`
2. Subscribe to table changes
3. Invalidate React Query cache
4. Use hook in component

## 🐛 Debugging

### Common Issues

**Issue: Supabase connection error**
```
Solution: Check .env.local for correct credentials
```

**Issue: Middleware redirect loop**
```
Solution: Check middleware matcher config
```

**Issue: Realtime not working**
```
Solution: Enable realtime in Supabase dashboard
```

### Debug Tools
- React Query Devtools (included)
- Chrome DevTools
- Supabase Logs in Dashboard
- Console.log strategically

## 📖 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [React Query Documentation](https://tanstack.com/query/latest/docs)
- [Shadcn UI Documentation](https://ui.shadcn.com/)
- [Midtrans Documentation](https://docs.midtrans.com/)

---

Happy developing! 🚀

