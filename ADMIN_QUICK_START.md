# 🚀 Quick Start: Admin Dashboard

## Instant Access

**Admin Credentials:**
```
Email: admin@admin.com
Password: admin123
```

## How to Start

### 1. Backend (Terminal 1)
```bash
cd smarthire-backend
python main.py
```

### 2. Frontend (Terminal 2)
```bash
npm run dev
```

### 3. Login as Admin
1. Open: `http://localhost:3000/login`
2. Enter admin credentials
3. You'll be redirected to admin dashboard automatically

## Admin Dashboard Pages

| Page | URL | Description |
|------|-----|-------------|
| **Main Dashboard** | `/dashboard/admin` | System overview, stats, recent activity |
| **User Management** | `/dashboard/admin/users` | View & search all users |
| **Job Management** | `/dashboard/admin/jobs` | Oversee all job postings |
| **Applications** | `/dashboard/admin/applications` | Monitor all applications |

## Live Search Feature

Every admin page has a powerful search bar:

**Users Page - Search by:**
- User name
- Email address
- User type

**Jobs Page - Search by:**
- Job title
- Company name
- Location
- Required skills

**Applications Page - Search by:**
- Job title
- Company name
- Applicant name
- Application status

**How it works:**
- Type anything → Results update instantly
- No page refresh needed
- Click "×" to clear search
- See result count in real-time

## What You Can Do

### 📊 View Statistics
- Total users (job seekers + recruiters)
- Active jobs vs total jobs
- Application counts by status
- Recent platform activity

### 👥 Manage Users
- See all registered users
- Search/filter in real-time
- View user types and registration dates
- Access user details

### 💼 Oversee Jobs
- Monitor all job postings
- Search by various criteria
- Check job status (active/inactive)
- View job details and requirements

### 📝 Track Applications
- See all applications across platform
- Filter by status, job, or applicant
- View match scores
- Monitor application progress

## Navigation Tips

✅ Use "Back to Dashboard" button on each page  
✅ Click quick action cards for fast navigation  
✅ Logout button is in the top-right  
✅ All pages are responsive (mobile-friendly)

## Need Help?

- 📖 Full guide: [ADMIN_GUIDE.md](./ADMIN_GUIDE.md)
- 📚 Complete docs: [GETTING_STARTED.md](./GETTING_STARTED.md)
- 📋 Implementation details: [ADMIN_IMPLEMENTATION_SUMMARY.md](./ADMIN_IMPLEMENTATION_SUMMARY.md)

## Test Users Available

Want to see the system from other perspectives?

**Job Seeker:**
- Email: `asifbhshawon71@gmail.com`
- Password: `anything` (dummy auth)

**Recruiter:**
- Sign up as recruiter at `/signup`
- Password: `anything` (dummy auth)

---

**Ready to go!** 🎉 Login with admin credentials and start exploring.
