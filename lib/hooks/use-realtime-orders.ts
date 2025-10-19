'use client'

import { useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { createClient } from '@/lib/supabase/client'
import { Database } from '@/lib/types/database.types'

type Order = Database['public']['Tables']['orders']['Row']

export function useRealtimeOrders() {
  const queryClient = useQueryClient()
  const supabase = createClient()

  useEffect(() => {
    // Subscribe to orders table changes
    const channel = supabase
      .channel('orders-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'orders',
        },
        (payload) => {
          console.log('Order change received:', payload)
          
          // Invalidate and refetch orders query
          queryClient.invalidateQueries({ queryKey: ['orders'] })
        }
      )
      .subscribe()

    // Cleanup subscription on unmount
    return () => {
      supabase.removeChannel(channel)
    }
  }, [queryClient, supabase])
}

