
import { Session } from '@supabase/supabase-js'

interface UserDashboardProps {
  session: Session | null
}

export default function UserDashboard({ session }: UserDashboardProps) {
  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-thai-blue mb-4">กรุณาเข้าสู่ระบบ</h2>
          <p className="text-gray-600">คุณต้องเข้าสู่ระบบเพื่อเข้าถึงแดชบอร์ด</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-thai-blue mb-8">แดชบอร์ดผู้ใช้</h1>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="card">
            <h3 className="text-xl font-semibold mb-2">เนื้อหาล่าสุด</h3>
            <p className="text-gray-600">จัดการบทความและเนื้อหาของคุณ</p>
          </div>
          <div className="card">
            <h3 className="text-xl font-semibold mb-2">สถิติการใช้งาน</h3>
            <p className="text-gray-600">ดูสถิติการเข้าชมและการใช้งาน</p>
          </div>
          <div className="card">
            <h3 className="text-xl font-semibold mb-2">การสมัครสมาชิก</h3>
            <p className="text-gray-600">จัดการแผนการสมัครสมาชิกของคุณ</p>
          </div>
        </div>
      </div>
    </div>
  )
}
