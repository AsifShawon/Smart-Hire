# SmartHire Admin Dashboard

## Admin Access

The SmartHire platform includes a powerful admin dashboard for system management.

### Admin Credentials

```
Email: admin@admin.com
Password: admin123
```

**Note:** The admin user is pre-configured and should not be created through the signup page.

## Admin Features

### 1. Dashboard Overview (`/dashboard/admin`)

The main admin dashboard provides:

- **User Statistics**
  - Total users count
  - Job seekers count
  - Recruiters count
  
- **Job Statistics**
  - Total jobs posted
  - Active jobs count
  
- **Application Statistics**
  - Total applications submitted
  - Platform activity overview
  
- **Recent Activity Feed**
  - User signups
  - Job postings
  - Application submissions
  - Timestamped activity log

- **Quick Actions**
  - Navigate to User Management
  - Navigate to Job Management
  - Navigate to Application Management

### 2. User Management (`/dashboard/admin/users`)

Manage all platform users with:

- **Live Search** - Search users by:
  - Name
  - Email address
  - User type (job_seeker, recruiter, admin)
  
- **User Statistics Cards**
  - Total job seekers
  - Total recruiters
  - Total administrators
  
- **User List View**
  - User name with color-coded badges
  - Email addresses
  - Registration dates
  - User type indicators
  - Quick action buttons

- **Real-time Filtering**
  - Instant search results as you type
  - No page refresh required
  - Clear search button for quick reset

### 3. Job Management (`/dashboard/admin/jobs`)

Oversee all job postings with:

- **Live Search** - Search jobs by:
  - Job title
  - Company name
  - Location
  - Required skills
  
- **Job Statistics Cards**
  - Active jobs count
  - Total jobs count
  - Inactive jobs count
  
- **Job List View**
  - Job titles with status badges
  - Company and location information
  - Salary ranges
  - Posted dates
  - Required skills (up to 5 shown)
  - Job descriptions
  - Action buttons (View, Deactivate)

- **Status Indicators**
  - Active (green)
  - Inactive (gray)
  - Closed (red)

### 4. Application Management (`/dashboard/admin/applications`)

Monitor all applications across the platform:

- **Live Search** - Search applications by:
  - Job title
  - Company name
  - Applicant name
  - Application status
  
- **Application Statistics Cards**
  - Total applications
  - Pending applications
  - Accepted applications
  - Rejected applications
  
- **Application List View**
  - Job titles
  - Company names
  - Applicant names
  - Application dates
  - Status badges
  - AI match scores
  - Quick view details buttons

- **Status Tracking**
  - Pending (yellow)
  - Reviewed (blue)
  - Accepted (green)
  - Rejected (red)

## Live Search Feature

All admin pages include a powerful live search functionality:

### How It Works

1. **Real-time Filtering**: Results update instantly as you type
2. **Multi-field Search**: Searches across multiple relevant fields simultaneously
3. **Case-insensitive**: Works with any capitalization
4. **Debounced Updates**: Optimized for performance
5. **Clear Function**: Quick "×" button to reset search

### Search Fields by Page

**Users Page:**
- User name
- Email address
- User type

**Jobs Page:**
- Job title
- Company name
- Location
- Required skills

**Applications Page:**
- Job title
- Company name
- Applicant name
- Application status

### Search Tips

- Type partial words to get broader results
- Use specific terms to narrow down results
- Clear search to see all items again
- Search counts update in real-time

## Navigation

### Accessing Admin Dashboard

1. Go to `/login`
2. Enter admin credentials:
   - Email: `admin@admin.com`
   - Password: `admin123`
3. You'll be automatically redirected to `/dashboard/admin`

### Admin Navigation Flow

```
/dashboard/admin (Main Dashboard)
  ├── /dashboard/admin/users (User Management)
  ├── /dashboard/admin/jobs (Job Management)
  └── /dashboard/admin/applications (Application Management)
```

### Quick Navigation

- Use the "Back to Dashboard" button on each sub-page
- Click SmartHire Admin header to return to main dashboard
- Use browser back button for previous page

## Security Notes

⚠️ **Important Security Information:**

1. **Dummy Authentication**: This is a prototype with mock authentication
2. **Password Checking**: Only admin users have password verification
3. **No Encryption**: Passwords are not hashed or encrypted
4. **Production Warning**: DO NOT use this authentication system in production
5. **Admin Privileges**: Admin can view all system data

### For Production Deployment:

- Implement proper authentication (JWT, OAuth, etc.)
- Use password hashing (bcrypt, argon2, etc.)
- Add role-based access control (RBAC)
- Implement audit logging
- Add rate limiting
- Use HTTPS for all connections
- Secure admin routes with middleware
- Add session management

## Technical Implementation

### Frontend Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Components**: Shadcn UI
- **State**: React Hooks (useState, useEffect, useMemo)
- **Routing**: Next.js Navigation

### Backend Integration

- **API Base**: `http://localhost:8000`
- **Endpoints Used**:
  - `/workers` - Get all users
  - `/jobs` - Get all jobs
  - `/recruiter/applications` - Get applications

### Data Flow

1. Admin logs in with credentials
2. User data stored in localStorage
3. Protected routes check user_type === 'admin'
4. Dashboard fetches data from backend APIs
5. Live search filters data on frontend
6. Real-time updates with React state

### Component Structure

```
app/dashboard/admin/
├── page.tsx                 # Main dashboard
├── users/
│   └── page.tsx            # User management
├── jobs/
│   └── page.tsx            # Job management
└── applications/
    └── page.tsx            # Application management
```

## Troubleshooting

### Cannot Login as Admin

- Verify email is exactly: `admin@admin.com`
- Verify password is exactly: `admin123`
- Check backend is running on port 8000
- Check browser console for errors

### Search Not Working

- Ensure JavaScript is enabled
- Check browser console for errors
- Verify data is loading (check network tab)
- Try clearing browser cache

### Data Not Loading

- Ensure backend server is running
- Check API endpoint URLs
- Verify CORS settings
- Check browser console for network errors

### Blank Dashboard

- Check localStorage has user data
- Verify user_type is 'admin'
- Check console for authentication errors
- Try logging out and back in

## Future Enhancements

Potential admin features for future versions:

- User activation/deactivation
- Job approval workflow
- Content moderation
- Analytics and reporting
- System settings management
- Email notifications management
- Bulk operations
- Export data functionality
- Advanced filtering options
- Data visualization charts
- Audit logs viewer
- Performance monitoring

## Support

For issues or questions about the admin dashboard:

1. Check this documentation
2. Review browser console errors
3. Verify backend logs
4. Check API endpoint responses
5. Ensure all dependencies are installed

---

**Last Updated:** 2025-01-15  
**SmartHire Version:** 1.0.0  
**Admin Dashboard Version:** 1.0.0
