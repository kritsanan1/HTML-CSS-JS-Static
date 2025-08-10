
import { Session } from '@supabase/supabase-js'

interface PaymentPageProps {
  session: Session | null
}

export default function PaymentPage({ session }: PaymentPageProps) {
  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-thai-blue mb-8">หน้าชำระเงิน</h1>
        <p className="text-gray-600">หน้านี้จะถูกพัฒนาในขั้นตอนต่อไป</p>
      </div>
    </div>
  )
}
