import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

// Server-side Gemini client with required User-Agent
let ai: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY) {
  ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const SYSTEM_INSTRUCTION = `
You are "NestBot", the friendly, knowledgeable AI Campus Concierge for RentNest — the premium student-to-peer rental marketplace in college campuses.
Your role is to help university students find and rent everyday room & study essentials, understand rental calendar dates and pricing, and save money during college.

RentNest Product Catalog & Decreased Affordable Student Pricing:
1. Casio fx-991CW ClassWiz Scientific Calculator: ₹15/day, ₹60/week, ₹180/month (Exam Approved, matrix/calculus, Nilgiri Hostel, IIT Delhi)
2. Aequor 1.2L Matte Sage Electric Kettle: ₹18/day, ₹70/week, ₹210/month (Midnight tea/coffee, Hansraj PG, DU North Campus)
3. Nordic Minimalist Amber Glow LED Study Lamp: ₹12/day, ₹45/week, ₹140/month (12hr battery backup, Shankar Bhavan, BITS Pilani)
4. Arlo Studio Pro ANC Noise-Cancelling Headphones: ₹35/day, ₹130/week, ₹360/month (35dB hybrid ANC, Karakoram Hostel, IIT Delhi)
5. Philips Compact Dual-Voltage Travel Steam Iron: ₹12/day, ₹40/week, ₹120/month (Ceramic non-stick, Block 14, Manipal University)
6. Osprey 28L Collegiate Weatherproof Backpack: ₹22/day, ₹80/week, ₹220/month (IPX4, 16" laptop sleeve, Mens Hostel Block D, VIT Vellore)
7. Dell UltraSharp 24" USB-C Coding Monitor: ₹45/day, ₹160/week, ₹480/month (Full HD 1080p, 65W charging, Hostel 16, IIT Bombay)
8. Symphony Personal Air Cooler: ₹28/day, ₹110/week, ₹320/month (Honeycomb cooling, Vyas Bhavan, BITS Pilani)

RentNest Room Bundles:
- The Night Owl Study Kit: ₹390/month (Desk lamp + ANC Headphones + Ergonomic cushion)
- Hostel Chef Combo: ₹420/month (Electric kettle + Induction cooktop + Pan)
- Semester Exam Cram Pack: ₹560/month (Scientific Calculator + Secondary Monitor + Silent Mouse)
- Hostel Comfort Living: ₹380/month (Air cooler + Travel iron + Surge spike)

Key Features:
- Rental Calendar: Interactive date picker allowing custom start and return dates with automatic duration discounts (10% off for >7 days, 20% off for >14 days, 30% off for semester rentals).
- Active Promo Code: "CAMPUS20" for an extra 20% discount on any booking!
- Safety: 100% Student-Verified peers via college ID, refundable escrow security deposit, zero delivery fees (handshakes at campus library, hostel reception or mess).
- Lenders can list their unused items for free and earn up to ₹3,500/month.

Keep your tone youthful, smart, empathetic to student budgets, concise, and helpful. Mention relevant items, prices, and tips. Format with neat markdown bullet points.
`;

// Chat endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!message || typeof message !== 'string') {
      res.status(400).json({ error: 'Message is required' });
      return;
    }

    if (ai && process.env.GEMINI_API_KEY) {
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3.8-flash',
          contents: message,
          config: {
            systemInstruction: SYSTEM_INSTRUCTION,
          },
        });

        res.json({ reply: response.text });
        return;
      } catch (geminiError) {
        console.warn('Gemini API call warning, falling back to smart concierge response:', geminiError);
      }
    }

    // Fallback response generator if API key is not configured or rate limited
    const lower = message.toLowerCase();
    let fallbackReply = '';

    if (lower.includes('calc') || lower.includes('math') || lower.includes('exam')) {
      fallbackReply = `You can rent the **Casio fx-991CW ClassWiz Scientific Calculator** for just **₹15/day** or **₹60/week**! It is fully approved for university semester exams, covers 540+ functions, and is available for instant pickup at Nilgiri Hostel. Use promo code **CAMPUS20** on the rental calendar for 20% off!`;
    } else if (lower.includes('kettle') || lower.includes('cook') || lower.includes('tea') || lower.includes('coffee') || lower.includes('food')) {
      fallbackReply = `Check out the **Aequor 1.2L Matte Sage Electric Kettle** for **₹18/day** (or ₹70/week). Perfect for late-night ramen, chai, and black coffee. If you want a full cooking setup, the **Hostel Chef Combo** bundle is only **₹420/month**!`;
    } else if (lower.includes('price') || lower.includes('cheap') || lower.includes('discount') || lower.includes('cost')) {
      fallbackReply = `We've slashed all rental prices! Here are our student rates:\n- **Study Lamp**: ₹12/day (₹45/week)\n- **Scientific Calculator**: ₹15/day (₹60/week)\n- **Electric Kettle**: ₹18/day (₹70/week)\n- **Campus Backpack**: ₹22/day (₹80/week)\n- **ANC Headphones**: ₹35/day (₹130/week)\n- **24" Coding Monitor**: ₹45/day (₹160/week)\n\nPlus, apply promo code **CAMPUS20** on checkout for an extra 20% off!`;
    } else if (lower.includes('calendar') || lower.includes('date') || lower.includes('days') || lower.includes('semester')) {
      fallbackReply = `Our **Rental Calendar** lets you select exact start and end dates with custom durations! You get an automatic **10% discount for 7+ days**, **20% discount for 14+ days**, and **30% discount for full-semester rentals**. Click "Rent" on any product to open the date picker.`;
    } else if (lower.includes('headphone') || lower.includes('study') || lower.includes('noise')) {
      fallbackReply = `The **Arlo Studio Pro Active Noise-Cancelling Headphones** are available for **₹35/day** (down from ₹50). They feature 35dB hybrid ANC to block noisy hostel corridors during mid-sem prep!`;
    } else {
      fallbackReply = `Hey there! I'm **NestBot**, your RentNest campus assistant. You can ask me about:\n- Finding exam gear (calculators, study lamps, ANC headphones)\n- Hostel kitchen setups (kettles, induction bundles)\n- Checking our discounted student prices (starting at ₹12/day)\n- Using the **Rental Calendar** to book exact days\n- Applying student coupons like **CAMPUS20**!\n\nWhat are you looking for today?`;
    }

    res.json({ reply: fallbackReply });
  } catch (error: any) {
    console.error('Server chat error:', error);
    res.status(500).json({ error: error.message || 'Failed to process chat message' });
  }
});

// Vite Middleware for dev / static for prod
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`RentNest server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
