# 🔑 SmartHire Login Credentials

All accounts use **dummy authentication** - any password works, but for consistency use the passwords listed below.

---

## 👤 Admin Account

**Email:** `admin@admin.com`  
**Password:** `admin123`  
**User Type:** Administrator  
**Access:** Full system oversight, user management, job management, application monitoring

---

## 💼 Job Seekers (3 Accounts)

### 1. Asif Shawon (AI Engineer)
**Email:** `asifbhshawon71@gmail.com`  
**Password:** `password123`  
**Title:** Full Stack AI Engineer  
**Experience:** 2 years  
**Location:** Dhaka, Bangladesh  
**Skills:** Python, Generative-AI, numpy, ollama, langgraph, langchain, C++, fastapi, Next.js, Node.js  
**Education:** BSc. in CSE from North South University  
**Applications:** 2 pending applications

---

### 2. Farhan Ahmed (Frontend Developer)
**Email:** `farhan.ahmed@email.com`  
**Password:** `password123`  
**Title:** Senior Frontend Developer  
**Experience:** 5 years  
**Location:** Banani, Dhaka  
**Skills:** React, TypeScript, Next.js, TailwindCSS, JavaScript, HTML, CSS, Redux, Material-UI, Jest, Figma  
**Education:** BSc in Computer Science & Engineering from BUET  
**Applications:**
- ✅ **Accepted** - Frontend Developer at SSL Wireless (95% match)
- 📋 **Reviewed** - Senior React Developer at BdJobs Limited (92% match)
- ❌ **Rejected** - DevOps Engineer at BdJobs Limited (45% match)

---

### 3. Tahsin Rahman (Full Stack Engineer)
**Email:** `tahsin.rahman@email.com`  
**Password:** `password123`  
**Title:** Full Stack Software Engineer  
**Experience:** 6 years  
**Location:** Gulshan, Dhaka  
**Skills:** Java, Spring Boot, Microservices, Docker, AWS, PostgreSQL, MongoDB, React, Node.js, Git, CI/CD  
**Education:** BSc in Software Engineering from IUT, Gazipur  
**Applications:**
- ✅ **Accepted** - Backend Engineer at SSL Wireless (85% match)
- 📋 **Reviewed** - Full Stack Engineer at BdJobs Limited (94% match)
- ⏳ **Pending** - DevOps Engineer at BdJobs Limited (88% match)
- ⏳ **Pending** - Mobile App Developer at SSL Wireless (52% match)

---

## 🏢 Recruiters/Companies (3 Accounts)

### 1. Hello Bangladesh
**Email:** `admin@hellobangladesh.com`  
**Password:** `password123`  
**Company:** Hello Bangladesh  
**Jobs Posted:** 0  
**Status:** Active recruiter, no jobs yet

---

### 2. BdJobs Limited
**Email:** `hr@bdjobs.com`  
**Password:** `password123`  
**Company:** BdJobs Limited  
**Location:** Dhaka, Bangladesh  
**Jobs Posted:** 3 active positions

#### Posted Jobs:
1. **Senior React Developer**
   - Experience: 4 years
   - Salary: ৳80,000 - ৳120,000
   - Location: Banani, Dhaka
   - Skills: React, TypeScript, Next.js, TailwindCSS, Redux, REST API
   - Applicants: 1 (Farhan Ahmed - reviewed)

2. **Full Stack Engineer**
   - Experience: 5 years
   - Salary: ৳90,000 - ৳140,000
   - Location: Gulshan, Dhaka
   - Skills: Java, Spring Boot, React, PostgreSQL, Docker, AWS
   - Applicants: 1 (Tahsin Rahman - reviewed)

3. **DevOps Engineer**
   - Experience: 3 years
   - Salary: ৳70,000 - ৳110,000
   - Location: Remote (Bangladesh)
   - Skills: Docker, AWS, CI/CD, Linux, Python, Jenkins
   - Applicants: 2 (Farhan - rejected, Tahsin - pending)

---

### 3. SSL Wireless
**Email:** `careers@sslwireless.com`  
**Password:** `password123`  
**Company:** SSL Wireless  
**Location:** Dhaka, Bangladesh  
**Jobs Posted:** 3 active positions

#### Posted Jobs:
1. **Mobile App Developer (Flutter)**
   - Experience: 3 years
   - Salary: ৳75,000 - ৳120,000
   - Location: Mohakhali, Dhaka
   - Skills: Flutter, Dart, REST API, Firebase, Android, iOS
   - Applicants: 1 (Tahsin Rahman - pending)

2. **Frontend Developer (React)**
   - Experience: 2 years
   - Salary: ৳50,000 - ৳80,000
   - Location: Dhanmondi, Dhaka
   - Skills: React, JavaScript, HTML, CSS, TailwindCSS, Figma
   - Applicants: 1 (Farhan Ahmed - accepted)

3. **Backend Engineer (Node.js)**
   - Experience: 4 years
   - Salary: ৳70,000 - ৳110,000
   - Location: Remote (Dhaka Based)
   - Skills: Node.js, Express, MongoDB, REST API, Microservices, Redis
   - Applicants: 1 (Tahsin Rahman - accepted)

---

## 🎯 Quick Test Scenarios

### Test as Job Seeker (Farhan Ahmed)
1. Login with `farhan.ahmed@email.com` / `password123`
2. View dashboard - see 3 applications with different statuses
3. Browse jobs - see AI recommendations
4. Edit profile - modify skills, bio, education
5. Apply to new jobs
6. Track application status

### Test as Job Seeker (Tahsin Rahman)
1. Login with `tahsin.rahman@email.com` / `password123`
2. View dashboard - see 4 applications
3. Check accepted jobs (2 positions)
4. Edit profile with extensive skills list
5. View match scores for each application

### Test as Recruiter (BdJobs Limited)
1. Login with `hr@bdjobs.com` / `password123`
2. View dashboard - see 3 active jobs
3. Manage job postings
4. View applicants for each position
5. Use AI to analyze candidates
6. Update application statuses
7. Post new jobs

### Test as Recruiter (SSL Wireless)
1. Login with `careers@sslwireless.com` / `password123`
2. View dashboard - see 3 active jobs
3. Check applicants across all positions
4. Analyze candidate fit with AI
5. Accept/reject applications
6. Edit job postings

### Test as Admin
1. Login with `admin@admin.com` / `admin123`
2. View system overview
3. Search and manage all users
4. Oversee all job postings
5. Monitor all applications
6. Use live search on all pages

---

## 📊 Data Summary

- **Total Users:** 7 (1 admin + 3 job seekers + 3 recruiters)
- **Total Job Seekers:** 3 (all with complete profiles)
- **Total Recruiters:** 3 (2 with jobs posted)
- **Total Jobs:** 6 (all active)
- **Total Applications:** 9 (various statuses)

---

## 🔐 Security Note

⚠️ **This is a prototype with dummy authentication!**

- Passwords are NOT checked (except for admin)
- No password hashing
- No real security measures
- For demonstration purposes only
- DO NOT use in production

For production, implement:
- Password hashing (bcrypt/argon2)
- JWT tokens
- Session management
- OAuth integration
- Rate limiting
- Security headers

---

## 🚀 Getting Started

1. Start backend: `cd smarthire-backend && python main.py`
2. Start frontend: `npm run dev`
3. Visit: `http://localhost:3000/login`
4. Use any credentials above
5. Explore the platform!

---

**Last Updated:** November 7, 2025  
**Total Accounts:** 7 ready-to-use accounts with complete data
