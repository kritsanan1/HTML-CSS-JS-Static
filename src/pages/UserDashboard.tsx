
import { Session } from '@supabase/supabase-js'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FileText, Package, BarChart3, CreditCard, Zap, Crown } from 'lucide-react'
import { getCurrentUser, getDashboardStats, User } from '../lib/database'

interface UserDashboardProps {
  session: Session | null
}

export default function UserDashboard({ session }: UserDashboardProps) {
  const [user, setUser] = useState<User | null>(null)
  const [stats, setStats] = useState({
    totalArticles: 0,
    totalProducts: 0,
    totalUsers: 0,
    totalRevenue: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUserData = async () => {
      if (!session) return
      
      try {
        const [userData, statsData] = await Promise.all([
          getCurrentUser(),
          getDashboardStats()
        ])
        setUser(userData)
        setStats(statsData)
      } catch (error) {
        console.error('Error fetching user data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchUserData()
  }, [session])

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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-thai-gold"></div>
      </div>
    )
  }

  const subscriptionFeatures = {
    free: ['สร้างบทความได้ 5 ชิ้น', 'สถิติพื้นฐาน', 'การสนับสนุนพื้นฐาน'],
    premium: ['สร้างบทความไม่จำกัด', 'เครื่องมือ AI', 'สถิติขั้นสูง', 'การสนับสนุนลำดับความสำคัญ'],
    enterprise: ['ฟีเจอร์ทั้งหมด', 'การวิเคราะห์ขั้นสูง', 'การสนับสนุนเฉพาะบุคคล', 'API Access']
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-thai-blue mb-2">
              สวัสดี, {user?.full_name || 'ผู้ใช้'}!
            </h1>
            <p className="text-gray-600 flex items-center">
              สถานะ: {user?.subscription_status === 'free' && 'ฟรี'}
              {user?.subscription_status === 'premium' && 'พรีเมียม'}
              {user?.subscription_status === 'enterprise' && 'เอนเตอร์ไพรส์'}
              {user?.subscription_status !== 'free' && <Crown className="ml-2 h-5 w-5 text-thai-gold" />}
            </p>
          </div>
          {user?.role === 'admin' && (
            <Link to="/admin" className="btn-secondary">
              แดชบอร์ดผู้ดูแลระบบ
            </Link>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Link to="/content" className="card hover:shadow-lg transition-shadow">
            <div className="flex items-center">
              <FileText className="h-8 w-8 text-thai-blue mr-3" />
              <div>
                <h3 className="text-lg font-semibold">จัดการเนื้อหา</h3>
                <p className="text-sm text-gray-600">สร้างและแก้ไขบทความ</p>
              </div>
            </div>
          </Link>

          <Link to="/content" className="card hover:shadow-lg transition-shadow">
            <div className="flex items-center">
              <Package className="h-8 w-8 text-thai-emerald mr-3" />
              <div>
                <h3 className="text-lg font-semibold">สินค้า</h3>
                <p className="text-sm text-gray-600">จัดการสินค้าของคุณ</p>
              </div>
            </div>
          </Link>

          <Link to="/analytics" className="card hover:shadow-lg transition-shadow">
            <div className="flex items-center">
              <BarChart3 className="h-8 w-8 text-thai-saffron mr-3" />
              <div>
                <h3 className="text-lg font-semibold">สถิติ</h3>
                <p className="text-sm text-gray-600">ดูประสิทธิภาพของคุณ</p>
              </div>
            </div>
          </Link>

          <Link to="/payments" className="card hover:shadow-lg transition-shadow">
            <div className="flex items-center">
              <CreditCard className="h-8 w-8 text-thai-red mr-3" />
              <div>
                <h3 className="text-lg font-semibold">การเงิน</h3>
                <p className="text-sm text-gray-600">ประวัติการชำระเงิน</p>
              </div>
            </div>
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Subscription Status Card */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">แผนการใช้งาน</h3>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                user?.subscription_status === 'free' ? 'bg-gray-100 text-gray-600' :
                user?.subscription_status === 'premium' ? 'bg-thai-gold/20 text-thai-saffron' :
                'bg-thai-blue/20 text-thai-blue'
              }`}>
                {user?.subscription_status === 'free' && 'ฟรี'}
                {user?.subscription_status === 'premium' && 'พรีเมียม'}
                {user?.subscription_status === 'enterprise' && 'เอนเตอร์ไพรส์'}
              </span>
            </div>
            <ul className="space-y-2 mb-4">
              {subscriptionFeatures[user?.subscription_status || 'free'].map((feature, index) => (
                <li key={index} className="flex items-center text-sm text-gray-600">
                  <div className="w-2 h-2 bg-thai-gold rounded-full mr-2"></div>
                  {feature}
                </li>
              ))}
            </ul>
            {user?.subscription_status === 'free' && (
              <Link to="/payments" className="btn-primary w-full text-center">
                <Zap className="h-4 w-4 mr-2 inline" />
                อัปเกรดแผน
              </Link>
            )}
          </div>

          {/* Content Summary */}
          <div className="card">
            <h3 className="text-xl font-semibold mb-4">สรุปเนื้อหา</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">บทความทั้งหมด</span>
                <span className="font-semibold text-thai-blue">{stats.totalArticles}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">สินค้าทั้งหมด</span>
                <span className="font-semibold text-thai-emerald">{stats.totalProducts}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">รายได้รวม</span>
                <span className="font-semibold text-thai-gold">฿{stats.totalRevenue.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* AI Tools (Premium/Enterprise only) */}
          <div className="card">
            <h3 className="text-xl font-semibold mb-4 flex items-center">
              <Zap className="h-5 w-5 mr-2 text-thai-gold" />
              เครื่องมือ AI
            </h3>
            {user?.subscription_status === 'free' ? (
              <div>
                <p className="text-gray-600 text-sm mb-4">
                  อัปเกรดเป็นพรีเมียมเพื่อใช้เครื่องมือ AI
                </p>
                <Link to="/payments" className="btn-primary w-full text-center">
                  อัปเกรด
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                <button className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="font-medium text-sm">สร้างเนื้อหาด้วย AI</div>
                  <div className="text-xs text-gray-600">ใช้ AI ช่วยสร้างบทความ</div>
                </button>
                <button className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="font-medium text-sm">วิเคราะห์แนวโน้ม</div>
                  <div className="text-xs text-gray-600">ทำนายผลการตลาด</div>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
