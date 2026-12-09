# 🚀 CareerSync AI

<div align="center">

![CareerSync AI](https://img.shields.io/badge/AI-Powered-blue?style=for-the-badge)
![PHP](https://img.shields.io/badge/PHP-8.5.1-777BB4?style=for-the-badge&logo=php&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-9.5.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker&logoColor=white)

**Sync Your Skills with Perfect Opportunities**

An AI-powered resume analysis and job matching platform that uses Google Gemini AI to intelligently match job seekers with their ideal positions.

[Features](#-features) • [Demo](#-demo) • [Installation](#-installation) • [Tech Stack](#-tech-stack) • [Documentation](#-documentation)

</div>

---

## 📋 Overview

CareerSync AI is a comprehensive web application that revolutionizes the job search and recruitment process by leveraging artificial intelligence. The platform analyzes resumes, extracts skills automatically, and calculates compatibility scores between job seekers and job postings.

### 🎯 Key Highlights

- **AI-Powered Resume Analysis**: Automatically extract skills, strengths, and weaknesses from uploaded resumes
- **Smart Job Matching**: Calculate compatibility scores between candidates and job postings
- **Dual User Roles**: Separate interfaces for job seekers and employers
- **Real-time Insights**: Get instant feedback on resume quality and job matches
- **Secure & Scalable**: Built with modern security practices and Docker support

---

## ✨ Features

### For Job Seekers

- 📄 **Resume Upload & Analysis**
  - Upload PDF or TXT resumes
  - AI extracts skills, experience, and qualifications
  - Get personalized feedback and improvement suggestions

- 🎯 **Smart Job Matching**
  - View compatibility scores for all available jobs
  - See matched skills and missing requirements
  - Get AI-powered recommendations

- 📊 **Dashboard Analytics**
  - Track application status
  - View top job matches
  - Monitor profile strength

### For Employers

- 💼 **Job Posting Management**
  - Create and manage job listings
  - Define required skills and qualifications
  - Set application deadlines

- 👥 **Candidate Discovery**
  - View AI-ranked candidates for each position
  - See compatibility scores and matched skills
  - Review applications efficiently

- 📈 **Recruitment Analytics**
  - Track application statistics
  - Monitor candidate quality
  - Optimize job descriptions

### Admin Features

- 🔧 **System Management**
  - User management
  - Platform analytics
  - Activity monitoring

---

## 🎬 Demo

### Job Seeker Flow

1. **Sign Up** → Create account as job seeker
2. **Upload Resume** → AI analyzes and extracts skills
3. **Browse Jobs** → View compatibility scores
4. **Apply** → Submit applications to best matches

### Employer Flow

1. **Sign Up** → Create account as employer
2. **Post Job** → Define requirements and skills
3. **Review Candidates** → See AI-ranked applicants
4. **Manage Applications** → Track recruitment pipeline

---

## 🛠️ Tech Stack

### Backend
- **PHP 8.5.1** - Server-side logic with OOP architecture
- **MySQL 9.5.0** - Relational database with optimized schema
- **Apache** - Web server
- **PDO** - Database abstraction layer

### AI & APIs
- **Google Gemini AI 2.5 Flash** - Resume analysis and job matching
- **cURL** - HTTP client for API requests

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with custom properties
- **JavaScript** - Interactive UI components
- **Google Fonts (Inter)** - Typography

### DevOps & Tools
- **Docker & Docker Compose** - Containerization
- **Git** - Version control
- **Poppler-utils** - PDF text extraction

### Security
- **bcrypt** - Password hashing
- **Prepared Statements** - SQL injection prevention
- **XSS Protection** - Output sanitization
- **Session Management** - Secure authentication

---

## 📦 Installation

### Prerequisites

- PHP 8.0 or higher
- MySQL 5.7 or higher
- Composer (optional)
- Google Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))

### Option 1: Docker Deployment (Recommended)

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/CareerSync-AI.git
cd CareerSync-AI

# Copy environment configuration
cp .env.docker .env

# Add your Gemini API key to .env
nano .env

# Start Docker containers
docker-compose up -d

# Access the application
open http://localhost:8080
```

### Option 2: Manual Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/CareerSync-AI.git
cd CareerSync-AI

# Copy environment configuration
cp .env.example .env

# Configure your database and API key in .env
nano .env

# Import database schema
mysql -u your_user -p your_database < database/schema.sql

# Import seed data (optional)
mysql -u your_user -p your_database < database/seed_data.sql

# Set up file permissions
chmod -R 755 uploads/
chmod -R 755 config/

# Configure your web server to point to the project directory
# For Apache, update your virtual host configuration
```

### Environment Configuration

Edit `.env` file with your credentials:

```env
# Database Configuration
DB_HOST=localhost
DB_NAME=careersync_ai
DB_USER=your_username
DB_PASS=your_password

# Google Gemini AI API Key
GEMINI_API_KEY=your_api_key_here

# Application URL
APP_URL=http://localhost

# File Upload Settings
MAX_FILE_SIZE=5242880
UPLOAD_DIR=uploads/resumes
```

---

## 🚀 Usage

### Default Admin Account

After installation, you can log in with the default admin account:

- **Email**: `admin@careersync.ai`
- **Password**: `admin123`

> ⚠️ **Important**: Change the admin password immediately after first login!

### Creating Your First Job Seeker Account

1. Navigate to `/views/auth/register.php`
2. Select "Job Seeker" role
3. Fill in your details
4. Upload your resume
5. View AI analysis and job matches

### Creating Your First Employer Account

1. Navigate to `/views/auth/register.php`
2. Select "Employer" role
3. Fill in company details
4. Post your first job
5. Review AI-matched candidates

---

## 📁 Project Structure

```
CareerSync-AI/
├── api/                    # API endpoints
├── assets/                 # Static assets (CSS, images)
│   └── css/
│       └── style.css
├── config/                 # Configuration files
│   ├── config.php         # Main configuration
│   ├── Database.php       # Database connection
│   └── EnvLoader.php      # Environment loader
├── database/              # Database files
│   ├── schema.sql         # Database schema
│   └── seed_data.sql      # Sample data
├── models/                # Data models
│   ├── User.php
│   ├── Resume.php
│   ├── Job.php
│   ├── Application.php
│   └── AIScore.php
├── services/              # Business logic
│   └── AIService.php      # Google Gemini integration
├── uploads/               # File uploads
│   └── resumes/
├── views/                 # UI templates
│   ├── auth/             # Authentication pages
│   ├── dashboard.php     # User dashboard
│   ├── jobs/             # Job listings
│   ├── resume/           # Resume management
│   └── applications/     # Application tracking
├── .env.example          # Environment template
├── docker-compose.yml    # Docker configuration
├── Dockerfile            # Docker image definition
└── index.php             # Landing page
```

---

## 🔧 Configuration

### Database Schema

The application uses 7 main tables:

- `users` - User accounts (job seekers, employers, admins)
- `resumes` - Uploaded resumes and AI analysis
- `jobs` - Job postings
- `applications` - Job applications
- `ai_scores` - AI-generated match scores
- `notifications` - User notifications
- `activity_logs` - System activity tracking

### AI Configuration

The Google Gemini AI integration can be customized in `services/AIService.php`:

```php
'generationConfig' => [
    'temperature' => 0.7,      // Creativity (0-1)
    'topK' => 40,              // Token selection
    'topP' => 0.95,            // Nucleus sampling
    'maxOutputTokens' => 2048  // Response length
]
```

---

## 🔒 Security Features

- ✅ **Password Hashing**: bcrypt with cost factor 10
- ✅ **SQL Injection Prevention**: PDO prepared statements
- ✅ **XSS Protection**: htmlspecialchars output sanitization
- ✅ **Session Security**: Secure session management
- ✅ **File Upload Validation**: Type and size restrictions
- ✅ **Environment Variables**: Sensitive data protection
- ✅ **CSRF Protection**: Token-based form validation

---

## 📊 Database Schema

```sql
-- Core Tables
users (id, name, email, password_hash, role, created_at)
resumes (id, user_id, resume_text, extracted_skills, ai_feedback)
jobs (id, employer_id, title, description, required_skills)
applications (id, user_id, job_id, status, applied_at)
ai_scores (id, user_id, job_id, match_percentage, matched_skills)
```

See [database/schema.sql](database/schema.sql) for complete schema.

---

## 🐳 Docker Deployment

### Quick Start

```bash
docker-compose up -d
```

### Services

- **Web Server**: http://localhost:8080
- **MySQL**: localhost:3307

### Docker Commands

```bash
# View logs
docker-compose logs -f

# Restart services
docker-compose restart

# Stop services
docker-compose down

# Rebuild
docker-compose up -d --build
```

See [DOCKER_DEPLOYMENT.md](DOCKER_DEPLOYMENT.md) for detailed Docker documentation.

---


## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Your Name**

- GitHub: [KhurramIftikhar](https://github.com/khurramIftikhar)
- GitHub: [TayyabAbbas802](https://github.com/YOUR_USERNAME)

---

## 🙏 Acknowledgments

- [Google Gemini AI](https://ai.google.dev/) - AI-powered resume analysis
- [PHP](https://www.php.net/) - Server-side scripting
- [MySQL](https://www.mysql.com/) - Database management
- [Docker](https://www.docker.com/) - Containerization platform

---

## 📞 Support

For issues and questions:

- 📧 Email: khurramcoolest@gmail.com
- 📧 Email: tayyab.abbas8355@gmail.com

---

## 🗺️ Roadmap

- [ ] Email notifications for application updates
- [ ] Advanced search and filtering
- [ ] Resume templates and builder
- [ ] Video interview integration
- [ ] Mobile application (iOS/Android)
- [ ] Multi-language support
- [ ] Analytics dashboard for employers
- [ ] API for third-party integrations

---

<div align="center">

**Made with ❤️ using PHP, MySQL, and Google Gemini AI**

⭐ Star this repository if you find it helpful!

</div>
