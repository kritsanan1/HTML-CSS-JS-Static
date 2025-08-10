
// AI Content Generation Service with OpenAI integration

export interface ContentGenerationRequest {
  type: 'article' | 'product_description' | 'social_media' | 'email'
  topic: string
  tone: 'professional' | 'casual' | 'friendly' | 'formal'
  length: 'short' | 'medium' | 'long'
  language: 'thai' | 'english'
  keywords?: string[]
}

export interface ContentGenerationResponse {
  content: string
  title?: string
  summary?: string
  suggestions?: string[]
}

export interface PredictiveAnalytics {
  contentPerformance: {
    expectedViews: number
    engagementScore: number
    trendingTopics: string[]
  }
  marketInsights: {
    demandForecast: number
    competitorAnalysis: string[]
    recommendedActions: string[]
  }
}

// Real OpenAI content generation
export const generateContent = async (request: ContentGenerationRequest): Promise<ContentGenerationResponse> => {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY

  if (!apiKey || apiKey === 'your_openai_api_key_here') {
    // Fallback to mock content if no API key
    return generateMockContent(request)
  }

  try {
    const prompt = buildPrompt(request)
    
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: `You are a professional content creator specializing in ${request.language === 'thai' ? 'Thai' : 'English'} content. Create high-quality, engaging content based on the user's requirements.`
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: request.length === 'short' ? 500 : request.length === 'medium' ? 1000 : 2000,
        temperature: 0.7
      })
    })

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status}`)
    }

    const data = await response.json()
    const content = data.choices[0]?.message?.content || ''
    
    return {
      content,
      title: request.type === 'article' ? extractTitle(content) : undefined,
      summary: generateSummary(content),
      suggestions: generateSuggestions(request.type)
    }
  } catch (error) {
    console.error('OpenAI API error:', error)
    // Fallback to mock content on error
    return generateMockContent(request)
  }
}

function buildPrompt(request: ContentGenerationRequest): string {
  const lengthMap = {
    short: request.language === 'thai' ? '200-300 คำ' : '200-300 words',
    medium: request.language === 'thai' ? '500-700 คำ' : '500-700 words',
    long: request.language === 'thai' ? '1000+ คำ' : '1000+ words'
  }

  const typeMap = {
    article: request.language === 'thai' ? 'บทความ' : 'article',
    product_description: request.language === 'thai' ? 'คำอธิบายสินค้า' : 'product description',
    social_media: request.language === 'thai' ? 'โพสต์โซเชียลมีเดีย' : 'social media post',
    email: request.language === 'thai' ? 'อีเมล' : 'email'
  }

  if (request.language === 'thai') {
    return `สร้าง${typeMap[request.type]}เกี่ยวกับหัวข้อ "${request.topic}" ด้วยโทน${request.tone} ความยาว${lengthMap[request.length]}
${request.keywords ? `คำสำคัญที่ต้องใช้: ${request.keywords.join(', ')}` : ''}

กรุณาสร้างเนื้อหาที่:
- มีคุณภาพและน่าสนใจ
- เหมาะสมกับกลุ่มเป้าหมายในไทย
- มี SEO-friendly
- ใช้ภาษาไทยที่ถูกต้อง`
  } else {
    return `Create a ${typeMap[request.type]} about "${request.topic}" with a ${request.tone} tone, approximately ${lengthMap[request.length]}.
${request.keywords ? `Keywords to include: ${request.keywords.join(', ')}` : ''}

