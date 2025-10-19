# 📂 Project Structure

Penjelasan lengkap struktur folder dan file dalam project ini.

## 🌳 Tree Structure

```
posapp/
│
├── 📁 app/                          # Next.js 15 App Router
│   ├── 📁 (dashboard)/             # Dashboard route group (shared layout)
│   │   ├── 📄 layout.tsx           # Layout dengan sidebar
│   │   ├── 📁 dashboard/           # Dashboard page
│   │   │   └── 📄 page.tsx         # Statistik & overview
│   │   ├── 📁 categories/          # Category management
│   │   │   └── 📄 page.tsx         # CRUD kategori
│   │   ├── 📁 products/            # Product management
│   │   │   └── 📄 page.tsx         # CRUD produk
│   │   ├── 📁 pos/                 # Point of Sale
│   │   │   └── 📄 page.tsx         # Interface kasir
│   │   └── 📁 reports/             # Reports & Analytics
│   │       └── 📄 page.tsx         # Laporan penjualan
│   │
│   ├── 📁 api/                     # API Routes (Server-side)
│   │   └── 📁 midtrans/
│   │       ├── 📁 create-transaction/
│   │       │   └── 📄 route.ts     # Create Midtrans transaction
│   │       └── 📁 notification/
│   │           └── 📄 route.ts     # Webhook handler
│   │
│   ├── 📁 login/                   # Login page (public)
│   │   └── 📄 page.tsx
│   │
│   ├── 📄 layout.tsx               # Root layout (providers)
│   ├── 📄 page.tsx                 # Root page (redirect)
│   └── 📄 globals.css              # Global styles & Tailwind
│
├── 📁 components/                   # React Components
│   ├── 📁 ui/                      # Shadcn UI Components
│   │   ├── 📄 button.tsx           # Button component
│   │   ├── 📄 card.tsx             # Card component
│   │   ├── 📄 input.tsx            # Input component
│   │   ├── 📄 label.tsx            # Label component
│   │   ├── 📄 dialog.tsx           # Modal dialog
│   │   ├── 📄 table.tsx            # Table component
│   │   ├── 📄 select.tsx           # Dropdown select
│   │   ├── 📄 badge.tsx            # Badge component
│   │   ├── 📄 toast.tsx            # Toast notification
│   │   ├── 📄 toaster.tsx          # Toast container
│   │   └── 📄 use-toast.ts         # Toast hook
│   │
│   └── 📁 layout/                  # Layout Components
│       └── 📄 sidebar.tsx          # Dashboard sidebar
│
├── 📁 lib/                         # Libraries & Utilities
│   ├── 📁 supabase/                # Supabase Integration
│   │   ├── 📄 client.ts            # Browser client
│   │   ├── 📄 server.ts            # Server client
│   │   └── 📄 middleware.ts        # Auth middleware helper
│   │
│   ├── 📁 store/                   # Zustand State Management
│   │   └── 📄 cart-store.ts        # Shopping cart store
│   │
│   ├── 📁 hooks/                   # Custom React Hooks
│   │   ├── 📄 use-realtime-orders.ts    # Realtime orders
│   │   └── 📄 use-realtime-products.ts  # Realtime products
│   │
│   ├── 📁 types/                   # TypeScript Types
│   │   └── 📄 database.types.ts    # Supabase DB types
│   │
│   ├── 📁 providers/               # React Context Providers
│   │   └── 📄 query-provider.tsx   # React Query provider
│   │
│   ├── 📄 utils.ts                 # Utility functions
│   └── 📄 midtrans.ts              # Midtrans helpers
│
├── 📁 supabase/                    # Supabase Configuration
│   ├── 📁 migrations/
│   │   └── 📄 001_initial_schema.sql  # Database schema
│   └── 📄 README.md                # Setup guide
│
├── 📁 public/                      # Static Files
│   └── 📄 favicon.ico
│
├── 📄 middleware.ts                # Next.js Middleware (Auth)
├── 📄 .env.local.example           # Environment template
├── 📄 .gitignore                   # Git ignore rules
├── 📄 .prettierrc                  # Prettier config
├── 📄 .eslintrc.json               # ESLint config
├── 📄 package.json                 # Dependencies
├── 📄 tsconfig.json                # TypeScript config
├── 📄 tailwind.config.ts           # Tailwind config
├── 📄 postcss.config.mjs           # PostCSS config
├── 📄 next.config.js               # Next.js config
├── 📄 README.md                    # Main documentation
├── 📄 QUICKSTART.md                # Quick start guide
├── 📄 DEVELOPMENT.md               # Development guide
├── 📄 CONTRIBUTING.md              # Contribution guide
├── 📄 CHANGELOG.md                 # Version history
├── 📄 LICENSE                      # MIT License
└── 📄 PROJECT_STRUCTURE.md         # This file
```

## 📝 File Descriptions

### App Directory

#### `app/layout.tsx`
Root layout yang mengatur providers global seperti React Query dan Toast.

#### `app/(dashboard)/layout.tsx`
Layout khusus untuk dashboard dengan sidebar navigation.

