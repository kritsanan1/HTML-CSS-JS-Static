
import { Session } from '@supabase/supabase-js'

interface ContentPortalProps {
  session: Session | null
}

export default function ContentPortal({ session }: ContentPortalProps) {
  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-thai-blue mb-8">พอร์ทัลจัดการเนื้อหา</h1>
        <p className="text-gray-600">หน้านี้จะถูกพัฒนาในขั้นตอนต่อไป</p>
      </div>
    </div>
  )
}
