
import { useState } from 'react'
import { Zap, Loader2, Lightbulb, Copy, Download } from 'lucide-react'
import { 
  generateContent, 
  getPredictiveAnalytics, 
  ContentGenerationRequest, 
  ContentGenerationResponse,
  PredictiveAnalytics
} from '../lib/ai-service'

interface AIContentGeneratorProps {
  onContentGenerated?: (content: string, title?: string) => void
}

export default function AIContentGenerator({ onContentGenerated }: AIContentGeneratorProps) {
  const [request, setRequest] = useState<ContentGenerationRequest>({
    type: 'article',
    topic: '',
    tone: 'professional',
    length: 'medium',
    language: 'thai'
  })
  
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<ContentGenerationResponse | null>(null)
  const [analytics, setAnalytics] = useState<PredictiveAnalytics | null>(null)
  const [activeTab, setActiveTab] = useState<'generate' | 'analyze'>('generate')

  const handleGenerate = async () => {
    if (!request.topic.trim()) {
      alert('กรุณาใส่หัวข้อที่ต้องการสร้างเนื้อหา')
      return
    }

    setLoading(true)
    try {
      const response = await generateContent(request)
      setResult(response)
      
      if (onContentGenerated) {
        onContentGenerated(response.content, response.title)
      }
    } catch (error) {
      console.error('Error generating content:', error)
      alert('เกิดข้อผิดพลาดในการสร้างเนื้อหา')
    } finally {
      setLoading(false)
    }
  }

  const handleAnalyze = async () => {
    if (!request.topic.trim()) {
      alert('กรุณาใส่หัวข้อที่ต้องการวิเคราะห์')
      return
    }

    setLoading(true)
    try {
      const analyticsData = await getPredictiveAnalytics(request.topic)
      setAnalytics(analyticsData)
    } catch (error) {
      console.error('Error getting analytics:', error)
      alert('เกิดข้อผิดพลาดในการวิเคราะห์')
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    alert('คัดลอกเนื้อหาแล้ว')
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100">
      <div className="flex items-center mb-6">
        <Zap className="h-6 w-6 text-thai-gold mr-3" />
        <h3 className="text-xl font-semibold">เครื่องมือ AI สำหรับสร้างเนื้อหา</h3>
      </div>

      {/* Tabs */}
      <div className="flex mb-6 border-b">
        <button
          onClick={() => setActiveTab('generate')}
          className={`px-4 py-2 font-medium transition-colors ${
            activeTab === 'generate'
              ? 'text-thai-blue border-b-2 border-thai-blue'
              : 'text-gray-600 hover:text-thai-blue'
          }`}
        >
          สร้างเนื้อหา
        </button>
        <button
          onClick={() => setActiveTab('analyze')}
          className={`px-4 py-2 font-medium transition-colors ${
            activeTab === 'analyze'
              ? 'text-thai-blue border-b-2 border-thai-blue'
              : 'text-gray-600 hover:text-thai-blue'
          }`}
        >
          วิเคราะห์แนวโน้ม
        </button>
      </div>

      {/* Content Generation Tab */}
      {activeTab === 'generate' && (
        <div className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                ประเภทเนื้อหา
              </label>
              <select
                value={request.type}
                onChange={(e) => setRequest({ ...request, type: e.target.value as any })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
              >
                <option value="article">บทความ</option>
                <option value="product_description">คำอธิบายสินค้า</option>
                <option value="social_media">โซเชียลมีเดีย</option>
                <option value="email">อีเมล์</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                โทนการเขียน
              </label>
              <select
                value={request.tone}
                onChange={(e) => setRequest({ ...request, tone: e.target.value as any })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
              >
                <option value="professional">เป็นทางการ</option>
                <option value="casual">ไม่เป็นทางการ</option>
                <option value="friendly">เป็นมิตร</option>
                <option value="formal">สุภาพ</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                ความยาว
              </label>
              <select
                value={request.length}
                onChange={(e) => setRequest({ ...request, length: e.target.value as any })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
              >
                <option value="short">สั้น</option>
                <option value="medium">ปานกลาง</option>
                <option value="long">ยาว</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                ภาษา
              </label>
              <select
                value={request.language}
                onChange={(e) => setRequest({ ...request, language: e.target.value as any })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
              >
                <option value="thai">ไทย</option>
                <option value="english">อังกฤษ</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              หัวข้อหรือคำสำคัญ
            </label>
            <input
              type="text"
              value={request.topic}
              onChange={(e) => setRequest({ ...request, topic: e.target.value })}
              placeholder="ใส่หัวข้อที่ต้องการสร้างเนื้อหา เช่น การตลาดออนไลน์, เทคโนโลยี AI"
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              คำสำคัญเพิ่มเติม (ไม่บังคับ)
            </label>
            <input
              type="text"
              value={request.keywords?.join(', ') || ''}
              onChange={(e) => setRequest({ 
                ...request, 
                keywords: e.target.value ? e.target.value.split(', ') : [] 
              })}
              placeholder="SEO, การตลาด, ธุรกิจ (คั่นด้วยจุลภาค)"
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full btn-primary flex items-center justify-center"
          >
            {loading ? (
              <Loader2 className="h-5 w-5 animate-spin mr-2" />
            ) : (
              <Zap className="h-5 w-5 mr-2" />
            )}
            {loading ? 'กำลังสร้างเนื้อหา...' : 'สร้างเนื้อหาด้วย AI'}
          </button>

          {result && (
            <div className="mt-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-lg">เนื้อหาที่สร้างแล้ว</h4>
                <div className="flex space-x-2">
                  <button
                    onClick={() => copyToClipboard(result.content)}
                    className="p-2 text-gray-600 hover:text-thai-blue"
                    title="คัดลอก"
                  >
                    <Copy className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {result.title && (
                <div className="mb-3">
                  <h5 className="font-medium text-thai-blue">{result.title}</h5>
                </div>
              )}

              <div className="bg-white p-4 rounded border mb-4">
                <pre className="whitespace-pre-wrap font-thai text-gray-800">
                  {result.content}
                </pre>
              </div>

              {result.suggestions && (
                <div>
                  <h5 className="font-medium mb-2 flex items-center">
                    <Lightbulb className="h-4 w-4 mr-1 text-thai-gold" />
                    ข้อเสนอแนะ
                  </h5>
                  <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                    {result.suggestions.map((suggestion, index) => (
                      <li key={index}>{suggestion}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Analytics Tab */}
      {activeTab === 'analyze' && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              หัวข้อที่ต้องการวิเคราะห์
            </label>
            <input
              type="text"
              value={request.topic}
              onChange={(e) => setRequest({ ...request, topic: e.target.value })}
              placeholder="ใส่หัวข้อที่ต้องการวิเคราะห์แนวโน้ม"
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
            />
          </div>

          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="w-full btn-secondary flex items-center justify-center"
          >
            {loading ? (
              <Loader2 className="h-5 w-5 animate-spin mr-2" />
            ) : (
              <Lightbulb className="h-5 w-5 mr-2" />
            )}
            {loading ? 'กำลังวิเคราะห์...' : 'วิเคราะห์แนวโน้ม'}
          </button>

          {analytics && (
            <div className="mt-6 space-y-4">
              <div className="p-4 border border-gray-200 rounded-lg">
                <h4 className="font-semibold text-lg mb-3">ประสิทธิภาพที่คาดหวัง</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">การเข้าชมที่คาดหวัง</p>
                    <p className="text-2xl font-bold text-thai-blue">
                      {analytics.contentPerformance.expectedViews.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">คะแนนการมีส่วนร่วม</p>
                    <p className="text-2xl font-bold text-thai-emerald">
                      {analytics.contentPerformance.engagementScore}%
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 border border-gray-200 rounded-lg">
                <h4 className="font-semibold text-lg mb-3">หัวข้อยอดนิยม</h4>
                <div className="flex flex-wrap gap-2">
                  {analytics.contentPerformance.trendingTopics.map((topic, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-thai-gold/20 text-thai-saffron rounded-full text-sm"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 border border-gray-200 rounded-lg">
                <h4 className="font-semibold text-lg mb-3">ข้อเสนะแนะเชิงกลยุทธ์</h4>
                <ul className="space-y-2">
                  {analytics.marketInsights.recommendedActions.map((action, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-thai-blue rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-700">{action}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
