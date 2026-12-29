export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' });
  if (!process.env.OPENAI_API_KEY) return res.status(500).json({ error: 'OPENAI_API_KEY is not configured on the server.' });
  try {
    const { mode = 'chat', question = '', data = {}, history = [] } = req.body || {};
    const safeQuestion = String(question).slice(0, 4000);
    const safeHistory = Array.isArray(history) ? history.slice(-8).map(m => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: String(m.content || '').slice(0, 2500) })) : [];
    const compactData = JSON.stringify(data).slice(0, 18000);
    const instructions = `You are JEE Test Analysis Pro's AI Coach for a student preparing for JEE Main/Advanced. Be precise, supportive, practical and age-appropriate. Analyse only the supplied data; never invent scores, causes or trends. Clearly separate observed facts from hypotheses. The question grid provides outcomes by subject, not question content. Chapters are recorded only at test level, so do not claim a particular wrong question belongs to a chapter. Do not diagnose why an answer was wrong unless the student supplied a reason. For small samples, state that conclusions are tentative. Give prioritised next actions, realistic study blocks and a useful plan for the next mock. Avoid guarantees about rank, percentile or exam results. Keep the response structured with headings and concise bullets.`;
    const input = `Mode: ${mode}\nStudent question/request: ${safeQuestion}\nSaved JEE data (JSON): ${compactData}\nRecent conversation: ${JSON.stringify(safeHistory)}`;
    const upstream = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: process.env.OPENAI_MODEL || 'gpt-6.3-astra', instructions, input, max_output_tokens: 1600 })
    });
    const result = await upstream.json();
    if (!upstream.ok) return res.status(upstream.status).json({ error: result.error?.message || 'The AI provider returned an error.' });
    let answer = result.output_text || '';
    if (!answer && Array.isArray(result.output)) answer = result.output.flatMap(x => x.content || []).filter(x => x.type === 'output_text').map(x => x.text).join('\n');
    return res.status(200).json({ answer: answer || 'The AI returned an empty response.' });
  } catch (error) {
    return res.status(500).json({ error: 'Server error while analysing your test data.' });
  }
}
