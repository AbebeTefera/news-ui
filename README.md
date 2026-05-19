# News – Frontend UI

A modern, responsive user interface for the Afrolink News API. Built with **React + Vite + Tailwind CSS**, it supports role‑based access (authors/readers), article browsing, read tracking, analytics dashboard, and full article management.

## ✨ Features

- 🔐 **Authentication** – Signup, login, JWT stored in localStorage.
- 👥 **Role‑Based Access** – Authors see dashboard & create/edit articles; readers only see feed.
- 📰 **Public News Feed** – Search by keyword, author name, category. Pagination.
- 📖 **Article Detail** – Read full content; automatically logs a read event (with spam protection).
- 📊 **Author Dashboard** – Paginated list of articles with total view counts (aggregated from `DailyAnalytics`).
- ✏️ **Article Management** – Create, edit, soft‑delete articles (author only).
- 🎨 **Responsive Design** – Tailwind CSS with dark/light theme support.
- ⚡ **Fast Development** – Vite for instant HMR, Axios for API calls, React Router for navigation.

## 📸 Screenshots

> *Placeholder – replace with actual screenshots*

![Feed Page](./screenshots/feed.png)  
*Public feed with search filters*

![Article Detail](./screenshots/article-detail.png)  
*Article view – triggers read log*

![Author Dashboard](./screenshots/dashboard.png)  
*Dashboard showing total views per article*

![Edit Article](./screenshots/edit-article.png)  
*Pre‑filled edit form*

## 🛠️ Tech Stack

| Category       | Technology |
|----------------|------------|
| Framework      | React 18   |
| Build tool     | Vite       |
| Styling        | Tailwind CSS 3 |
| Routing        | React Router DOM |
| HTTP client    | Axios      |
| Icons (opt.)   | Lucide React / Heroicons |
| State management| Context API (Auth) |

## 🚀 Getting Started (Beginner Friendly)

### Prerequisites

- Node.js **18+** (recommended 22 for frontend)
- npm or yarn
- Backend API running at `http://localhost:3000` (see [backend repository](https://github.com/AbebeTefera/news-api/blob/main/README.md))

### Installation

```bash
# Clone the repository
git clone https://github.com/AbebeTefera/news-ui.git
cd news-ui

# Install dependencies
npm install

# Create environment file
echo VITE_API_BASE_URL=http://localhost:3000/api > .env

# Start the development server
npm run dev