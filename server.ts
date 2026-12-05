import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import express from 'express';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import { INITIAL_GUESTBOOK, GuestbookEntry } from './src/data/weddingData';
import { RsvpPayload, validateGuestbook, validateRsvp } from './src/utils/validation';

interface RsvpRecord extends RsvpPayload {
  id: string;
  createdAt: string;
}

interface WeddingStoreData {
  rsvps: RsvpRecord[];
  guestbook: GuestbookEntry[];
}

const DATA_DIR = path.resolve(process.cwd(), '.data');
const STORE_PATH = path.join(DATA_DIR, 'wedding-records.json');

const WISH_TONE_INSTRUCTIONS: Record<string, string> = {
  'ấm áp': 'giọng văn chân thành, ấm áp, tinh tế và giàu cảm xúc',
  'trang trọng': 'giọng văn trang trọng, lịch thiệp, chuẩn mực và sâu sắc',
  'vui tươi': 'giọng văn trẻ trung, rạng rỡ, vui tươi nhưng vẫn giữ nét duyên dáng',
  'thơ lục bát': 'một đoạn thơ lục bát 4 câu vần điệu mượt mà, ngọt ngào chúc phúc đám cưới',
};

function loadStore(): WeddingStoreData {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, 'utf-8');
      const parsed = JSON.parse(raw) as Partial<WeddingStoreData>;
      return {
        rsvps: Array.isArray(parsed.rsvps) ? parsed.rsvps : [],
        guestbook:
          Array.isArray(parsed.guestbook) && parsed.guestbook.length > 0
            ? parsed.guestbook
            : [...INITIAL_GUESTBOOK],
      };
    }
  } catch {
    // Fallback to initial store
  }
  return {
    rsvps: [],
    guestbook: [...INITIAL_GUESTBOOK],
  };
}

