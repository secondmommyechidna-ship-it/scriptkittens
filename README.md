# 🎯 Script Kittens Cheats Vault Backend

A professional, production-ready backend system for managing and serving cheat codes and projects.

## 🚀 Features

### 📁 **File Management**
- **Multi-format support** - Python, JavaScript, Lua, C++, C#, Java
- **ZIP project uploads** - Automatic extraction and organization
- **File validation** - Size limits, type checking, security scanning
- **Organized storage** - Automatic categorization and metadata

### 🗄️ **Database System**
- **SQLite database** - Lightweight, fast, and reliable
- **Full-text search** - Search titles, descriptions, and tags
- **Advanced filtering** - By category, language, featured status
- **Download tracking** - Automatic download count analytics
- **Rating system** - Community feedback integration

### 🌐 **REST API**
- **Professional endpoints** - Well-documented, versioned API
- **Error handling** - Comprehensive error responses and logging
- **CORS support** - Cross-origin requests handled
- **File downloads** - Secure file serving with download tracking

### 📊 **Analytics & Statistics**
- **Real-time stats** - Total codes, projects, downloads
- **Featured content** - Highlighted items management
- **Search analytics** - Query tracking and popular searches
- **Performance monitoring** - Request logging and error tracking

## 📋 **API Endpoints**

### 📁 **Codes Management**
```
GET    /api/codes                    # Get all codes
GET    /api/codes?category=python   # Filter by category
GET    /api/codes?language=javascript # Filter by language
GET    /api/codes?featured=true        # Get featured codes
GET    /api/search?q=query&types=code  # Search codes
```

### 📦 **Projects Management**
```
GET    /api/projects                 # Get all projects
GET    /api/projects?category=tools   # Filter by category
GET    /api/projects?featured=true      # Get featured projects
GET    /api/search?q=query&types=project # Search projects
```

### 📤 **Upload System**
```
POST   /api/upload                 # Upload single file
POST   /api/upload                 # Upload ZIP project
```
**Upload Fields:**
- `file` - File data (max 50MB)
- `title` - Required title
- `description` - Detailed description
- `author` - Author name (optional)

### 📥 **Download System**
```
GET    /api/download/<id>/code     # Download code file
GET    /api/download/<id>/project  # Download project ZIP
```

### 📊 **Analytics**
```
GET    /api/stats                  # Platform statistics
```

## 🛠️ **Installation & Setup**

### **Prerequisites**
- Python 3.8+ 
- pip (Python package manager)

### **Quick Start**
```bash
# 1. Clone or download the files
git clone <repository-url>
cd script-kittens-backend

# 2. Install dependencies
pip install -r requirements.txt

# 3. Start the server
python start_server.py
```

### **Manual Setup**
```bash
# Install dependencies
pip install Flask Flask-CORS Werkzeug SQLAlchemy python-dotenv gunicorn

# Start development server
python backend.py

# Start production server
gunicorn --bind 0.0.0.0:5000 --workers 4 backend:app
```

## 📁 **File Structure**
```
script-kittens-backend/
├── backend.py              # Main Flask application
├── start_server.py         # Startup script with system checks
├── requirements.txt         # Python dependencies
├── .env                   # Configuration file
├── uploads/                # File storage directory
│   ├── codes/            # Individual code files
│   └── projects/          # Project directories
├── cheats_vault.db         # SQLite database
└── cheats_vault.log         # Application logs
```

## 🔧 **Configuration**

### **Environment Variables (.env)**
```bash
DATABASE=cheats_vault.db
UPLOAD_FOLDER=uploads
MAX_FILE_SIZE=52428800
HOST=0.0.0.0
PORT=5000
DEBUG=False
SECRET_KEY=your-secret-key
CORS_ORIGINS=http://localhost:3000,https://scriptkittens.com
```

## 📊 **Database Schema**

### **Codes Table**
```sql
CREATE TABLE codes (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    category TEXT NOT NULL,
    language TEXT NOT NULL,
    author TEXT NOT NULL,
    version TEXT NOT NULL,
    file_path TEXT NOT NULL,
    file_size INTEGER NOT NULL,
    download_count INTEGER DEFAULT 0,
    rating REAL DEFAULT 0.0,
    tags TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    featured INTEGER DEFAULT 0
);
```

### **Projects Table**
```sql
CREATE TABLE projects (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    category TEXT NOT NULL,
    language TEXT NOT NULL,
    author TEXT NOT NULL,
    version TEXT NOT NULL,
    file_path TEXT NOT NULL,
    file_size INTEGER NOT NULL,
    download_count INTEGER DEFAULT 0,
    rating REAL DEFAULT 0.0,
    tags TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    featured INTEGER DEFAULT 0,
    screenshots TEXT,
    documentation TEXT
);
```

## 🔍 **Security Features**