Please ensure the content is:
- High-quality and engaging
- SEO-optimized
- Well-structured
- Professional`
  }
}

function extractTitle(content: string): string {
  const lines = content.split('\n')
  const firstLine = lines[0]?.trim()
  if (firstLine && firstLine.length < 100) {
    return firstLine.replace(/^#+\s*/, '') // Remove markdown headers
  }
  return 'AI Generated Content'
}

function generateSummary(content: string): string {
  const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 0)
  return sentences.slice(0, 2).join('. ') + '.'
}

function generateSuggestions(type: string): string[] {
  const suggestions = {
    article: [
      'เพิ่มรูปภาพประกอบ',
      'ใส่ลิงก์อ้างอิง',
      'ตรวจสอบความถูกต้องของข้อมูล',
      'ปรับปรุงคำสำคัญ SEO'
    ],
    product_description: [
      'เพิ่มรูปภาพสินค้า',
      'ระบุข้อมูลจำเพาะ',
      'เพิ่มรีวิวลูกค้า',
      'ใส่ราคาและโปรโมชัน'
    ],
    social_media: [
      'เพิ่มแฮชแท็ก',
      'ใส่รูปภาพหรือวิดีโอ',
      'เพิ่ม Call-to-Action',
      'กำหนดเวลาโพสต์'
    ],
    email: [
      'ปรับปรุงหัวข้ออีเมล',
      'เพิ่มปุ่ม CTA',
      'ทดสอบบนอุปกรณ์ต่างๆ',
      'ใส่ลายเซ็นอีเมล'
    ]
  }
  
  return suggestions[type as keyof typeof suggestions] || suggestions.article
}

// Fallback mock content generation
function generateMockContent(request: ContentGenerationRequest): Promise<ContentGenerationResponse> {
  return new Promise(resolve => {
    setTimeout(() => {
      const mockContent = {
        article: {
          thai: {
            short: `บทความสั้นเกี่ยวกับ ${request.topic}\n\nนี่คือเนื้อหาที่น่าสนใจเกี่ยวกับหัวข้อที่คุณเลือก โดยใช้โทนการเขียนที่${request.tone}...`,
            medium: `บทความความยาวปานกลางเกี่ยวกับ ${request.topic}\n\nการเริ่มต้น\nเนื้อหานี้จะนำเสนอข้อมูลที่น่าสนใจและเป็นประโยชน์...\n\nรายละเอียด\nข้อมูลเชิงลึกและการวิเคราะห์...\n\nสรุป\nสิ่งที่ผู้อ่านควรจดจำ...`,
            long: `บทความยาวเกี่ยวกับ ${request.topic}\n\nบทนำ\nในยุคที่เทคโนโลยีก้าวหน้าไปอย่างรวดเร็ว...\n\nเนื้อหาหลัก\n1. ประเด็นแรก...\n2. ประเด็นที่สอง...\n3. ประเด็นที่สาม...\n\nการวิเคราะห์\nจากข้อมูลที่ได้รวบรวม...\n\nข้อเสนอแนะ\nสำหรับผู้ที่สนใจ...\n\nบทสรุป\nสิ่งสำคัญที่ควรจำ...`
          }
        },
        product_description: {
          thai: {
            short: `คำอธิบายสินค้าสั้นสำหรับ ${request.topic} - สินค้าคุณภาพดีที่ตอบโจทย์ความต้องการของคุณ`,
            medium: `${request.topic} - สินค้าที่พัฒนาด้วยเทคโนโลยีล่าสุด\n\nคุณสมบัติเด่น:\n- คุณภาพระดับพรีเมียม\n- ใช้งานง่าย\n- คุ้มค่าเงิน\n\nเหมาะสำหรับทุกไลฟ์สไตล์`,
            long: `${request.topic} - ผลิตภัณฑ์ที่ออกแบบมาเพื่อคุณ\n\nรายละเอียดผลิตภัณฑ์:\n- วัสดุคุณภาพสูง\n- การออกแบบที่ทันสมัย\n- ฟังก์ชันการใช้งานที่หลากหลาย\n\nประโยชน์ที่จะได้รับ:\n- ประหยัดเวลา\n- เพิ่มประสิทธิภาพ\n- ความคุ้มค่า\n\nการรับประกัน: 1 ปีเต็ม\nการจัดส่ง: ฟรีทั่วไทย`
          }
        }
      }

      const contentType = request.type === 'product_description' ? 'product_description' : 'article'
      const content = mockContent[contentType]?.[request.language]?.[request.length] || 
                      `เนื้อหาที่สร้างด้วย AI สำหรับหัวข้อ: ${request.topic}`

      resolve({
        content,
        title: request.type === 'article' ? `${request.topic} - บทความที่สร้างด้วย AI` : undefined,
        summary: `สรุปเนื้อหาเกี่ยวกับ ${request.topic}`,
        suggestions: generateSuggestions(request.type)
      })
    }, 2000)
  })
}

// Mock predictive analytics
export const getPredictiveAnalytics = async (contentTopic: string): Promise<PredictiveAnalytics> => {
  await new Promise(resolve => setTimeout(resolve, 1500))

  return {
    contentPerformance: {
      expectedViews: Math.floor(Math.random() * 10000) + 1000,
      engagementScore: Math.floor(Math.random() * 100) + 1,
      trendingTopics: [
        'เทคโนโลจี AI',
        'ธุรกิจออนไลน์',
        'การลงทุน',
        'สุขภาพและความงาม',
        'ท่องเที่ยว'
      ]
    },
    marketInsights: {
      demandForecast: Math.floor(Math.random() * 100) + 50,
      competitorAnalysis: [
        'คู่แข่งหลักมีการเติบโต 15%',
        'ตลาดมีแนวโน้มขยายตัว',
        'ผู้บริโภคให้ความสำคัญกับคุณภาพ'
      ],
      recommendedActions: [
        'เน้นการสร้างเนื้อหาคุณภาพ',
        'ใช้กลยุทธ์ SEO',
        'สร้างการมีส่วนร่วมกับผู้ติดตาม',
        'วิเคราะห์พฤติกรรมผู้ใช้'
      ]
    }
  }
}

// Helper function to check if user has AI features access
export const hasAIAccess = (subscriptionStatus: string): boolean => {
  return subscriptionStatus === 'premium' || subscriptionStatus === 'enterprise'
}

// Helper function to get AI usage limits
export const getAIUsageLimits = (subscriptionStatus: string) => {
  const limits = {
    free: { monthly: 0, daily: 0 },
    premium: { monthly: 100, daily: 10 },
    enterprise: { monthly: -1, daily: -1 } // unlimited
  }

  return limits[subscriptionStatus as keyof typeof limits] || limits.free
}