function saveStore(data: WeddingStoreData): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch {
    // Ignore disk write errors in read-only sandboxes; memory store stays current
  }
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  let store = loadStore();

  app.use(express.json({ limit: '64kb' }));

  // Gemini AI wedding wish composer
  app.post('/api/gemini/wish', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      res.status(503).json({
        error: 'Chưa cấu hình GEMINI_API_KEY trên máy chủ để soạn lời chúc AI.',
      });
      return;
    }

    const rawTone = typeof req.body?.tone === 'string' ? req.body.tone.trim().toLowerCase() : 'ấm áp';
    const toneStyle = WISH_TONE_INSTRUCTIONS[rawTone] || WISH_TONE_INSTRUCTIONS['ấm áp'];
    const author = typeof req.body?.author === 'string' ? req.body.author.trim().slice(0, 80) : '';
    const relation =
      typeof req.body?.relation === 'string' ? req.body.relation.trim().slice(0, 80) : '';
    const keywords =
      typeof req.body?.keywords === 'string' ? req.body.keywords.trim().slice(0, 160) : '';

    const contextParts = [
      'Hãy viết một lời chúc mừng đám cưới cho cô dâu Võ Nguyễn Kim Thư và chú rể Đặng Đờ Dư.',
      'Hai ngày cưới diễn ra tại tư gia hai họ: Lễ Vu Quy 19/12/2026 và Lễ Tân Hôn 20/12/2026.',
      `Phong cách mong muốn: ${toneStyle}.`,
    ];

    if (author) {
      contextParts.push(`Người gửi lời chúc tên là: ${author}.`);
    }
    if (relation) {
      contextParts.push(`Mối quan hệ với cô dâu/chú rể: ${relation}.`);
    }
    if (keywords) {
      contextParts.push(`Ý muốn nhắn gửi thêm: ${keywords}.`);
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      let responseText: string | undefined;
      let lastErr: unknown;
      const maxAttempts = 3;

      for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
          const response = await ai.models.generateContent({
            model: 'gemini-4-hydrogen',
            contents: contextParts.join(' '),
            config: {
              systemInstruction:
                'Bạn là người trợ lý viết thiệp cưới tinh tế. Chỉ trả về đúng nội dung lời chúc hoàn chỉnh bằng tiếng Việt (khoảng 2 đến 4 câu, tối đa 420 ký tự), không thêm tiêu đề, không dấu ngoặc kép bao quanh, không lời mở đầu hay giải thích.',
              thinkingConfig: {
                thinkingLevel: ThinkingLevel.LOW,
              },
            },
          });
          responseText = response.text;
          lastErr = undefined;
          break;
        } catch (err: unknown) {
          lastErr = err;
          const status = (err as { status?: number })?.status;
          if ((status === 503 || status === 429) && attempt < maxAttempts) {
            await new Promise((r) => setTimeout(r, attempt * 600));
            continue;
          }
          throw err;
        }
      }

      if (lastErr) {
        throw lastErr;
      }

      const wishText = (responseText ?? '')
        .trim()
        .replace(/^["“'«]+|["”'»]+$/g, '')
        .trim()
        .slice(0, 480);

      if (!wishText) {
        res.status(502).json({
          error: 'AI không trả về nội dung lời chúc hợp lệ. Vui lòng thử lại.',
        });
        return;
      }

      res.json({ ok: true, wish: wishText });
    } catch (err: unknown) {
      console.error('Gemini wish generation failed:', err);
      const status =
        typeof (err as { status?: unknown })?.status === 'number'
          ? (err as { status: number }).status
          : 500;
      const friendlyMessage =
        status === 503 || status === 429
          ? 'Trợ lý AI hiện đang có nhiều lượt truy cập cùng lúc, vui lòng thử lại sau vài giây.'
          : status === 400 || status === 403
            ? 'Không thể xác thực khóa AI trên máy chủ. Vui lòng kiểm tra GEMINI_API_KEY trong Settings > Secrets.'
            : 'Không thể tạo lời chúc AI lúc này, vui lòng thử lại.';
      res.status(status >= 400 && status < 600 ? status : 500).json({ error: friendlyMessage });
    }
  });

  // RSVP endpoints
  app.get('/api/rsvp', (_req, res) => {
    res.json({ count: store.rsvps.length });
  });

  app.post('/api/rsvp', (req, res) => {
    const payload = req.body as RsvpPayload;
    const result = validateRsvp(payload);
    if (!result.valid) {
      res.status(400).json({ error: Object.values(result.errors)[0], errors: result.errors });
      return;
    }

    const record: RsvpRecord = {
      fullName: payload.fullName.trim(),
      contact: payload.contact.trim(),
      attending: payload.attending === 'no' ? 'no' : 'yes',
      guestCount: payload.attending === 'no' ? 0 : Math.min(10, Math.max(1, Number(payload.guestCount) || 1)),
      side: payload.side === 'bride' || payload.side === 'groom' ? payload.side : 'both',
      dietaryNote: (payload.dietaryNote || '').trim().slice(0, 200),
      message: (payload.message || '').trim().slice(0, 500),
      id: `rsvp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
    };

    store.rsvps.unshift(record);
    saveStore(store);

    res.status(201).json({ ok: true, record });
  });

  // Guestbook endpoints
  app.get('/api/guestbook', (_req, res) => {
    res.json({ entries: store.guestbook });
  });

  app.post('/api/guestbook', (req, res) => {
    const { author = '', relation = '', message = '' } = req.body || {};
    const result = validateGuestbook({ author, relation, message });
    if (!result.valid) {
      res.status(400).json({ error: Object.values(result.errors)[0], errors: result.errors });
      return;
    }

    const entry: GuestbookEntry = {
      id: `gb-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      author: String(author).trim().slice(0, 80),
      relation: String(relation || 'Khách mời thân thiết').trim().slice(0, 80),
      message: String(message).trim().slice(0, 500),
      createdAt: new Date().toISOString(),
    };

    store.guestbook.unshift(entry);
    saveStore(store);

    res.status(201).json({ ok: true, entry });
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Wedding server listening on http://localhost:${port}`);
  });
}

startServer();
