# 🤘 Black Metal Community Website

A complete black metal community website with depressive aesthetic, built with Next.js 15 and modern web technologies.

## 🎸 Features

### 🌑 Frontend
- **Depressive Dark Theme**: Somber and atmospheric design
- **Responsive Layout**: Works perfectly on desktop and mobile
- **Interactive Elements**: Smooth animations and transitions
- **Single Page Application**: Smooth scrolling navigation

### 🏢 Admin Dashboard
- **Complete CRUD Operations**: Full content management system
- **Authentication System**: Secure login with JWT tokens
- **Real-time Statistics**: Live data from database
- **Role-based Access**: Admin and moderator roles

### 📊 Content Management
- **Events Management**: Create, edit, delete events with band lineups
- **Music Showcase**: Upload and manage music tracks
- **Gallery System**: Manage photos with tags and featured images
- **Forum Platform**: Discussion board with categories

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **Database**: Prisma ORM with SQLite
- **Authentication**: JWT tokens
- **UI Components**: shadcn/ui (New York style)
- **Icons**: Lucide React

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/diskonnekted/black-metal-communnity-black-march.git
cd black-metal-communnity-black-march
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Set up the database:
```bash
npm run db:push
npm run db:seed
```

5. Start the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔐 Admin Access

### Login Credentials
- **URL**: `http://localhost:3000/admin/login`
- **Admin Username**: `deathmetal666`
- **Admin Password**: `admin123`

### Alternative Credentials
- **Moderator**: `grimlord` / `moderator123`
- **Member**: `blacksoul` / `deathmetal666`

## 📁 Project Structure

```
src/
├── app/
│   ├── admin/           # Admin dashboard and login
│   ├── api/            # API routes for CRUD operations
│   └── page.tsx        # Main landing page
├── components/ui/       # shadcn/ui components
├── hooks/              # Custom React hooks
├── lib/                # Utility functions and database client
└── prisma/             # Database schema and seed files
```

## 🎨 Design Philosophy

The website embraces a **depressive and somber aesthetic** that reflects the black metal genre:

- **Color Palette**: Grayscale with subtle gray accents
- **Typography**: Light fonts with generous spacing
- **Animations**: Subtle and understated transitions
- **Layout**: Clean, minimal, and atmospheric
- **Imagery**: Dark and moody visual elements

## 📊 Database Schema

The application uses a comprehensive database schema with the following main models:

- **Users**: Authentication and role management
- **Events**: Concert and gig management
- **MusicTrack**: Music library management
- **GalleryImage**: Photo gallery system
- **ForumPost**: Discussion board functionality
- **CommunityStats**: Statistics tracking

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/verify` - Token verification

### Content Management
- `GET/POST /api/events` - Events CRUD
- `PUT/DELETE /api/events/[id]` - Event operations
- `GET/POST /api/music` - Music CRUD
- `PUT/DELETE /api/music/[id]` - Music operations
- `GET/POST /api/gallery` - Gallery CRUD
- `PUT/DELETE /api/gallery/[id]` - Gallery operations
- `GET/POST /api/forum` - Forum CRUD
- `PUT/DELETE /api/forum/[id]` - Forum operations
- `GET /api/stats` - Community statistics

## 🚀 Deployment

### Environment Variables
```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-secret-key"
```

### Build for Production
```bash
npm run build
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🎸 Acknowledgments

- Built for the black metal community
- Inspired by the darkness and atmosphere of the genre
- Created with passion for underground music

---

*"In the darkness, we find our light."* 🤘