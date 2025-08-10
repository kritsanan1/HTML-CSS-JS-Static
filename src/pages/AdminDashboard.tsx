
import { Session } from '@supabase/supabase-js'

interface AdminDashboardProps {
  session: Session | null
}

export default function AdminDashboard({ session }: AdminDashboardProps) {
  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-thai-blue mb-8">แดशบอร์ดผู้ดูแลระบบ</h1>
        <p className="text-gray-600">หน้านี้จะถูกพัฒนาในขั้นตอนต่อไป</p>
      </div>
    </div>
  )
}
