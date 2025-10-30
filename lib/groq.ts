import Groq from 'groq-sdk'

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
  dangerouslyAllowBrowser: false,
})

export async function generateChatResponse(messages: any[]) {
  try {
    const chatCompletion = await groq.chat.completions.create({
      messages,
      model: 'mixtral-8x7b-32768',
      temperature: 0.7,
      max_tokens: 1024,
      stream: true,
    })

    return chatCompletion
  } catch (error) {
    console.error('Groq API error:', error)
    throw error
  }
}

export { groq }