### **File Upload Security**
- **File type validation** - Only allowed extensions
- **Size limits** - Maximum 50MB per file
- **Secure filenames** - Sanitized file names
- **Path validation** - Prevent directory traversal
- **MIME type checking** - Verify file content types

### **API Security**
- **CORS configuration** - Configurable origins
- **Input validation** - Request parameter validation
- **SQL injection protection** - Parameterized queries
- **Rate limiting** - Prevent abuse (configurable)
- **Error handling** - Secure error responses

## 📝 **Logging & Monitoring**

### **Log Levels**
- `INFO` - General operations
- `ERROR` - Errors and exceptions
- `DEBUG` - Detailed debugging (development only)

### **Log Format**
```
2024-01-15 10:30:15 - backend - INFO - Database initialized successfully
2024-01-15 10:30:16 - backend - ERROR - Upload failed: File too large
```

## 🚀 **API Response Format**

### **Success Response**
```json
{
    "status": "success",
    "data": { ... },
    "message": "Operation completed successfully"
}
```

### **Error Response**
```json
{
    "status": "error",
    "message": "Detailed error description",
    "error_code": "VALIDATION_ERROR"
}
```

## 🔧 **Development**

### **Local Development**
```bash
# Run with debug mode
DEBUG=True python backend.py

# Enable detailed logging
LOG_LEVEL=DEBUG python start_server.py
```

### **Testing**
```bash
# Test API endpoints
curl http://localhost:5000/api/codes
curl -X POST -F "title=Test" http://localhost:5000/api/upload

# Search functionality
curl "http://localhost:5000/api/search?q=python"
```

## 📦 **Deployment**

### **Production Setup**
```bash
# Using Gunicorn (recommended)
gunicorn --bind 0.0.0.0:5000 --workers 4 --timeout 120 backend:app

# Using systemd (Linux)
sudo systemctl start script-kittens
sudo systemctl enable script-kittens
```

### **Docker Deployment**
```dockerfile
FROM python:3.9-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
EXPOSE 5000
CMD ["gunicorn", "--bind", "0.0.0.0:5000", "--workers", "4", "backend:app"]
```

## 🔧 **Configuration Options**

### **Upload Settings**
- `MAX_FILE_SIZE`: Maximum file size in bytes (default: 50MB)
- `ALLOWED_EXTENSIONS`: List of permitted file extensions
- `UPLOAD_FOLDER`: Directory for uploaded files

### **Database Settings**
- `DATABASE`: SQLite database file path
- Auto-creation with proper schema
- Indexes for performance optimization

### **Server Settings**
- `HOST`: Server bind address
- `PORT`: Server port (default: 5000)
- `WORKERS`: Number of worker processes (default: 4)
- `TIMEOUT`: Request timeout in seconds (default: 120)

## 🎯 **Best Practices**

### **Security**
- Always validate user input
- Use parameterized database queries
- Implement rate limiting in production
- Keep dependencies updated
- Use HTTPS in production
- Regular security audits

### **Performance**
- Use database indexes for frequent queries
- Implement caching for static content
- Optimize database queries
- Monitor memory usage
- Use connection pooling

### **Monitoring**
- Track key metrics (uploads, downloads, errors)
- Set up alerting for critical issues
- Regular log rotation
- Performance monitoring integration

## 🎮 **Frontend Integration**

### **JavaScript Example**
```javascript
// Upload file
const formData = new FormData();
formData.append('file', fileInput.files[0]);
formData.append('title', 'My Awesome Code');
formData.append('description', 'This code does amazing things');
formData.append('author', 'YourName');

fetch('/api/upload', {
    method: 'POST',
    body: formData
})
.then(response => response.json())
.then(data => console.log(data));

// Get codes
fetch('/api/codes?category=python&featured=true')
.then(response => response.json())
.then(data => {
    data.codes.forEach(code => {
        console.log(code.title, code.language);
    });
});

// Search
fetch('/api/search?q=python&type=code')
.then(response => response.json())
.then(data => {
    console.log('Search results:', data.results);
});
});
```

## 🐛 **Troubleshooting**

### **Common Issues**
1. **Port already in use** - Kill existing process or change port
2. **Database locked** - Check for other processes using the database
3. **Permission denied** - Check file permissions on upload directory
4. **Import errors** - Ensure all dependencies are installed

### **Debug Mode**
```bash
# Enable debug logging
export DEBUG=True
export LOG_LEVEL=DEBUG

# Run with verbose output
python -v backend.py
```

## 📞 **Support**

### **Documentation**
- Full API documentation: `http://localhost:5000/api`
- Interactive API explorer with examples
- Real-time server status and health checks

### **Community**
- GitHub Issues: Report bugs and request features
- Discord Community: Join discussions and get help
- Wiki: Comprehensive guides and tutorials

---

## 🎯 **Script Kittens Cheats Vault**

Professional backend system for managing and distributing gaming tools and scripts.
Built with ❤️ for the gaming community.

**Version**: 1.0.0  
**Last Updated**: 2024-01-15
