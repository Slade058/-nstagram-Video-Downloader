import { useState } from 'react'
import './App.css'

interface VideoInfo {
  title: string
  thumbnail: string
  duration: number
  uploader: string
  description: string
}

const API_URL = 'http://localhost:3001'

function App() {
  const [url, setUrl] = useState('')
  const [videoInfo, setVideoInfo] = useState<VideoInfo | null>(null)
  const [loading, setLoading] = useState(false)
  const [downloading, setDownloading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const formatDuration = (seconds: number): string => {
    if (!seconds) return '00:00'
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const fetchVideoInfo = async () => {
    if (!url.trim()) {
      setError('Lütfen bir Instagram linki girin')
      return
    }

    setLoading(true)
    setError('')
    setVideoInfo(null)
    setSuccess(false)

    try {
      const response = await fetch(`${API_URL}/api/video-info`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Video bilgisi alınamadı')
      }

      setVideoInfo(data.data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Bir hata oluştu')
    } finally {
      setLoading(false)
    }
  }

  const downloadVideo = async () => {
    setDownloading(true)
    setError('')
    setSuccess(false)

    try {
      const response = await fetch(`${API_URL}/api/download`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url })
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'İndirme başarısız')
      }

      // Blob olarak al ve indir
      const blob = await response.blob()
      const downloadUrl = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = downloadUrl
      a.download = 'instagram_video.mp4'
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      window.URL.revokeObjectURL(downloadUrl)

      setSuccess(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'İndirme hatası')
    } finally {
      setDownloading(false)
    }
  }

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="logo-container">
          <img src="/instagram.svg" alt="Instagram" className="logo-icon" />
          <h1 className="logo-text gradient-text">Video İndirici</h1>
        </div>
        <p className="tagline">Instagram videolarını kolayca indirin</p>
      </header>

      {/* Main Container */}
      <main className="main-container">
        <div className="download-card glass-card">
          <div className="input-group">
            <div className="input-wrapper">
              <span className="input-icon">🔗</span>
              <input
                type="url"
                className="input-field url-input"
                placeholder="Instagram video linkini yapıştırın..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && fetchVideoInfo()}
              />
            </div>

            <button
              className="btn-primary"
              onClick={fetchVideoInfo}
              disabled={loading || !url.trim()}
            >
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Yükleniyor...
                </>
              ) : (
                <>
                  📥 Video Getir
                </>
              )}
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="error-message fade-in">
              ⚠️ {error}
            </div>
          )}

          {/* Video Preview */}
          {videoInfo && (
            <div className="video-preview fade-in">
              <div className="preview-container">
                {videoInfo.thumbnail && (
                  <div className="thumbnail-container">
                    <img
                      src={videoInfo.thumbnail}
                      alt={videoInfo.title}
                      className="thumbnail"
                    />
                    {videoInfo.duration && (
                      <span className="duration-badge">
                        {formatDuration(videoInfo.duration)}
                      </span>
                    )}
                  </div>
                )}

                <div className="video-info">
                  <h3 className="video-title">{videoInfo.title}</h3>
                  {videoInfo.uploader && (
                    <p className="video-uploader">
                      👤 {videoInfo.uploader}
                    </p>
                  )}
                </div>
              </div>

              <button
                className="btn-primary download-btn"
                onClick={downloadVideo}
                disabled={downloading}
              >
                {downloading ? (
                  <>
                    <span className="spinner"></span>
                    İndiriliyor...
                  </>
                ) : (
                  <>
                    ⬇️ Videoyu İndir
                  </>
                )}
              </button>

              {success && (
                <div className="success-message fade-in" style={{ marginTop: '16px' }}>
                  ✅ Video başarıyla indirildi!
                </div>
              )}
            </div>
          )}
        </div>

        {/* Features */}
        <section className="features">
          <div className="feature-card glass-card">
            <div className="feature-icon">⚡</div>
            <h4 className="feature-title">Hızlı İndirme</h4>
            <p className="feature-desc">Yüksek hızda video indirme</p>
          </div>

          <div className="feature-card glass-card">
            <div className="feature-icon">🎬</div>
            <h4 className="feature-title">HD Kalite</h4>
            <p className="feature-desc">En iyi video kalitesi</p>
          </div>

          <div className="feature-card glass-card">
            <div className="feature-icon">🔒</div>
            <h4 className="feature-title">Güvenli</h4>
            <p className="feature-desc">Tamamen güvenli indirme</p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>Instagram Video İndirici © 2026</p>
      </footer>
    </div>
  )
}

export default App
