# 📹 Instagram Video Downloader

A modern web application to easily download Instagram videos and reels.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.21-000000?logo=express&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.2-646CFF?logo=vite&logoColor=white)

## ✨ Features

- 🎬 Download Instagram videos and reels
- 🖼️ Video preview (thumbnail, duration, uploader info)
- ⚡ Fast downloads
- 🎨 Modern Instagram-themed UI
- 📱 Responsive design
- 🔒 Secure downloading

## 📋 Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [yt-dlp](https://github.com/yt-dlp/yt-dlp) (required for video downloading)

### Installing yt-dlp

```bash
# Using pip
pip install yt-dlp

# On Linux
sudo apt install yt-dlp

# On macOS
brew install yt-dlp
```

> **⚠️ Important:** Instagram changes its structure frequently. If you get errors
> (e.g. "Video bilgisi alınamadı"), update yt-dlp first:
>
> ```bash
> yt-dlp -U
> # If you get a permission error:
> sudo yt-dlp -U
> # Or reinstall via pip:
> pip install -U yt-dlp
> ```
>
> Instagram may block fetching video info without login. In that case, add your browser
> cookies to the `/api/video-info` and `/api/download` requests
> (e.g. `--cookies-from-browser chrome` in `server/server.js`).

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Slade058/instagram-video-downloader.git
   cd instagram-video-downloader
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the backend server**
   ```bash
   npm run server
   ```

4. **Open a new terminal and start the frontend**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   ```
   http://localhost:5173
   ```

## 💻 Usage

1. Copy an Instagram video or reels link
2. Paste the link into the input field
3. Click "Video Getir" (Fetch Video) button
4. Preview the video
5. Click "Videoyu İndir" (Download Video) to download

## 📁 Project Structure

```
instagram-video-downloader/
├── public/              # Static files
│   └── instagram.svg    # Favicon
├── server/              # Backend
│   └── server.js        # Express server
├── src/                 # Frontend source code
│   ├── App.tsx          # Main React component
│   ├── App.css          # Component styles
│   ├── index.css        # Global styles
│   └── main.tsx         # Application entry point
├── index.html           # HTML template
├── package.json         # Project dependencies
└── README.md            # This file
```

## 🛠️ Technologies

- **Frontend**: React 19, TypeScript, Vite
- **Backend**: Express.js
- **Video Downloading**: yt-dlp
- **Styling**: Vanilla CSS (Glassmorphism, Gradients)

## 📝 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/video-info` | POST | Fetches video information |
| `/api/download` | POST | Downloads the video |

### Example Request

```bash
curl -X POST http://localhost:3001/api/video-info \
  -H "Content-Type: application/json" \
  -d '{"url": "https://www.instagram.com/reel/XXXX/"}'
```

## ⚠️ Disclaimer

This application is for educational purposes only. Please use it in accordance with Instagram's terms of service. Downloading copyrighted content without permission may be illegal.

## 📄 License

MIT License - See [LICENSE](LICENSE) file for details.


---

<p align="center">
  Made with ❤️ by <a href="https://github.com/Slade058">Slade058</a>
</p>
