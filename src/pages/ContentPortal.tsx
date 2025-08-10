import { Session } from '@supabase/supabase-js'
import { useState, useEffect } from 'react'
import { FileText, Image, Package, Plus, Edit, Trash2 } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { Article, Product, getArticles, getProducts, createArticle, createProduct, deleteArticle, deleteProduct } from '../lib/database'

interface ContentPortalProps {
  session: Session | null
}

export default function ContentPortal({ session }: ContentPortalProps) {
  const [articles, setArticles] = useState<Article[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [showArticleForm, setShowArticleForm] = useState(false)
  const [showProductForm, setShowProductForm] = useState(false)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)

      if (user) {
        const [articlesData, productsData] = await Promise.all([
          getArticles(user.id),
          getProducts(user.id)
        ])
        setArticles(articlesData)
        setProducts(productsData)
      }
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateArticle = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    try {
      await createArticle({
        title: formData.get('title') as string,
        content: formData.get('content') as string,
        author_id: user.id,
        published: false
      })
      setShowArticleForm(false)
      loadData()
    } catch (error) {
      console.error('Error creating article:', error)
    }
  }

  const handleCreateProduct = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    try {
      await createProduct({
        name: formData.get('name') as string,
        description: formData.get('description') as string,
        price: parseFloat(formData.get('price') as string),
        image_url: formData.get('image_url') as string || '',
        author_id: user.id
      })
      setShowProductForm(false)
      loadData()
    } catch (error) {
      console.error('Error creating product:', error)
    }
  }

  const handleDeleteArticle = async (id: string) => {
    if (confirm('คุณต้องการลบบทความนี้หรือไม่?')) {
      try {
        await deleteArticle(id)
        loadData()
      } catch (error) {
        console.error('Error deleting article:', error)
      }
    }
  }

  const handleDeleteProduct = async (id: string) => {
    if (confirm('คุณต้องการลบสินค้านี้หรือไม่?')) {
      try {
        await deleteProduct(id)
        loadData()
      } catch (error) {
        console.error('Error deleting product:', error)
      }
    }
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">กำลังโหลด...</div>
    </div>
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-thai-blue mb-8">
          พอร์ทัลจัดการเนื้อหา
        </h1>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center mb-4">
              <FileText className="w-6 h-6 text-thai-blue mr-2" />
              <h2 className="text-xl font-semibold">บทความ ({articles.length})</h2>
            </div>
            <p className="text-gray-600 mb-4">
              สร้างและจัดการบทความ
            </p>
            <button 
              onClick={() => setShowArticleForm(true)}
              className="btn-primary w-full"
            >
              <Plus className="w-4 h-4 mr-2" />
              สร้างบทความใหม่
            </button>
          </div>

          <div className="card">
            <div className="flex items-center mb-4">
              <Image className="w-6 h-6 text-thai-emerald mr-2" />
              <h2 className="text-xl font-semibold">รูปภาพ</h2>
            </div>
            <p className="text-gray-600 mb-4">
              อัปโหลดและจัดการรูปภาพ
            </p>
            <button className="btn-secondary w-full">
              <Plus className="w-4 h-4 mr-2" />
              อัปโหลดรูปภาพ
            </button>
          </div>

          <div className="card">
            <div className="flex items-center mb-4">
              <Package className="w-6 h-6 text-thai-saffron mr-2" />
              <h2 className="text-xl font-semibold">สินค้า ({products.length})</h2>
            </div>
            <p className="text-gray-600 mb-4">
              เพิ่มและจัดการสินค้า
            </p>
            <button 
              onClick={() => setShowProductForm(true)}
              className="btn-secondary w-full"
            >
              <Plus className="w-4 h-4 mr-2" />
              เพิ่มสินค้าใหม่
            </button>
          </div>
        </div>

        {/* Articles List */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-thai-blue mb-4">บทความของฉัน</h2>
          <div className="grid gap-4">
            {articles.map((article) => (
              <div key={article.id} className="card flex justify-between items-center">
                <div>
                  <h3 className="font-semibold">{article.title}</h3>
                  <p className="text-sm text-gray-600">
                    {article.published ? 'เผยแพร่แล้ว' : 'ร่าง'} • {new Date(article.created_at!).toLocaleDateString('th')}
                  </p>
                </div>
                <div className="flex space-x-2">
                  <button className="text-thai-blue hover:bg-thai-blue/10 p-2 rounded">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleDeleteArticle(article.id!)}
                    className="text-red-500 hover:bg-red-50 p-2 rounded"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Products List */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-thai-blue mb-4">สินค้าของฉัน</h2>
          <div className="grid gap-4">
            {products.map((product) => (
              <div key={product.id} className="card flex justify-between items-center">
                <div>
                  <h3 className="font-semibold">{product.name}</h3>
                  <p className="text-sm text-gray-600">
                    ฿{product.price.toLocaleString()} • {new Date(product.created_at!).toLocaleDateString('th')}
                  </p>
                </div>
                <div className="flex space-x-2">
                  <button className="text-thai-blue hover:bg-thai-blue/10 p-2 rounded">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleDeleteProduct(product.id!)}
                    className="text-red-500 hover:bg-red-50 p-2 rounded"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Article Form Modal */}
        {showArticleForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-2xl">
              <h3 className="text-xl font-bold mb-4">สร้างบทความใหม่</h3>
              <form onSubmit={handleCreateArticle} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">หัวข้อ</label>
                  <input
                    name="title"
                    type="text"
                    required
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                    placeholder="หัวข้อบทความ"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">เนื้อหา</label>
                  <textarea
                    name="content"
                    required
                    rows={8}
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                    placeholder="เนื้อหาบทความ..."
                  />
                </div>
                <div className="flex space-x-4">
                  <button type="submit" className="btn-primary">
                    สร้างบทความ
                  </button>
                  <button 
                    type="button"
                    onClick={() => setShowArticleForm(false)}
                    className="btn-secondary"
                  >
                    ยกเลิก
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Product Form Modal */}
        {showProductForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-2xl">
              <h3 className="text-xl font-bold mb-4">เพิ่มสินค้าใหม่</h3>
              <form onSubmit={handleCreateProduct} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">ชื่อสินค้า</label>
                  <input
                    name="name"
                    type="text"
                    required
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                    placeholder="ชื่อสินค้า"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">รายละเอียด</label>
                  <textarea
                    name="description"
                    required
                    rows={4}
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                    placeholder="รายละเอียดสินค้า..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">ราคา (บาท)</label>
                  <input
                    name="price"
                    type="number"
                    step="0.01"
                    required
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">URL รูปภาพ (ไม่บังคับ)</label>
                  <input
                    name="image_url"
                    type="url"
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
                <div className="flex space-x-4">
                  <button type="submit" className="btn-primary">
                    เพิ่มสินค้า
                  </button>
                  <button 
                    type="button"
                    onClick={() => setShowProductForm(false)}
                    className="btn-secondary"
                  >
                    ยกเลิก
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}