#### `app/(dashboard)/dashboard/page.tsx`
**Dashboard Homepage**
- Statistik penjualan (revenue, orders, products)
- Transaksi terbaru
- Chart dan analytics

#### `app/(dashboard)/categories/page.tsx`
**Category Management**
- List semua kategori
- Create kategori baru
- Edit kategori
- Delete kategori
- Menggunakan Dialog untuk form

#### `app/(dashboard)/products/page.tsx`
**Product Management**
- List semua produk dengan kategori
- Create produk baru
- Edit produk (nama, harga, stok, kategori)
- Delete produk
- Toggle availability

#### `app/(dashboard)/pos/page.tsx`
**Point of Sale Interface**
- Grid produk yang bisa diklik
- Shopping cart dengan quantity controls
- Customer name input
- Payment method selection
- Checkout process
- Integration dengan Midtrans

#### `app/(dashboard)/reports/page.tsx`
**Reports & Analytics**
- Total revenue
- Total transactions
- Order statistics
- Transaction history table
- Payment status tracking

#### `app/login/page.tsx`
**Login Page**
- Email & password form
- Supabase authentication
- Redirect after login
- Error handling

### API Routes

#### `app/api/midtrans/create-transaction/route.ts`
**Create Midtrans Transaction**
- POST endpoint
- Creates Snap transaction
- Returns token & redirect URL
- Server-side only (secure)

#### `app/api/midtrans/notification/route.ts`
**Midtrans Webhook Handler**
- POST endpoint
- Receives payment notifications
- Updates order status
- Handles payment status changes

### Components

#### UI Components (`components/ui/`)
Semua komponen dari Shadcn UI:
- **button.tsx** - Button dengan variants (default, destructive, outline, etc)
- **card.tsx** - Card container dengan header, content, footer
- **input.tsx** - Text input dengan styling
- **dialog.tsx** - Modal dialog
- **table.tsx** - Data table
- **select.tsx** - Dropdown select
- **badge.tsx** - Status badge
- **toast.tsx** - Toast notification
- **label.tsx** - Form label

#### Layout Components (`components/layout/`)
- **sidebar.tsx** - Dashboard navigation sidebar dengan menu items dan logout

### Libraries

#### Supabase (`lib/supabase/`)
- **client.ts** - Browser Supabase client untuk client components
- **server.ts** - Server Supabase client untuk server components
- **middleware.ts** - Helper untuk auth middleware

#### State Management (`lib/store/`)
- **cart-store.ts** - Zustand store untuk shopping cart
  - Add item
  - Remove item
  - Update quantity
  - Clear cart
  - Get totals
  - Persisted to localStorage

#### Custom Hooks (`lib/hooks/`)
- **use-realtime-orders.ts** - Subscribe to orders table changes
- **use-realtime-products.ts** - Subscribe to products table changes

#### Utilities (`lib/`)
- **utils.ts** - Helper functions (cn, formatCurrency, formatDate)
- **midtrans.ts** - Midtrans API helpers
- **types/database.types.ts** - TypeScript types from Supabase

### Configuration Files

#### `middleware.ts`
Next.js middleware untuk:
- Protect authenticated routes
- Check user session
- Redirect to login if not authenticated

#### `next.config.js`
Next.js configuration:
- Image domains (Supabase)
- Other optimizations

#### `tailwind.config.ts`
Tailwind CSS configuration:
- Custom colors (primary, secondary, etc)
- Custom animations
- Plugin configurations

#### `tsconfig.json`
TypeScript configuration:
- Path aliases (@/*)
- Compiler options
- Include/exclude patterns

## 🎯 Key Concepts

### Server vs Client Components

```typescript
// Server Component (default in App Router)
export default async function Page() {
  const supabase = await createClient() // Server client
  const { data } = await supabase.from('products').select('*')
  return <div>{data}</div>
}

// Client Component (with 'use client')
'use client'
export default function Page() {
  const supabase = createClient() // Browser client
  const { data } = useQuery({ ... })
  return <div>{data}</div>
}
```

### Route Groups

`(dashboard)` adalah route group yang:
- Tidak muncul di URL
- Share layout.tsx
- Organize related routes

### API Routes

```typescript
// app/api/example/route.ts
export async function GET(request: NextRequest) {
  return NextResponse.json({ data: 'hello' })
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  return NextResponse.json({ received: body })
}
```

## 🔄 Data Flow

```
User Action
    ↓
React Component (Client)
    ↓
Zustand Store (Local State)  OR  React Query (Server State)
    ↓                                    ↓
Local Storage               Supabase Client
                                  ↓
                            Supabase Server
                                  ↓
                            PostgreSQL Database
                                  ↓
                            Realtime Broadcast
                                  ↓
                            Update All Clients
```

## 📦 Dependencies Flow

```
package.json
    ↓
node_modules/
    ↓
Import in code
    ↓
Bundled by Next.js
    ↓
Deployed
```

---

Struktur ini dirancang untuk:
- ✅ Scalability
- ✅ Maintainability
- ✅ Type Safety
- ✅ Performance
- ✅ Developer Experience

Untuk pertanyaan lebih lanjut, lihat [DEVELOPMENT.md](./DEVELOPMENT.md)

