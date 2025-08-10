
import { Session } from '@supabase/supabase-js'

interface AnalyticsDashboardProps {
  session: Session | null
}

export default function AnalyticsDashboard({ session }: AnalyticsDashboardProps) {
  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-thai-blue mb-8">แดชบอร์ดการวิเคราะห์</h1>
        <p className="text-gray-600">หน้านี้จะถูกพัฒนาในขั้นตอนต่อไป</p>
      </div>
    </div>
  )
}
