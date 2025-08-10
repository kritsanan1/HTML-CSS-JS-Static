
import { Session } from '@supabase/supabase-js'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { LogOut, Menu, X } from 'lucide-react'
import { useState } from 'react'

interface NavbarProps {
  session: Session | null
}

export default function Navbar({ session }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)

  const handleSignOut = async () => {
    await supabase.auth.signOut()
  }

  return (
    <nav className="bg-white shadow-lg border-b border-thai-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-thai-gold rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <span className="text-xl font-bold text-thai-blue">Ayrshaer CMS</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {session ? (
              <>
                <Link to="/dashboard" className="text-gray-700 hover:text-thai-blue px-3 py-2 rounded-md text-sm font-medium">
                  แดชบอร์ด
                </Link>
                <Link to="/content" className="text-gray-700 hover:text-thai-blue px-3 py-2 rounded-md text-sm font-medium">
                  จัดการเนื้อหา
                </Link>
                <Link to="/analytics" className="text-gray-700 hover:text-thai-blue px-3 py-2 rounded-md text-sm font-medium">
                  การวิเคราะห์
                </Link>
                <button
                  onClick={handleSignOut}
                  className="flex items-center space-x-1 text-gray-700 hover:text-thai-red px-3 py-2 rounded-md text-sm font-medium"
                >
                  <LogOut size={16} />
                  <span>ออกจากระบบ</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-700 hover:text-thai-blue px-3 py-2 rounded-md text-sm font-medium">
                  เข้าสู่ระบบ
                </Link>
                <Link to="/register" className="btn-primary">
                  สมัครสมาชิก
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-thai-blue"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-200">
            {session ? (
              <>
                <Link to="/dashboard" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-thai-blue hover:bg-gray-50">
                  แดชบอร์ด
                </Link>
                <Link to="/content" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-thai-blue hover:bg-gray-50">
                  จัดการเนื้อหา
                </Link>
                <Link to="/analytics" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-thai-blue hover:bg-gray-50">
                  การวิเคราะห์
                </Link>
                <button
                  onClick={handleSignOut}
                  className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-thai-red hover:bg-gray-50"
                >
                  ออกจากระบบ
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-thai-blue hover:bg-gray-50">
                  เข้าสู่ระบบ
                </Link>
                <Link to="/register" className="block px-3 py-2 rounded-md text-base font-medium bg-thai-gold text-white hover:bg-thai-saffron">
                  สมัครสมาชิก
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
