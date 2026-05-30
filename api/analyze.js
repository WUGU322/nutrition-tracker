const Anthropic = require('@anthropic-ai/sdk');

const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY
});

module.exports = async (req, res) => {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Credentials', true);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
    res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: '仅支持 POST 请求' });
    }

    try {
        const { image } = req.body;

        if (!image) {
            return res.status(400).json({ error: '缺少图片数据' });
        }

        // Remove data URL prefix if present
        const base64Image = image.includes(',') ? image.split(',')[1] : image;

        // Call Claude API
        const message = await anthropic.messages.create({
            model: 'claude-3-5-sonnet-20241022',
            max_tokens: 2048,
            messages: [{
                role: 'user',
                content: [
                    {
                        type: 'image',
                        source: {
                            type: 'base64',
                            media_type: 'image/jpeg',
                            data: base64Image
                        }
                    },
                    {
                        type: 'text',
                        text: `请识别这张图片中的食物，并提供详细的营养分析。

要求：
1. 识别食物名称（中文）
2. 提供简短描述（1-2句话）
3. 估算营养成分（基于常见份量）：
   - 热量（千卡）
   - 蛋白质（克）
   - 碳水化合物（克）
   - 脂肪（克）
4. 提供配餐建议（2-3句话，包括如何搭配、适合什么人群、注意事项等）

请以JSON格式返回，格式如下：
{
  "name": "食物名称",
  "description": "简短描述",
  "calories": 数字,
  "protein": 数字,
  "carbs": 数字,
  "fat": 数字,
  "suggestion": "配餐建议"
}

注意：
- 如果图片中有多种食物，请识别主要的食物
- 营养数据应该基于图片中显示的份量进行估算
- 数值保留一位小数
- 只返回JSON，不要有其他文字`
                    }
                ]
            }]
        });

        // Parse the response
        const responseText = message.content[0].text;

        // Extract JSON from response (in case there's extra text)
        let jsonMatch = responseText.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
            throw new Error('无法解析 AI 响应');
        }

        const analysis = JSON.parse(jsonMatch[0]);

        // Validate response
        if (!analysis.name || typeof analysis.calories !== 'number') {
            throw new Error('AI 响应格式不正确');
        }

        res.status(200).json(analysis);

    } catch (error) {
        console.error('Analysis error:', error);

        if (error.status === 401) {
            res.status(401).json({ error: 'API 密钥无效，请检查配置' });
        } else if (error.status === 429) {
            res.status(429).json({ error: 'API 请求过于频繁，请稍后再试' });
        } else {
            res.status(500).json({
                error: '分析失败，请重试',
                details: error.message
            });
        }
    }
};
