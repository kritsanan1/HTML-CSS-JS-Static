import { Session } from '@supabase/supabase-js'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { 
  Users, FileText, Package, CreditCard, BarChart3, Settings, 
  Shield, Zap, Crown, AlertTriangle 
} from 'lucide-react'
import { 
  getCurrentUser, 
  getAllUsers, 
  getDashboardStats, 
  updateUserRole,
  User 
} from '../lib/database'

interface AdminDashboardProps {
  session: Session | null
}

export default function AdminDashboard({ session }: AdminDashboardProps) {
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [users, setUsers] = useState<User[]>([])
  const [stats, setStats] = useState({
    totalArticles: 0,
    totalProducts: 0,
    totalUsers: 0,
    totalRevenue: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchAdminData = async () => {
      if (!session) return

      try {
        const [userData, usersData, statsData] = await Promise.all([
          getCurrentUser(),
          getAllUsers(),
          getDashboardStats()
        ])

        setCurrentUser(userData)
        if (userData?.role !== 'admin') {
          // Redirect non-admin users
          window.location.href = '/dashboard'
          return
        }

        setUsers(usersData || [])
        setStats(statsData)
      } catch (error) {
        console.error('Error fetching admin data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAdminData()
  }, [session])

  const handleRoleUpdate = async (userId: string, newRole: 'user' | 'admin') => {
    try {
      await updateUserRole(userId, newRole)
      setUsers(users.map(user => 
        user.id === userId ? { ...user, role: newRole } : user
      ))
    } catch (error) {
      console.error('Error updating user role:', error)
      alert('เกิดข้อผิดพลาดในการอัปเดตสิทธิ์ผู้ใช้')
    }
  }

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

  if (currentUser?.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="h-16 w-16 text-thai-red mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-thai-blue mb-4">ไม่มีสิทธิ์เข้าถึง</h2>
          <p className="text-gray-600 mb-4">คุณต้องเป็นผู้ดูแลระบบเพื่อเข้าถึงหน้านี้</p>
          <Link to="/dashboard" className="btn-primary">กลับไปแดชบอร์ด</Link>
        </div>
      </div>
    )
  }

  const subscriptionCounts = {
    free: users.filter(u => u.subscription_status === 'free').length,
    premium: users.filter(u => u.subscription_status === 'premium').length,
    enterprise: users.filter(u => u.subscription_status === 'enterprise').length
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-thai-blue mb-2">
              แดชบอร์ดผู้ดูแลระบบ
            </h1>
            <p className="text-gray-600">จัดการระบบและผู้ใช้ทั้งหมด</p>
          </div>
          <Link to="/dashboard" className="btn-secondary">
            แดชบอร์ดผู้ใช้
          </Link>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-thai-blue mr-3" />
              <div>
                <p className="text-sm text-gray-600">ผู้ใช้ทั้งหมด</p>
                <p className="text-2xl font-bold text-thai-blue">{stats.totalUsers}</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <FileText className="h-8 w-8 text-thai-emerald mr-3" />
              <div>
                <p className="text-sm text-gray-600">บทความทั้งหมด</p>
                <p className="text-2xl font-bold text-thai-emerald">{stats.totalArticles}</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <Package className="h-8 w-8 text-thai-saffron mr-3" />
              <div>
                <p className="text-sm text-gray-600">สินค้าทั้งหมด</p>
                <p className="text-2xl font-bold text-thai-saffron">{stats.totalProducts}</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <CreditCard className="h-8 w-8 text-thai-gold mr-3" />
              <div>
                <p className="text-sm text-gray-600">รายได้รวม</p>
                <p className="text-2xl font-bold text-thai-gold">฿{stats.totalRevenue.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Link to="/content" className="card hover:shadow-lg transition-shadow">
            <div className="flex items-center mb-3">
              <FileText className="h-6 w-6 text-thai-blue mr-3" />
              <h3 className="text-lg font-semibold">จัดการเนื้อหา</h3>
            </div>
            <p className="text-gray-600 text-sm">ดูและจัดการเนื้อหาทั้งหมด</p>
          </Link>

          <Link to="/analytics" className="card hover:shadow-lg transition-shadow">
            <div className="flex items-center mb-3">
              <BarChart3 className="h-6 w-6 text-thai-saffron mr-3" />
              <h3 className="text-lg font-semibold">รายงานขั้นสูง</h3>
            </div>
            <p className="text-gray-600 text-sm">วิเคราะห์และรายงานโดยละเอียด</p>
          </Link>

          <Link to="/payments" className="card hover:shadow-lg transition-shadow">
            <div className="flex items-center mb-3">
              <CreditCard className="h-6 w-6 text-thai-emerald mr-3" />
              <h3 className="text-lg font-semibold">จัดการการเงิน</h3>
            </div>
            <p className="text-gray-600 text-sm">ดูและจัดการรายการชำระเงิน</p>
          </Link>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* User Management */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold flex items-center">
                <Users className="h-5 w-5 mr-2" />
                จัดการผู้ใช้
              </h3>
              <div className="text-sm text-gray-600">
                {users.length} ผู้ใช้
              </div>
            </div>

            <div className="space-y-3 max-h-96 overflow-y-auto">
              {users.slice(0, 10).map((user) => (
                <div key={user.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-thai-blue/10 rounded-full flex items-center justify-center mr-3">
                      <Users className="h-5 w-5 text-thai-blue" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{user.full_name || user.email}</p>
                      <p className="text-xs text-gray-600 flex items-center">
                        {user.subscription_status === 'premium' && <Crown className="h-3 w-3 mr-1 text-thai-gold" />}
                        {user.subscription_status === 'enterprise' && <Crown className="h-3 w-3 mr-1 text-thai-blue" />}
                        {user.subscription_status}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      user.role === 'admin' 
                        ? 'bg-thai-red/10 text-thai-red' 
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      {user.role === 'admin' ? 'ผู้ดูแล' : 'ผู้ใช้'}
                    </span>
                    <select
                      value={user.role}
                      onChange={(e) => handleRoleUpdate(user.id, e.target.value as 'user' | 'admin')}
                      className="text-xs border border-gray-300 rounded px-2 py-1"
                    >
                      <option value="user">ผู้ใช้</option>
                      <option value="admin">ผู้ดูแล</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>

            {users.length > 10 && (
              <div className="mt-4 text-center">
                <button className="text-thai-blue text-sm hover:underline">
                  ดูผู้ใช้ทั้งหมด ({users.length})
                </button>
              </div>
            )}
          </div>

          {/* Subscription Overview */}
          <div className="card">
            <h3 className="text-xl font-semibold mb-4 flex items-center">
              <Crown className="h-5 w-5 mr-2 text-thai-gold" />
              สรุปการสมัครสมาชิก
            </h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-gray-400 rounded-full mr-3"></div>
                  <span className="font-medium">ฟรี</span>
                </div>
                <span className="font-bold text-lg">{subscriptionCounts.free}</span>
              </div>

              <div className="flex items-center justify-between p-3 bg-thai-gold/10 rounded-lg">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-thai-gold rounded-full mr-3"></div>
                  <span className="font-medium">พรีเมียม</span>
                </div>
                <span className="font-bold text-lg text-thai-gold">{subscriptionCounts.premium}</span>
              </div>

              <div className="flex items-center justify-between p-3 bg-thai-blue/10 rounded-lg">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-thai-blue rounded-full mr-3"></div>
                  <span className="font-medium">เอนเตอร์ไพรส์</span>
                </div>
                <span className="font-bold text-lg text-thai-blue">{subscriptionCounts.enterprise}</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-200">
              <div className="flex justify-between items-center text-sm text-gray-600 mb-2">
                <span>อัตราการแปลง</span>
                <span>
                  {stats.totalUsers === 0 ? '0.0' : ((subscriptionCounts.premium + subscriptionCounts.enterprise) / stats.totalUsers * 100).toFixed(1)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-thai-gold h-2 rounded-full transition-all duration-300"
                  style={{ 
                    width: stats.totalUsers === 0 ? '0%' : `${(subscriptionCounts.premium + subscriptionCounts.enterprise) / stats.totalUsers * 100}%` 
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}