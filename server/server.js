import express from 'express';
import cors from 'cors';
import { exec } from 'child_process';
import { promisify } from 'util';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const execAsync = promisify(exec);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Geçici dosyalar için klasör
const tempDir = path.join(__dirname, 'temp');
if (!fs.existsSync(tempDir)) {
    fs.mkdirSync(tempDir, { recursive: true });
}

// Instagram URL doğrulama
function isValidInstagramUrl(url) {
    const instagramRegex = /^https?:\/\/(www\.)?(instagram\.com|instagr\.am)\/(p|reel|reels|tv)\/[\w-]+\/?/i;
    return instagramRegex.test(url);
}

// Video bilgilerini getir
app.post('/api/video-info', async (req, res) => {
    const { url } = req.body;

    if (!url) {
        return res.status(400).json({ error: 'URL gerekli' });
    }

    if (!isValidInstagramUrl(url)) {
        return res.status(400).json({ error: 'Geçersiz Instagram URL\'si' });
    }

    try {
        // yt-dlp ile video bilgilerini al
        const { stdout } = await execAsync(`yt-dlp --cookies-from-browser firefox --dump-json --no-download "${url}"`, {
            timeout: 30000
        });

        const videoInfo = JSON.parse(stdout);

        res.json({
            success: true,
            data: {
                title: videoInfo.title || 'Instagram Video',
                thumbnail: videoInfo.thumbnail,
                duration: videoInfo.duration,
                uploader: videoInfo.uploader || videoInfo.channel,
                description: videoInfo.description?.substring(0, 200),
                formats: videoInfo.formats?.filter(f => f.vcodec !== 'none').map(f => ({
                    format_id: f.format_id,
                    ext: f.ext,
                    quality: f.quality,
                    resolution: f.resolution || `${f.width}x${f.height}`,
                    filesize: f.filesize
                }))
            }
        });
    } catch (error) {
        console.error('Video bilgisi alınamadı:', error.message);
        res.status(500).json({
            error: 'Video bilgisi alınamadı. Lütfen URL\'yi kontrol edin.',
            details: error.message
        });
    }
});

// Video indir
app.post('/api/download', async (req, res) => {
    const { url } = req.body;

    if (!url || !isValidInstagramUrl(url)) {
        return res.status(400).json({ error: 'Geçersiz URL' });
    }

    try {
        const timestamp = Date.now();
        const outputPath = path.join(tempDir, `video_${timestamp}.mp4`);

        // yt-dlp ile videoyu indir
        await execAsync(`yt-dlp --cookies-from-browser firefox -f "best[ext=mp4]/best" -o "${outputPath}" "${url}"`, {
            timeout: 120000
        });

        // Dosya var mı kontrol et
        if (!fs.existsSync(outputPath)) {
            throw new Error('Video indirilemedi');
        }

        // Dosyayı gönder
        res.download(outputPath, 'instagram_video.mp4', (err) => {
            // İndirme tamamlandıktan sonra geçici dosyayı sil
            setTimeout(() => {
                if (fs.existsSync(outputPath)) {
                    fs.unlinkSync(outputPath);
                }
            }, 5000);

            if (err) {
                console.error('Dosya gönderme hatası:', err);
            }
        });
    } catch (error) {
        console.error('İndirme hatası:', error.message);
        res.status(500).json({
            error: 'Video indirilemedi',
            details: error.message
        });
    }
});

// Sunucuyu başlat
app.listen(PORT, () => {
    console.log(`🚀 Server çalışıyor: http://localhost:${PORT}`);
    console.log('📹 Instagram Video Downloader API hazır!');
});
