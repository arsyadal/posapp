'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useToast } from '@/components/ui/use-toast'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const router = useRouter()
  const { toast } = useToast()
  const supabase = createClient()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setErrorMessage('')

    try {
      console.log('🔐 Mencoba login dengan:', { email })
      
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      console.log('📥 Response dari Supabase:', { data, error })

      if (error) {
        console.error('❌ Error dari Supabase:', error)
        
        // Handle specific errors
        let errorMsg = error.message
        if (error.message.includes('Invalid login credentials')) {
          errorMsg = 'Email atau password salah. Periksa kembali data Anda.'
        } else if (error.message.includes('Email not confirmed')) {
          errorMsg = 'Email belum dikonfirmasi. Periksa inbox email Anda.'
        } else if (error.message.includes('400')) {
          errorMsg = 'Email atau password tidak valid. Pastikan akun sudah terdaftar dan dikonfirmasi di Supabase.'
        }
        
        setErrorMessage(errorMsg)
        throw new Error(errorMsg)
      }

      console.log('✅ Login berhasil:', data.user?.email)

      toast({
        title: 'Berhasil!',
        description: 'Anda berhasil login.',
      })
      
      router.push('/dashboard')
      router.refresh()
    } catch (error: any) {
      console.error('💥 Catch error:', error)
      
      const errorMsg = error.message || 'Terjadi kesalahan saat login. Coba lagi.'
      setErrorMessage(errorMsg)
      
      toast({
        variant: 'destructive',
        title: 'Gagal Login',
        description: errorMsg,
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-3xl font-bold text-center">POS App</CardTitle>
          <CardDescription className="text-center">
            Masuk ke akun Anda untuk melanjutkan
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            {errorMessage && (
              <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg text-sm">
                <p className="font-medium">❌ Error:</p>
                <p>{errorMessage}</p>
              </div>
            )}
            
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="nama@contoh.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setErrorMessage('')
                }}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  setErrorMessage('')
                }}
                required
              />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Memproses...' : 'Masuk'}
            </Button>
          </form>
          
          <div className="mt-4 text-center text-sm">
            <span className="text-muted-foreground">Belum punya akun? </span>
            <Link href="/register" className="text-primary hover:underline font-medium">
              Daftar di sini
            </Link>
          </div>
          
          <div className="mt-4 text-center text-sm text-muted-foreground border-t pt-4">
            <p className="font-medium mb-1">Demo Account:</p>
            <p>Email: admin@posapp.com</p>
            <p>Password: admin123</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

