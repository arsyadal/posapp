import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const {
      order_id,
      transaction_status,
      fraud_status,
    } = body

    // Initialize Supabase client with service role
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )

    let paymentStatus: 'pending' | 'paid' | 'failed' = 'pending'
    let orderStatus: 'pending' | 'completed' | 'cancelled' = 'pending'

    // Determine payment status based on Midtrans notification
    if (transaction_status === 'capture') {
      if (fraud_status === 'accept') {
        paymentStatus = 'paid'
        orderStatus = 'completed'
      }
    } else if (transaction_status === 'settlement') {
      paymentStatus = 'paid'
      orderStatus = 'completed'
    } else if (
      transaction_status === 'cancel' ||
      transaction_status === 'deny' ||
      transaction_status === 'expire'
    ) {
      paymentStatus = 'failed'
      orderStatus = 'cancelled'
    } else if (transaction_status === 'pending') {
      paymentStatus = 'pending'
      orderStatus = 'pending'
    }

    // Update order in database
    const { error } = await supabase
      .from('orders')
      .update({
        payment_status: paymentStatus,
        status: orderStatus,
      })
      .eq('order_number', order_id)

    if (error) {
      console.error('Database update error:', error)
      throw error
    }

    return NextResponse.json({ message: 'OK' })
  } catch (error: any) {
    console.error('Notification handler error:', error)
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}

