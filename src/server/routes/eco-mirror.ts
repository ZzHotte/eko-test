import { Router } from 'express';
import OpenAI from 'openai';

const router = Router();
const openai = new OpenAI();

// Expanded database of common items and their environmental impact
const ENVIRONMENTAL_IMPACT_DB = {
  'plastic_bottle': {
    co2: 0.5,
    lifespan: '450 years to decompose',
    recommendations: [
      'Use a reusable water bottle',
      'Recycle if you must use plastic',
      'Choose glass or aluminum alternatives'
    ]
  },
  'car': {
    co2: 2.3,
    lifespan: 'Immediate emissions',
    recommendations: [
      'Consider carpooling',
      'Use public transportation when possible',
      'Switch to an electric vehicle'
    ]
  },
  'paper': {
    co2: 0.2,
    lifespan: '2-6 weeks to decompose',
    recommendations: [
      'Use digital alternatives when possible',
      'Recycle paper products',
      'Choose recycled paper products'
    ]
  },
  'smartphone': {
    co2: 80,
    lifespan: '2-3 years average use',
    recommendations: [
      'Extend device lifespan through proper care',
      'Repair instead of replace when possible',
      'Recycle through certified e-waste programs'
    ]
  },
  'laptop': {
    co2: 300,
    lifespan: '3-5 years average use',
    recommendations: [
      'Choose energy-efficient models',
      'Optimize power settings',
      'Consider refurbished options'
    ]
  }
};

router.post('/analyze', async (req, res) => {
  try {
    const { image } = req.body;

    if (!image) {
      return res.status(400).json({ error: 'No image provided' });
    }

    // Remove the data:image/jpeg;base64, prefix if present
    const base64Image = image.replace(/^data:image\/[a-z]+;base64,/, "");

    // Use OpenAI's Vision API to identify objects in the image
    // Note: gpt-4-vision-preview is the latest model for vision tasks as of March 2025
    const response = await openai.chat.completions.create({
      model: "gpt-4-vision-preview",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: "Analyze this image and identify objects that have environmental impact. Focus on items like plastic bottles, electronics, vehicles, disposable items, or other common items with significant carbon footprints. Return a JSON object with the identified items as keys and their general categories as values. For example: {'plastic_bottle': 'disposable', 'smartphone': 'electronics'}"
            },
            {
              type: "image_url",
              image_url: {
                url: `data:image/jpeg;base64,${base64Image}`
              }
            }
          ],
        },
      ],
      response_format: { type: "json_object" },
      max_tokens: 300
    });

    const items = JSON.parse(response.choices[0].message.content || "{}");

    // Find the most significant environmental impact from identified items
    let maxImpact = {
      co2: 0,
      lifespan: 'Unknown',
      recommendations: ['No specific recommendations available']
    };

    Object.keys(items).forEach(item => {
      const impact = ENVIRONMENTAL_IMPACT_DB[item.toLowerCase()];
      if (impact && impact.co2 > maxImpact.co2) {
        maxImpact = impact;
      }
    });

    res.json({
      ...maxImpact,
      identifiedItems: Object.keys(items)
    });

  } catch (error) {
    console.error('Error analyzing image:', error);
    res.status(500).json({ 
      error: 'Failed to analyze image',
      message: error instanceof Error ? error.message : 'Unknown error occurred'
    });
  }
});

export default router;