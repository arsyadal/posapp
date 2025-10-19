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

export default function RegisterPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const router = useRouter()
  const { toast } = useToast()
  const supabase = createClient()

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage('') // Clear previous errors
    
    // Validasi email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      const msg = 'Format email tidak valid. Contoh: nama@domain.com'
      setErrorMessage(msg)
      toast({
        variant: 'destructive',
        title: 'Email Tidak Valid',
        description: msg,
      })
      return
    }

    // Validasi password
    if (password !== confirmPassword) {
      const msg = 'Password dan konfirmasi password tidak sama.'
      setErrorMessage(msg)
      toast({
        variant: 'destructive',
        title: 'Password Tidak Cocok',
        description: msg,
      })
      return
    }

    if (password.length < 6) {
      const msg = 'Password minimal 6 karakter.'
      setErrorMessage(msg)
      toast({
        variant: 'destructive',
        title: 'Password Terlalu Pendek',
        description: msg,
      })
      return
    }

    setLoading(true)

    try {
      console.log('🚀 Mencoba register dengan:', { email, passwordLength: password.length })
      
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/login`,
        },
      })

      console.log('📥 Response dari Supabase:', { data, error })

      if (error) {
        console.error('❌ Error dari Supabase:', error)
        
        // Handle specific errors
        let errorMsg = error.message
        if (error.message.includes('invalid')) {
          errorMsg = 'Email tidak valid. Pastikan format email benar.'
        } else if (error.message.includes('already registered')) {
          errorMsg = 'Email sudah terdaftar. Silakan login atau gunakan email lain.'
        } else if (error.message.includes('password')) {
          errorMsg = 'Password tidak memenuhi persyaratan. Minimal 6 karakter.'
        }
        
        setErrorMessage(errorMsg)
        throw new Error(errorMsg)
      }

      if (data.user) {
        console.log('✅ User berhasil dibuat:', data.user.email)
        
        toast({
          title: 'Berhasil!',
          description: 'Akun berhasil dibuat. Silakan login.',
        })
        
        // Redirect ke login
        setTimeout(() => {
          router.push('/login')
        }, 1500)
      }
    } catch (error: any) {
      console.error('💥 Catch error:', error)
      
      const errorMsg = error.message || 'Terjadi kesalahan saat mendaftar. Coba lagi.'
      setErrorMessage(errorMsg)
      
      toast({
        variant: 'destructive',
        title: 'Gagal Mendaftar',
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
          <CardTitle className="text-3xl font-bold text-center">Daftar Akun</CardTitle>
          <CardDescription className="text-center">
            Buat akun baru untuk menggunakan POS App
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleRegister} className="space-y-4">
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
                  setErrorMessage('') // Clear error on input change
                }}
                required
              />
              <p className="text-xs text-muted-foreground">
                Contoh: user@gmail.com atau admin@posapp.com
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Minimal 6 karakter"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  setErrorMessage('')
                }}
                required
                minLength={6}
              />
              <p className="text-xs text-muted-foreground">
                Minimal 6 karakter
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Konfirmasi Password</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="Masukkan password lagi"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value)
                  setErrorMessage('')
                }}
                required
                minLength={6}
              />
              {confirmPassword && password !== confirmPassword && (
                <p className="text-xs text-red-500">
                  ⚠️ Password tidak cocok
                </p>
              )}
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Mendaftar...' : 'Daftar'}
            </Button>
          </form>
          
          <div className="mt-4 text-center text-sm">
            <span className="text-muted-foreground">Sudah punya akun? </span>
            <Link href="/login" className="text-primary hover:underline font-medium">
              Login di sini
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

