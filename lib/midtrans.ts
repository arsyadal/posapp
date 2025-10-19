// Midtrans integration utilities

export interface MidtransTransactionData {
  order_id: string
  gross_amount: number
  customer_name?: string
  customer_email?: string
}

export interface MidtransResponse {
  token: string
  redirect_url: string
}

export async function createMidtransTransaction(
  data: MidtransTransactionData
): Promise<MidtransResponse> {
  try {
    const response = await fetch('/api/midtrans/create-transaction', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      throw new Error('Failed to create transaction')
    }

    return await response.json()
  } catch (error) {
    console.error('Midtrans error:', error)
    throw error
  }
}

export async function checkTransactionStatus(orderId: string) {
  try {
    const response = await fetch(`/api/midtrans/status/${orderId}`)

    if (!response.ok) {
      throw new Error('Failed to check transaction status')
    }

    return await response.json()
  } catch (error) {
    console.error('Midtrans status check error:', error)
    throw error
  }
}

