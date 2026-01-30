# Admin Panel Setup Guide

## Overview
The Comfort in Light Foundation website now includes a complete admin panel for managing blog posts and categories.

## Accessing the Admin Panel

1. Navigate to `/admin/login`
2. Use the demo credentials:
   - **Email**: `admin@comfortinlight.org`
   - **Password**: `admin123`

## Features

### 1. Authentication
- Secure login system
- Session management with localStorage
- Protected routes (redirects to login if not authenticated)

### 2. Dashboard
- Overview statistics (Total Posts, Published, Drafts, Categories)
- Recent posts table
- Quick action buttons

### 3. Blog Post Management
- **All Posts**: View, search, and filter all blog posts
- **Add New Post**: Create new blog posts with:
  - Rich text editor (React Quill)
  - Featured image upload (drag & drop)
  - Category selection
  - Tags
  - Excerpt
  - Publish date scheduling
  - Save as draft or publish immediately
- **Edit Post**: Update existing posts
- **Delete Post**: Remove posts with confirmation

### 4. Category Management
- View all categories
- Add new categories with color coding
- Edit existing categories
- Delete categories

## Technical Details

### Current Implementation
- **Frontend Only**: Uses mock API service for development
- **State Management**: React Context API
- **Form Handling**: React Hook Form
- **Rich Text Editor**: React Quill
- **File Upload**: React Dropzone
- **Notifications**: React Toastify

### API Service
The API service (`src/services/api.js`) currently uses mock data. To connect to a real backend:

1. Update `VITE_API_URL` in `.env` file
2. Replace mock functions in `src/services/api.js` with real API calls
3. Ensure your backend implements the following endpoints:

#### Authentication
- `POST /api/auth/login` - Login
- `GET /api/auth/verify` - Verify token

#### Posts
- `GET /api/posts` - Get all posts
- `GET /api/posts/:id` - Get single post
- `POST /api/posts` - Create post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post

#### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

#### File Upload
- `POST /api/upload/image` - Upload image

## File Structure

```
src/
├── contexts/
│   └── AdminContext.jsx          # Admin state management
├── services/
│   └── api.js                    # API service (mock/real)
├── components/
│   └── admin/
│       ├── ProtectedRoute.jsx    # Route protection
│       └── AdminLayout.jsx       # Admin layout with sidebar
├── pages/
│   └── admin/
│       ├── Login.jsx             # Login page
│       ├── Dashboard.jsx         # Dashboard
│       ├── AllPosts.jsx          # Posts listing
│       ├── PostForm.jsx          # Add/Edit post form
│       └── Categories.jsx        # Category management
```

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:5000/api
```

## Next Steps

### Backend Integration
1. Set up your backend (Node.js/Express, Firebase, or Supabase)
2. Implement authentication with JWT
3. Create database models for Posts and Categories
4. Implement file upload handling
5. Update API service to use real endpoints

### Security Enhancements
- Implement proper password hashing (bcrypt)
- Add rate limiting on login attempts
- Add CSRF protection
- Implement proper file upload validation
- Add input sanitization

### Additional Features (Future)
- Post scheduling
- Media library
- User roles and permissions
- Post analytics
- SEO settings per post
- Revision history

## Troubleshooting

### Login not working
- Check browser console for errors
- Verify mock credentials are correct
- Check localStorage for stored tokens

### Images not uploading
- Currently uses base64 encoding (mock)
- For production, implement proper file storage (AWS S3, Cloudinary, etc.)

### Rich text editor not showing
- Ensure `react-quill` is installed: `npm install react-quill`
- Check browser console for CSS loading issues

## Support

For issues or questions, refer to the main README.md or check the code comments in each component.

