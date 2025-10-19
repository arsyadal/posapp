import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { order_id, gross_amount, customer_name, customer_email } = body

    // Midtrans Snap API endpoint
    const snapUrl = process.env.MIDTRANS_IS_PRODUCTION === 'true'
      ? 'https://app.midtrans.com/snap/v1/transactions'
      : 'https://app.sandbox.midtrans.com/snap/v1/transactions'

    const serverKey = process.env.MIDTRANS_SERVER_KEY
    const authString = Buffer.from(serverKey + ':').toString('base64')

    const parameter = {
      transaction_details: {
        order_id: order_id,
        gross_amount: gross_amount,
      },
      customer_details: {
        first_name: customer_name || 'Customer',
        email: customer_email || 'customer@example.com',
      },
      enabled_payments: ['qris', 'gopay', 'shopeepay', 'credit_card', 'bca_va', 'bni_va', 'bri_va'],
    }

    const response = await fetch(snapUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${authString}`,
      },
      body: JSON.stringify(parameter),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Failed to create transaction')
    }

    const data = await response.json()

    return NextResponse.json({
      token: data.token,
      redirect_url: data.redirect_url,
    })
  } catch (error: any) {
    console.error('Midtrans API error:', error)
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}

