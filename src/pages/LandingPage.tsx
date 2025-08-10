
import { Link } from 'react-router-dom'
import { Zap, Shield, BarChart3, Sparkles } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-thai-blue mb-6">
            ระบบจัดการเนื้อหา
            <span className="text-thai-gold"> Ayrshaer CMS</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            แพลตฟอร์มจัดการเนื้อหาที่ทรงพลัง พร้อมระบบชำระเงิน การวิเคราะห์ข้อมูล และเทคโนโลยี AI 
            สำหรับธุรกิจและผู้สร้างเนื้อหาในประเทศไทย
          </p>
          <div className="space-x-4">
            <Link to="/register" className="btn-primary text-lg px-8 py-3">
              เริ่มต้นใช้งาน
            </Link>
            <Link to="/demo" className="btn-secondary text-lg px-8 py-3">
              ดูตัวอย่าง
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-thai-blue mb-12">
            ฟีเจอร์หลักของเรา
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="card text-center">
              <div className="w-16 h-16 bg-thai-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-thai-gold" />
              </div>
              <h3 className="text-xl font-semibold text-thai-blue mb-2">จัดการเนื้อหา</h3>
              <p className="text-gray-600">
                สร้าง แก้ไข และจัดระเบียบบทความ รูปภาพ และสินค้าได้อย่างง่ายดาย
              </p>
            </div>

            <div className="card text-center">
              <div className="w-16 h-16 bg-thai-emerald/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-thai-emerald" />
              </div>
              <h3 className="text-xl font-semibold text-thai-blue mb-2">ระบบชำระเงิน</h3>
              <p className="text-gray-600">
                รองรับการชำระเงินและการสมัครสมาชิกแบบครบวงจร
              </p>
            </div>

            <div className="card text-center">
              <div className="w-16 h-16 bg-thai-red/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="w-8 h-8 text-thai-red" />
              </div>
              <h3 className="text-xl font-semibold text-thai-blue mb-2">การวิเคราะห์ข้อมูล</h3>
              <p className="text-gray-600">
                แดชบอร์ดการวิเคราะห์ที่ทรงพลัง พร้อมการปรับแต่งด้วย AI
              </p>
            </div>

            <div className="card text-center">
              <div className="w-16 h-16 bg-thai-saffron/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-thai-saffron" />
              </div>
              <h3 className="text-xl font-semibold text-thai-blue mb-2">เครื่องมือ AI</h3>
              <p className="text-gray-600">
                สร้างเนื้อหาด้วย AI และการวิเคราะห์เชิงทำนาย
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-thai-blue to-thai-gold text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            พร้อมเริ่มต้นแล้วหรือยัง?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            เข้าร่วมกับผู้สร้างเนื้อหาหลายพันคนที่เลือกใช้ Ayrshaer CMS
          </p>
          <Link to="/register" className="bg-white text-thai-blue px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
            เริ่มต้นฟรี
          </Link>
        </div>
      </section>
    </div>
  )
}
