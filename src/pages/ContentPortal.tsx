import { Session } from '@supabase/supabase-js'
import { useState, useEffect } from 'react'
import { FileText, Image, Package, Plus, Edit, Trash2, Zap, Crown } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { Article, Product, User, getArticles, getProducts, createArticle, createProduct, deleteArticle, deleteProduct, getCurrentUser } from '../lib/database'
import AIContentGenerator from '../components/AIContentGenerator' // Assuming this component exists

interface ContentPortalProps {
  session: Session | null
}

// Dummy function to check AI access based on subscription status
const hasAIAccess = (subscriptionStatus: string | null): boolean => {
  return subscriptionStatus === 'active' || subscriptionStatus === 'premium';
}

export default function ContentPortal({ session }: ContentPortalProps) {
  const [activeTab, setActiveTab] = useState<'articles' | 'products' | 'ai-tools'>('articles')
  const [articles, setArticles] = useState<Article[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [articleFormData, setArticleFormData] = useState({ title: '', content: '' })
  const [productFormData, setProductFormData] = useState({ name: '', description: '', price: 0, image_url: '' })


  useEffect(() => {
    if (session) {
      fetchContent()
      fetchUser()
    }
  }, [session])

  const fetchUser = async () => {
    try {
      const userData = await getCurrentUser()
      setUser(userData)
    } catch (error) {
      console.error('Error fetching user:', error)
    }
  }

  const fetchContent = async () => {
    try {
      const [articlesData, productsData] = await Promise.all([
        getArticles(session?.user.id),
        getProducts(session?.user.id)
      ])
      setArticles(articlesData || [])
      setProducts(productsData || [])
    } catch (error) {
      console.error('Error fetching content:', error)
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
        author_id: user?.id || '', // Use user?.id
        published: false
      })
      setShowCreateForm(false)
      setArticleFormData({ title: '', content: '' }) // Reset form data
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
        author_id: user?.id || '' // Use user?.id
      })
      setShowCreateForm(false)
      setProductFormData({ name: '', description: '', price: 0, image_url: '' }) // Reset form data
      loadData()
    } catch (error) {
      console.error('Error creating product:', error)
    }
  }

  const handleDeleteArticle = async (id: string) => {
    if (confirm('คุณแน่ใจหรือไม่ว่าต้องการลบบทความนี้?')) {
      try {
        await deleteArticle(id)
        setArticles(articles.filter(a => a.id !== id))
      } catch (error) {
        console.error('Error deleting article:', error)
        alert('เกิดข้อผิดพลาดในการลบบทความ')
      }
    }
  }

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('คุณแน่ใจหรือไม่ว่าต้องการลบสินค้านี้?')) return

    try {
      await deleteProduct(id)
      setProducts(products.filter(p => p.id !== id))
    } catch (error) {
      console.error('Error deleting product:', error)
      alert('เกิดข้อผิดพลาดในการลบสินค้า')
    }
  }

  const handleAIContentGenerated = (content: string, title?: string) => {
    setArticleFormData({
      title: title || '',
      content: content
    })
    setActiveTab('articles')
    setShowCreateForm(true)
  }

  // Function to reload data, ensuring user is available
  const loadData = async () => {
    const { data: { user: currentUser } } = await supabase.auth.getUser()
    if (currentUser) {
      setUser(currentUser)
      fetchContent() // Fetch content only if user exists
    } else {
      setUser(null)
      setArticles([])
      setProducts([])
      setLoading(false)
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
              onClick={() => {
                setArticleFormData({ title: '', content: '' })
                setShowCreateForm(true)
              }}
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
              onClick={() => {
                setProductFormData({ name: '', description: '', price: 0, image_url: '' })
                setShowCreateForm(true)
              }}
              className="btn-secondary w-full"
            >
              <Plus className="w-4 h-4 mr-2" />
              เพิ่มสินค้าใหม่
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg mb-6">
          <button
            onClick={() => setActiveTab('articles')}
            className={`flex-1 flex items-center justify-center py-2 px-4 rounded-md font-medium transition-colors ${
              activeTab === 'articles'
                ? 'bg-white text-thai-blue shadow-sm'
                : 'text-gray-600 hover:text-thai-blue'
            }`}
          >
            <FileText className="h-5 w-5 mr-2" />
            บทความ ({articles.length})
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`flex-1 flex items-center justify-center py-2 px-4 rounded-md font-medium transition-colors ${
              activeTab === 'products'
                ? 'bg-white text-thai-blue shadow-sm'
                : 'text-gray-600 hover:text-thai-blue'
            }`}
          >
            <Package className="h-5 w-5 mr-2" />
            สินค้า ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('ai-tools')}
            className={`flex-1 flex items-center justify-center py-2 px-4 rounded-md font-medium transition-colors ${
              activeTab === 'ai-tools'
                ? 'bg-white text-thai-blue shadow-sm'
                : 'text-gray-600 hover:text-thai-blue'
            }`}
          >
            <Zap className="h-5 w-5 mr-2" />
            เครื่องมือ AI
            {user && hasAIAccess(user.subscription_status) && (
              <Crown className="h-4 w-4 ml-1 text-thai-gold" />
            )}
          </button>
        </div>

        {/* Articles Tab */}
        {activeTab === 'articles' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-thai-blue">จัดการบทความ</h2>
              <button
                onClick={() => {
                  setArticleFormData({ title: '', content: '' })
                  setShowCreateForm(true)
                }}
                className="btn-primary flex items-center"
              >
                <Plus className="h-5 w-5 mr-2" />
                สร้างบทความใหม่
              </button>
            </div>

            {articles.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-600 mb-2">ยังไม่มีบทความ</h3>
                <p className="text-gray-500 mb-4">เริ่มต้นสร้างบทความแรกของคุณ</p>
                <button
                  onClick={() => {
                    setArticleFormData({ title: '', content: '' })
                    setShowCreateForm(true)
                  }}
                  className="btn-primary"
                >
                  สร้างบทความใหม่
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {articles.map((article) => (
                  <div key={article.id} className="card flex justify-between items-center">
                    <div>
                      <h3 className="font-semibold">{article.title}</h3>
                      <p className="text-sm text-gray-600">
                        {article.published ? 'เผยแพร่แล้ว' : 'ร่าง'} • {new Date(article.created_at!).toLocaleDateString('th')}
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => {
                          setArticleFormData({ title: article.title, content: article.content })
                          setShowCreateForm(true)
                        }}
                        className="text-thai-blue hover:bg-thai-blue/10 p-2 rounded"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => article.id && handleDeleteArticle(article.id)}
                        className="text-red-500 hover:bg-red-50 p-2 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-thai-blue">จัดการสินค้า</h2>
              <button
                onClick={() => {
                  setProductFormData({ name: '', description: '', price: 0, image_url: '' })
                  setShowCreateForm(true)
                }}
                className="btn-primary flex items-center"
              >
                <Plus className="h-5 w-5 mr-2" />
                เพิ่มสินค้าใหม่
              </button>
            </div>

            {products.length === 0 ? (
              <div className="text-center py-12">
                <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-600 mb-2">ยังไม่มีสินค้า</h3>
                <p className="text-gray-500 mb-4">เริ่มต้นสร้างสินค้าแรกของคุณ</p>
                <button
                  onClick={() => {
                    setProductFormData({ name: '', description: '', price: 0, image_url: '' })
                    setShowCreateForm(true)
                  }}
                  className="btn-primary"
                >
                  เพิ่มสินค้าใหม่
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <div key={product.id} className="card">
                    {product.image_url && (
                      <img
                        src={product.image_url}
                        alt={product.name}
                        className="w-full h-32 object-cover rounded-lg mb-3"
                      />
                    )}
                    <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-thai-gold font-bold">฿{product.price?.toLocaleString()}</span>
                      <span className="text-sm text-gray-500">คงเหลือ: {product.stock}</span>
                    </div>
                    <div className="flex space-x-2">
                      <button className="flex-1 btn-secondary text-sm">
                        <Edit className="h-4 w-4 mr-1" />
                        แก้ไข
                      </button>
                      <button
                        onClick={() => product.id && handleDeleteProduct(product.id)}
                        className="flex-1 bg-thai-red text-white px-3 py-2 rounded-lg text-sm hover:bg-red-600 transition-colors flex items-center justify-center"
                      >
                        <Trash2 className="h-4 w-4 mr-1" />
                        ลบ
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* AI Tools Tab */}
        {activeTab === 'ai-tools' && (
          <div>
            {user && hasAIAccess(user.subscription_status) ? (
              <AIContentGenerator onContentGenerated={handleAIContentGenerated} />
            ) : (
              <div className="text-center py-12">
                <Zap className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-600 mb-2">เครื่องมือ AI</h3>
                <p className="text-gray-500 mb-4">
                  อัปเกรดเป็นแผนพรีเมียมเพื่อใช้เครื่องมือ AI สำหรับสร้างเนื้อหา
                </p>
                <div className="max-w-md mx-auto mb-6">
                  <div className="bg-thai-gold/10 border border-thai-gold/20 rounded-lg p-4">
                    <h4 className="font-semibold text-thai-blue mb-2">ฟีเจอร์ AI ที่คุณจะได้รับ:</h4>
                    <ul className="text-sm text-gray-600 space-y-1 text-left">
                      <li>• สร้างบทความด้วย AI</li>
                      <li>• สร้างคำอธิบายสินค้า</li>
                      <li>• วิเคราะห์แนวโน้มและทำนายผล</li>
                      <li>• เครื่องมือ SEO อัจฉริยะ</li>
                    </ul>
                  </div>
                </div>
                <a href="/payments" className="btn-primary">
                  <Crown className="h-5 w-5 mr-2" />
                  อัปเกรดแผน
                </a>
              </div>
            )}
          </div>
        )}


        {/* Article Form Modal */}
        {showCreateForm && activeTab === 'articles' && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-2xl">
              <h3 className="text-xl font-bold mb-4">{articleFormData.title ? 'แก้ไขบทความ' : 'สร้างบทความใหม่'}</h3>
              <form onSubmit={handleCreateArticle} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">หัวข้อ</label>
                  <input
                    name="title"
                    type="text"
                    required
                    value={articleFormData.title}
                    onChange={(e) => setArticleFormData({ ...articleFormData, title: e.target.value })}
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
                    value={articleFormData.content}
                    onChange={(e) => setArticleFormData({ ...articleFormData, content: e.target.value })}
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                    placeholder="เนื้อหาบทความ..."
                  />
                </div>
                <div className="flex space-x-4">
                  <button type="submit" className="btn-primary">
                    {articleFormData.title ? 'บันทึก' : 'สร้างบทความ'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowCreateForm(false)
                      setArticleFormData({ title: '', content: '' }) // Reset form data
                    }}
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
        {showCreateForm && activeTab === 'products' && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-2xl">
              <h3 className="text-xl font-bold mb-4">{productFormData.name ? 'แก้ไขสินค้า' : 'เพิ่มสินค้าใหม่'}</h3>
              <form onSubmit={handleCreateProduct} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">ชื่อสินค้า</label>
                  <input
                    name="name"
                    type="text"
                    required
                    value={productFormData.name}
                    onChange={(e) => setProductFormData({ ...productFormData, name: e.target.value })}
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
                    value={productFormData.description}
                    onChange={(e) => setProductFormData({ ...productFormData, description: e.target.value })}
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
                    value={productFormData.price}
                    onChange={(e) => setProductFormData({ ...productFormData, price: parseFloat(e.target.value) })}
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">URL รูปภาพ (ไม่บังคับ)</label>
                  <input
                    name="image_url"
                    type="url"
                    value={productFormData.image_url}
                    onChange={(e) => setProductFormData({ ...productFormData, image_url: e.target.value })}
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
                <div className="flex space-x-4">
                  <button type="submit" className="btn-primary">
                    {productFormData.name ? 'บันทึก' : 'เพิ่มสินค้า'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowCreateForm(false)
                      setProductFormData({ name: '', description: '', price: 0, image_url: '' }) // Reset form data
                    }}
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