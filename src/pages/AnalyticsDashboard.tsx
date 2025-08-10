
import { Session } from '@supabase/supabase-js'
import { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'
import { TrendingUp, Users, FileText, Package, DollarSign } from 'lucide-react'
import { getDashboardStats, getAnalytics, getCurrentUser } from '../lib/database'

interface AnalyticsDashboardProps {
  session: Session | null
}

interface DashboardStats {
  totalArticles: number
  totalProducts: number
  totalUsers: number
  totalRevenue: number
}

export default function AnalyticsDashboard({ session }: AnalyticsDashboardProps) {
  const [stats, setStats] = useState<DashboardStats>({
    totalArticles: 0,
    totalProducts: 0,
    totalUsers: 0,
    totalRevenue: 0
  })
  const [analytics, setAnalytics] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const [dateRange, setDateRange] = useState('7days')

  useEffect(() => {
    loadData()
  }, [dateRange])

  const loadData = async () => {
    try {
      const currentUser = await getCurrentUser()
      setUser(currentUser)

      const [dashboardStats, analyticsData] = await Promise.all([
        getDashboardStats(),
        getAnalytics(getStartDate(), new Date().toISOString())
      ])

      setStats(dashboardStats)
      setAnalytics(processAnalyticsData(analyticsData))
    } catch (error) {
      console.error('Error loading analytics:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStartDate = () => {
    const date = new Date()
    switch (dateRange) {
      case '7days':
        date.setDate(date.getDate() - 7)
        break
      case '30days':
        date.setDate(date.getDate() - 30)
        break
      case '90days':
        date.setDate(date.getDate() - 90)
        break
      default:
        date.setDate(date.getDate() - 7)
    }
    return date.toISOString()
  }

  const processAnalyticsData = (data: any[]) => {
    // Group data by date
    const grouped = data.reduce((acc, item) => {
      const date = new Date(item.created_at).toLocaleDateString('th')
      if (!acc[date]) {
        acc[date] = { date, page_views: 0, article_reads: 0, product_views: 0 }
      }
      acc[date][item.event_type] = (acc[date][item.event_type] || 0) + 1
      return acc
    }, {})

    return Object.values(grouped)
  }

  const eventTypeData = analytics.reduce((acc, day: any) => {
    Object.keys(day).forEach(key => {
      if (key !== 'date') {
        acc[key] = (acc[key] || 0) + day[key]
      }
    })
    return acc
  }, {})

  const pieData = Object.entries(eventTypeData).map(([name, value]) => ({
    name: name.replace('_', ' ').toUpperCase(),
    value
  }))

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042']

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">กำลังโหลดข้อมูล...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-thai-blue">แดชบอร์ดการวิเคราะห์</h1>
          <div className="flex space-x-4">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2"
            >
              <option value="7days">7 วันที่ผ่านมา</option>
              <option value="30days">30 วันที่ผ่านมา</option>
              <option value="90days">90 วันที่ผ่านมา</option>
            </select>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-thai-blue/10 rounded-lg">
                <FileText className="w-6 h-6 text-thai-blue" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">บทความทั้งหมด</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalArticles}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-thai-emerald/10 rounded-lg">
                <Package className="w-6 h-6 text-thai-emerald" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">สินค้าทั้งหมด</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalProducts}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-thai-saffron/10 rounded-lg">
                <Users className="w-6 h-6 text-thai-saffron" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">ผู้ใช้ทั้งหมด</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalUsers}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-thai-gold/10 rounded-lg">
                <DollarSign className="w-6 h-6 text-thai-gold" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">รายได้รวม</p>
                <p className="text-2xl font-bold text-gray-900">฿{stats.totalRevenue.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Line Chart */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-4">กิจกรรมรายวัน</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={analytics}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="page_views" stroke="#241A6B" name="การเข้าชมหน้า" />
                <Line type="monotone" dataKey="article_reads" stroke="#50C878" name="การอ่านบทความ" />
                <Line type="monotone" dataKey="product_views" stroke="#FF8C00" name="การดูสินค้า" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Chart */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-4">ประเภทกิจกรรม</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">การเปรียบเทียบกิจกรรม</h3>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={analytics}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="page_views" fill="#241A6B" name="การเข้าชมหน้า" />
              <Bar dataKey="article_reads" fill="#50C878" name="การอ่านบทความ" />
              <Bar dataKey="product_views" fill="#FF8C00" name="การดูสินค้า" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
