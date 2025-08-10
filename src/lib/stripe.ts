
import { loadStripe } from '@stripe/stripe-js'

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY!)

export const createPaymentIntent = async (amount: number, currency = 'thb') => {
  const response = await fetch('/api/create-payment-intent', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      amount: amount * 100, // Convert to cents
      currency,
    }),
  })

  const { client_secret } = await response.json()
  return client_secret
}

export const confirmPayment = async (clientSecret: string, paymentMethod: any) => {
  const stripe = await stripePromise
  if (!stripe) throw new Error('Stripe not loaded')

  const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
    payment_method: paymentMethod
  })

  return { error, paymentIntent }
}

export { stripePromise }
