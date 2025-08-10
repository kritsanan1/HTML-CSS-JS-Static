
import { Session } from '@supabase/supabase-js'
import { useState, useEffect } from 'react'
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js'
import { stripePromise } from '../lib/stripe'
import { createPayment, getProducts, updatePaymentStatus } from '../lib/database'
import { CreditCard, Shield, Check } from 'lucide-react'

interface PaymentPageProps {
  session: Session | null
}

const CheckoutForm = ({ selectedProduct, onSuccess }: any) => {
  const stripe = useStripe()
  const elements = useElements()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!stripe || !elements) return

    setLoading(true)
    setError('')

    const cardElement = elements.getElement(CardElement)
    if (!cardElement) return

    try {
      // Create payment intent on backend
      const response = await fetch('/api/create-payment-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: selectedProduct.price * 100,
          currency: 'thb',
          productId: selectedProduct.id
        })
      })

      const { client_secret } = await response.json()

      // Confirm payment
      const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(client_secret, {
        payment_method: {
          card: cardElement,
        }
      })

      if (stripeError) {
        setError(stripeError.message || 'การชำระเงินไม่สำเร็จ')
      } else if (paymentIntent && paymentIntent.status === 'succeeded') {
        // Create payment record
        await createPayment({
          user_id: session?.user.id!,
          amount: selectedProduct.price,
          status: 'completed',
          stripe_payment_intent_id: paymentIntent.id,
          product_id: selectedProduct.id
        })
        onSuccess()
      }
    } catch (err: any) {
      setError('เกิดข้อผิดพลาดในการชำระเงิน')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="p-4 border border-gray-200 rounded-lg">
        <CardElement
          options={{
            style: {
              base: {
                fontSize: '16px',
                color: '#424770',
                '::placeholder': {
                  color: '#aab7c4',
                },
              },
            },
          }}
        />
      </div>

      {error && (
        <div className="text-red-600 text-sm">{error}</div>
      )}

      <button
        type="submit"
        disabled={!stripe || loading}
        className="w-full bg-thai-blue text-white py-3 px-4 rounded-lg font-semibold disabled:opacity-50"
      >
        {loading ? 'กำลังดำเนินการ...' : `ชำระเงิน ฿${selectedProduct.price.toLocaleString()}`}
      </button>
    </form>
  )
}

export default function PaymentPage({ session }: PaymentPageProps) {
  const [products, setProducts] = useState<any[]>([])
  const [selectedProduct, setSelectedProduct] = useState<any>(null)
  const [showCheckout, setShowCheckout] = useState(false)
  const [paymentSuccess, setPaymentSuccess] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = async () => {
    try {
      const data = await getProducts(undefined, true)
      setProducts(data)
    } catch (error) {
      console.error('Error loading products:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleProductSelect = (product: any) => {
    setSelectedProduct(product)
    setShowCheckout(true)
  }

  const handlePaymentSuccess = () => {
    setPaymentSuccess(true)
    setShowCheckout(false)
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">กำลังโหลด...</div>
  }

  if (paymentSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">ชำระเงินสำเร็จ!</h2>
          <p className="text-gray-600">ขอบคุณสำหรับการสั่งซื้อ</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-thai-blue mb-8">ชำระเงิน</h1>

        {!showCheckout ? (
          <div>
            <h2 className="text-xl font-semibold mb-6">เลือกสินค้า</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                  {product.image_url && (
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="w-full h-48 object-cover"
                    />
                  )}
                  <div className="p-6">
                    <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
                    <p className="text-gray-600 mb-4">{product.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-thai-blue">
                        ฿{product.price.toLocaleString()}
                      </span>
                      <button
                        onClick={() => handleProductSelect(product)}
                        className="bg-thai-blue text-white px-4 py-2 rounded-lg hover:bg-thai-blue/90"
                      >
                        เลือก
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-md mx-auto">
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-lg font-semibold mb-2">สรุปการสั่งซื้อ</h3>
              <div className="flex justify-between items-center py-2">
                <span>{selectedProduct.name}</span>
                <span>฿{selectedProduct.price.toLocaleString()}</span>
              </div>
              <hr className="my-4" />
              <div className="flex justify-between items-center font-bold">
                <span>ยอดรวม</span>
                <span>฿{selectedProduct.price.toLocaleString()}</span>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center mb-4">
                <CreditCard className="w-5 h-5 text-thai-blue mr-2" />
                <h3 className="text-lg font-semibold">ข้อมูลการชำระเงิน</h3>
              </div>

              <div className="flex items-center text-sm text-gray-600 mb-4">
                <Shield className="w-4 h-4 mr-1" />
                ข้อมูลของคุณปลอดภัยด้วย SSL
              </div>

              <Elements stripe={stripePromise}>
                <CheckoutForm
                  selectedProduct={selectedProduct}
                  onSuccess={handlePaymentSuccess}
                />
              </Elements>

              <button
                onClick={() => setShowCheckout(false)}
                className="w-full mt-4 text-thai-blue border border-thai-blue py-2 px-4 rounded-lg hover:bg-thai-blue/10"
              >
                ย้อนกลับ
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
