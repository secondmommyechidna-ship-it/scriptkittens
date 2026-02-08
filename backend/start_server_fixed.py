#!/usr/bin/env python3
"""
Script Kittens - Cheats Vault Backend
Professional upload system with database management
"""

import os
import json
import sqlite3
import hashlib
import uuid
import datetime
from pathlib import Path
from typing import Dict, List, Optional, Any
from functools import wraps
import mimetypes
import shutil
from flask import Flask, request, jsonify, send_from_directory, render_template_string
from werkzeug.utils import secure_filename
from werkzeug.exceptions import RequestEntityTooLarge
import logging

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler('cheats_vault.log'),
        logging.StreamHandler()
    ]
)

# Configuration
CONFIG = {
    'UPLOAD_FOLDER': 'uploads',
    'DATABASE': 'cheats_vault.db',
    'MAX_FILE_SIZE': 50 * 1024 * 1024,  # 50MB
    'ALLOWED_EXTENSIONS': {
        'python', '.py',
        'javascript', '.js',
        'lua', '.lua',
        'cpp', '.cpp',
        'c', '.csharp',
        'java', '.java',
        'zip', '.zip',
        'rar', '.rar',
        'txt', '.txt',
        'md', '.md'
    },
    'MIME_TYPES': {
        'text': ['text/plain', 'text/html', 'text/css', 'text/javascript', 'text/x-python', 'text/x-lua', 'text/x-c++src'],
        'application': ['application/zip', 'application/x-rar-compressed', 'application/x-python-code', 'application/javascript', 'application/x-lua'],
        'archive': ['application/zip', 'application/x-rar-compressed']
    }
}

# Data classes (simple without decorators)
class CodeEntry:
    def __init__(self, id: str, title: str, description: str, category: str, 
                 language: str, author: str, version: str, file_path: str, 
                 file_size: int, download_count: int, rating: float, 
                 tags: List[str], created_at: str, updated_at: str, 
                 featured: bool = False):
        self.id = id
        self.title = title
        self.description = description
        self.category = category
        self.language = language
        self.author = author
        self.version = version
        self.file_path = file_path
        self.file_size = file_size
        self.download_count = download_count
        self.rating = rating
        self.tags = tags
        self.created_at = created_at
        self.updated_at = updated_at
        self.featured = featured
    
    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'description': self.description,
            'category': self.category,
            'language': self.language,
            'author': self.author,
            'version': self.version,
            'file_path': self.file_path,
            'file_size': self.file_size,
            'download_count': self.download_count,
            'rating': self.rating,
            'tags': self.tags,
            'created_at': self.created_at,
            'updated_at': self.updated_at,
            'featured': self.featured
        }

class ProjectEntry:
    def __init__(self, id: str, title: str, description: str, category: str, 
                 language: str, author: str, version: str, file_path: str, 
                 file_size: int, download_count: int, rating: float, 
                 tags: List[str], created_at: str, updated_at: str, 
                 featured: bool = False, screenshots: List[str] = None, 
                 documentation: str = None):
        self.id = id
        self.title = title
        self.description = description
        self.category = category
        self.language = language
        self.author = author
        self.version = version
        self.file_path = file_path
        self.file_size = file_size
        self.download_count = download_count
        self.rating = rating
        self.tags = tags
        self.created_at = created_at
        self.updated_at = updated_at
        self.featured = featured
        self.screenshots = screenshots or []
        self.documentation = documentation
    
    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'description': self.description,
            'category': self.category,
            'language': self.language,
            'author': self.author,
            'version': self.version,
            'file_path': self.file_path,
            'file_size': self.file_size,
            'download_count': self.download_count,
            'rating': self.rating,
            'tags': self.tags,
            'created_at': self.created_at,
            'updated_at': self.updated_at,
            'featured': self.featured,
            'screenshots': self.screenshots,
            'documentation': self.documentation
        }

class DatabaseManager:
    def __init__(self, db_path: str):
        self.db_path = db_path
        self.init_database()
    
    def init_database(self):
        """Initialize SQLite database with proper schema"""
        try:
            conn = sqlite3.connect(self.db_path)
            cursor = conn.cursor()
            
            # Create codes table
            cursor.execute('''
                CREATE TABLE IF NOT EXISTS codes (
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
                )
            ''')
            
            # Create projects table
            cursor.execute('''
                CREATE TABLE IF NOT EXISTS projects (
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
                )
            ''')
            
            # Create indexes for better performance
            cursor.execute('CREATE INDEX IF NOT EXISTS idx_codes_category ON codes(category)')
            cursor.execute('CREATE INDEX IF NOT EXISTS idx_codes_language ON codes(language)')
            cursor.execute('CREATE INDEX IF NOT EXISTS idx_codes_featured ON codes(featured)')
            cursor.execute('CREATE INDEX IF NOT EXISTS idx_projects_category ON projects(category)')
            cursor.execute('CREATE INDEX IF NOT EXISTS idx_projects_featured ON projects(featured)')
            
            conn.commit()
            conn.close()
            logging.info("Database initialized successfully")
            
        except Exception as e:
            logging.error(f"Database initialization failed: {str(e)}")
            raise
    
    def get_connection(self):
        """Get database connection"""
        conn = sqlite3.connect(self.db_path)
        conn.row_factory = sqlite3.Row
        return conn
    
    def add_code(self, code: CodeEntry) -> bool:
        """Add a new code entry to database"""
        try:
            conn = self.get_connection()
            cursor = conn.cursor()
            
            cursor.execute('''
                INSERT INTO codes (
                    id, title, description, category, language, author, version,
                    file_path, file_size, download_count, rating, tags,
                    created_at, updated_at, featured
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ''', (
                code.id, code.title, code.description, code.category, code.language, code.author, code.version,
                code.file_path, code.file_size, code.download_count, code.rating, json.dumps(code.tags),
                code.created_at, code.updated_at, int(code.featured)
            ))
            
            conn.commit()
            conn.close()
            logging.info(f"Code added successfully: {code.title}")
            return True
            
        except Exception as e:
            logging.error(f"Failed to add code: {str(e)}")
            return False
    
    def add_project(self, project: ProjectEntry) -> bool:
        """Add a new project entry to database"""
        try:
            conn = self.get_connection()
            cursor = conn.cursor()
            
            cursor.execute('''
                INSERT INTO projects (
                    id, title, description, category, language, author, version,
                    file_path, file_size, download_count, rating, tags,
                    created_at, updated_at, featured, screenshots, documentation
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ''', (
                project.id, project.title, project.description, project.category, project.language, project.author, project.version,
                project.file_path, project.file_size, project.download_count, project.rating,
                json.dumps(project.tags), project.created_at, project.updated_at, int(project.featured),
                json.dumps(project.screenshots), project.documentation
            ))
            
            conn.commit()
            conn.close()
            logging.info(f"Project added successfully: {project.title}")
            return True
            
        except Exception as e:
            logging.error(f"Failed to add project: {str(e)}")
            return False
    
    def get_codes(self, category: str = None, language: str = None, 
                 featured_only: bool = False, limit: int = 50) -> List[CodeEntry]:
        """Get codes with optional filtering"""
        try:
            conn = self.get_connection()
            cursor = conn.cursor()
            
            query = "SELECT * FROM codes WHERE 1=1"
            params = []
            
            if category and category != 'all':
                query += " AND category = ?"
                params.append(category)
            
            if language and language != 'all':
                query += " AND language = ?"
                params.append(language)
            
            if featured_only:
                query += " AND featured = 1"
            
            query += " ORDER BY featured DESC, rating DESC, download_count DESC, created_at DESC LIMIT ?"
            params.append(limit)
            
            cursor.execute(query, params)
            rows = cursor.fetchall()
            conn.close()
            
            codes = []
            for row in rows:
                codes.append(CodeEntry(
                    id=row['id'],
                    title=row['title'],
                    description=row['description'],
                    category=row['category'],
                    language=row['language'],
                    author=row['author'],
                    version=row['version'],
                    file_path=row['file_path'],
                    file_size=row['file_size'],
                    download_count=row['download_count'],
                    rating=row['rating'],
                    tags=json.loads(row['tags']) if row['tags'] else [],
                    created_at=row['created_at'],
                    updated_at=row['updated_at'],
                    featured=bool(row['featured'])
                ))
            
            return codes
            
        except Exception as e:
            logging.error(f"Failed to get codes: {str(e)}")
            return []
    
    def get_projects(self, category: str = None, language: str = None,
                    featured_only: bool = False, limit: int = 20) -> List[ProjectEntry]:
        """Get projects with optional filtering"""
        try:
            conn = self.get_connection()
            cursor = conn.cursor()
            
            query = "SELECT * FROM projects WHERE 1=1"
            params = []
            
            if category and category != 'all':
                query += " AND category = ?"
                params.append(category)
            
            if language and language != 'all':
                query += " AND language = ?"
                params.append(language)
            
            if featured_only:
                query += " AND featured = 1"
            
            query += " ORDER BY featured DESC, rating DESC, download_count DESC, created_at DESC LIMIT ?"
            params.append(limit)
            
            cursor.execute(query, params)
            rows = cursor.fetchall()
            conn.close()
            
            projects = []
            for row in rows:
                projects.append(ProjectEntry(
                    id=row['id'],
                    title=row['title'],
                    description=row['description'],
                    category=row['category'],
                    language=row['language'],
                    author=row['author'],
                    version=row['version'],
                    file_path=row['file_path'],
                    file_size=row['file_size'],
                    download_count=row['download_count'],
                    rating=row['rating'],
                    tags=json.loads(row['tags']) if row['tags'] else [],
                    created_at=row['created_at'],
                    updated_at=row['updated_at'],
                    featured=bool(row['featured']),
                    screenshots=json.loads(row['screenshots']) if row['screenshots'] else [],
                    documentation=row['documentation']
                ))
            
            return projects
            
        except Exception as e:
            logging.error(f"Failed to get projects: {str(e)}")
            return []
    
    def increment_download_count(self, item_id: str, item_type: str) -> bool:
        """Increment download count for an item"""
        try:
            conn = self.get_connection()
            cursor = conn.cursor()
            
            table = 'codes' if item_type == 'code' else 'projects'
            cursor.execute(f'UPDATE {table} SET download_count = download_count + 1 WHERE id = ?', (item_id,))
            
            conn.commit()
            conn.close()
            return True
            
        except Exception as e:
            logging.error(f"Failed to increment download count: {str(e)}")
            return False
    
    def search_items(self, query: str, item_type: str = 'all') -> Dict[str, List]:
        """Search items by title, description, or tags"""
        try:
            conn = self.get_connection()
            cursor = conn.cursor()
            
            results = {'codes': [], 'projects': []}
            
            # Search codes
            if item_type in ['all', 'code']:
                cursor.execute('''
                    SELECT * FROM codes WHERE 
                    title LIKE ? OR 
                    description LIKE ? OR 
                    tags LIKE ?
                    ORDER BY featured DESC, rating DESC, download_count DESC
                    LIMIT 20
                ''', (f'%{query}%', f'%{query}%', f'%{query}%'))
                
                for row in cursor.fetchall():
                    results['codes'].append(CodeEntry(
                        id=row['id'],
                        title=row['title'],
                        description=row['description'],
                        category=row['category'],
                        language=row['language'],
                        author=row['author'],
                        version=row['version'],
                        file_path=row['file_path'],
                        file_size=row['file_size'],
                        download_count=row['download_count'],
                        rating=row['rating'],
                        tags=json.loads(row['tags']) if row['tags'] else [],
                        created_at=row['created_at'],
                        updated_at=row['updated_at'],
                        featured=bool(row['featured'])
                    ))
            
            # Search projects
            if item_type in ['all', 'project']:
                cursor.execute('''
                    SELECT * FROM projects WHERE 
                    title LIKE ? OR 
                    description LIKE ? OR 
                    tags LIKE ?
                    ORDER BY featured DESC, rating DESC, download_count DESC
                    LIMIT 10
                ''', (f'%{query}%', f'%{query}%', f'%{query}%'))
                
                for row in cursor.fetchall():
                    results['projects'].append(ProjectEntry(
                        id=row['id'],
                        title=row['title'],
                        description=row['description'],
                        category=row['category'],
                        language=row['language'],
                        author=row['author'],
                        version=row['version'],
                        file_path=row['file_path'],
                        file_size=row['file_size'],
                        download_count=row['download_count'],
                        rating=row['rating'],
                        tags=json.loads(row['tags']) if row['tags'] else [],
                        created_at=row['created_at'],
                        updated_at=row['updated_at'],
                        featured=bool(row['featured']),
                        screenshots=json.loads(row['screenshots']) if row['screenshots'] else [],
                        documentation=row['documentation']
                    ))
            
            conn.close()
            return results
            
        except Exception as e:
            logging.error(f"Search failed: {str(e)}")
            return {'codes': [], 'projects': []}

class UploadManager:
    def __init__(self, upload_folder: str, db_manager: DatabaseManager):
        self.upload_folder = Path(upload_folder)
        self.db_manager = db_manager
        self.ensure_upload_folder()
    
    def ensure_upload_folder(self):
        """Ensure upload folder exists"""
        self.upload_folder.mkdir(parents=True, exist_ok=True)
        (self.upload_folder / 'codes').mkdir(parents=True, exist_ok=True)
        (self.upload_folder / 'projects').mkdir(parents=True, exist_ok=True)
    
    def allowed_file(self, filename: str) -> bool:
        """Check if file is allowed"""
        ext = Path(filename).suffix.lower()
        return ext in CONFIG['ALLOWED_EXTENSIONS']
    
    def get_file_category(self, filename: str) -> str:
        """Determine category based on file extension"""
        ext = Path(filename).suffix.lower()
        if ext in ['.py', '.js', '.lua', '.cpp', '.c', '.cs', '.java']:
            return 'code'
        elif ext in ['.zip', '.rar']:
            return 'project'
        else:
            return 'other'
    
    def get_file_language(self, filename: str) -> str:
        """Determine programming language from file extension"""
        ext = Path(filename).suffix.lower()
        language_map = {
            '.py': 'python',
            '.js': 'javascript',
            '.lua': 'lua',
            '.cpp': 'cpp',
            '.c': 'c',
            '.cs': 'csharp',
            '.java': 'java'
        }
        return language_map.get(ext, 'other')
    
    def save_file(self, file, category: str, title: str, description: str, author: str = 'Anonymous') -> Dict[str, Any]:
        """Save uploaded file and add to database"""
        try:
            # Generate unique ID
            file_id = str(uuid.uuid4())
            
            # Secure filename
            filename = secure_filename(file.filename)
            if not self.allowed_file(filename):
                return {'success': False, 'error': 'File type not allowed'}
            
            # Create category folder
            category_folder = self.upload_folder / category
            category_folder.mkdir(parents=True, exist_ok=True)
            
            # Save file
            file_path = category_folder / filename
            file.save(file_path)
            
            # Get file info
            file_size = os.path.getsize(file_path)
            version = "1.0"
            
            # Create entry
            timestamp = datetime.datetime.now().isoformat()
            
            if category == 'code':
                entry = CodeEntry(
                    id=file_id, title=title, description=description, category=category,
                    language=self.get_file_language(filename), author=author, version=version,
                    file_path=str(file_path.relative_to(self.upload_folder)), file_size=file_size,
                    download_count=0, rating=0.0, tags=[],
                    created_at=timestamp, updated_at=timestamp, featured=False
                )
                success = self.db_manager.add_code(entry)
            else:
                entry = ProjectEntry(
                    id=file_id, title=title, description=description, category=category,
                    language=self.get_file_language(filename), author=author, version=version,
                    file_path=str(file_path.relative_to(self.upload_folder)), file_size=file_size,
                    download_count=0, rating=0.0, tags=[],
                    created_at=timestamp, updated_at=timestamp, featured=False
                )
                success = self.db_manager.add_project(entry)
            
            if success:
                return {
                    'success': True,
                    'id': file_id,
                    'title': title,
                    'category': category,
                    'language': self.get_file_language(filename),
                    'file_size': file_size,
                    'message': f'{category.title()} uploaded successfully'
                }
            else:
                return {'success': False, 'error': 'Failed to save to database'}
                
        except Exception as e:
            logging.error(f"File save failed: {str(e)}")
            return {'success': False, 'error': f'Upload failed: {str(e)}'}
    
    def handle_zip_upload(self, zip_file, title: str, description: str, author: str = 'Anonymous') -> Dict[str, Any]:
        """Handle ZIP file upload with multiple files"""
        try:
            import zipfile
            import tempfile
            
            # Create temporary directory for extraction
            with tempfile.TemporaryDirectory() as temp_dir:
                temp_path = Path(temp_dir)
                
                # Extract ZIP
                with zipfile.ZipFile(zip_file) as zf:
                    zf.extractall(temp_path)
                
                # Analyze extracted files
                files = list(temp_path.rglob('*'))
                main_files = [f for f in files if f.suffix in ['.py', '.js', '.lua', '.cpp', '.c', '.cs', '.java']]
                
                if not main_files:
                    return {'success': False, 'error': 'No valid code files found in ZIP'}
                
                # Create project entry
                project_id = str(uuid.uuid4())
                total_size = sum(os.path.getsize(f) for f in files)
                
                # Move files to permanent location
                project_folder = self.upload_folder / 'projects' / project_id
                project_folder.mkdir(parents=True, exist_ok=True)
                
                for file in files:
                    shutil.move(str(file), str(project_folder / file.name))
                
                # Create project entry
                entry = ProjectEntry(
                    id=project_id, title=title, description=description, category='project',
                    language='multiple', author=author, version='1.0',
                    file_path=str(project_folder.relative_to(self.upload_folder)), file_size=total_size,
                    download_count=0, rating=0.0, tags=[],
                    created_at=datetime.datetime.now().isoformat(), updated_at=datetime.datetime.now().isoformat(),
                    featured=False, screenshots=[], documentation='Multiple files included in this project'
                )
                
                success = self.db_manager.add_project(entry)
                
                if success:
                    return {
                        'success': True,
                        'id': project_id,
                        'title': title,
                        'category': 'project',
                        'file_count': len(files),
                        'file_size': total_size,
                        'message': f'Project uploaded successfully with {len(files)} files'
                    }
                else:
                    return {'success': False, 'error': 'Failed to save project to database'}
                    
        except Exception as e:
            logging.error(f"ZIP upload failed: {str(e)}")
            return {'success': False, 'error': f'ZIP upload failed: {str(e)}'}

# Initialize Flask app
app = Flask(__name__)
db_manager = DatabaseManager(CONFIG['DATABASE'])
upload_manager = UploadManager(CONFIG['UPLOAD_FOLDER'], db_manager)

# Error handlers
@app.errorhandler(404)
def not_found(error):
    return jsonify({'status': 'error', 'message': 'Resource not found'}), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({'status': 'error', 'message': 'Internal server error'}), 500

@app.errorhandler(413)
def too_large(error):
    return jsonify({'status': 'error', 'message': 'File too large'}), 413

# Main API endpoints
@app.route('/')
def index():
    """Main API endpoint"""
    return jsonify({
        'status': 'success',
        'message': 'Script Kittens Cheats Vault API',
        'version': '1.0.0',
        'endpoints': {
            'GET /api/codes': 'Get all codes',
            'GET /api/codes?category=python': 'Get codes by category',
            'GET /api/codes?language=javascript': 'Get codes by language',
            'GET /api/codes?featured=true': 'Get featured codes',
            'GET /api/projects': 'Get all projects',
            'GET /api/search?q=query': 'Search items',
            'POST /api/upload': 'Upload file/project',
            'GET /api/download/<item_id>/<item_type>': 'Download item'
        }
    })

@app.route('/api/codes')
def get_codes():
    """Get codes with optional filtering"""
    try:
        category = request.args.get('category', 'all')
        language = request.args.get('language', 'all')
        featured_only = request.args.get('featured', 'false').lower() == 'true'
        limit = int(request.args.get('limit', 50))
        
        codes = db_manager.get_codes(category, language, featured_only, limit)
        
        return jsonify({
            'status': 'success',
            'codes': [code.to_dict() for code in codes],
            'count': len(codes),
            'filters': {
                'category': category,
                'language': language,
                'featured': featured_only,
                'limit': limit
            }
        })
        
    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)}), 500

@app.route('/api/projects')
def get_projects():
    """Get projects with optional filtering"""
    try:
        category = request.args.get('category', 'all')
        language = request.args.get('language', 'all')
        featured_only = request.args.get('featured', 'false').lower() == 'true'
        limit = int(request.args.get('limit', 20))
        
        projects = db_manager.get_projects(category, language, featured_only, limit)
        
        return jsonify({
            'status': 'success',
            'projects': [project.to_dict() for project in projects],
            'count': len(projects),
            'filters': {
                'category': category,
                'language': language,
                'featured': featured_only,
                'limit': limit
            }
        })
        
    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)}), 500

@app.route('/api/search')
def search_items():
    """Search codes and projects"""
    try:
        query = request.args.get('q', '').strip()
        if not query:
            return jsonify({'status': 'error', 'message': 'Query parameter is required'}), 400
        
        results = db_manager.search_items(query, request.args.get('type', 'all'))
        
        return jsonify({
            'status': 'success',
            'query': query,
            'results': results,
            'count': len(results.get('codes', [])) + len(results.get('projects', []))
        })
        
    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)}), 500

@app.route('/api/upload', methods=['POST'])
def upload_file():
    """Handle file upload"""
    try:
        if 'file' not in request.files:
            return jsonify({'status': 'error', 'message': 'No file provided'}), 400
        
        file = request.files['file']
        title = request.form.get('title', '').strip()
        description = request.form.get('description', '').strip()
        author = request.form.get('author', 'Anonymous').strip()
        
        if not title:
            return jsonify({'status': 'error', 'message': 'Title is required'}), 400
        
        # Check file size
        file_content = file.read()
        if len(file_content) > CONFIG['MAX_FILE_SIZE']:
            return jsonify({'status': 'error', 'message': 'File too large (max 50MB)'}), 413
        
        file.seek(0)  # Reset file pointer
        
        # Handle ZIP files
        if file.filename.lower().endswith('.zip'):
            result = upload_manager.handle_zip_upload(file, title, description, author)
        else:
            result = upload_manager.save_file(file, upload_manager.get_file_category(file.filename), title, description, author)
        
        return jsonify(result)
        
    except RequestEntityTooLarge:
        return jsonify({'status': 'error', 'message': 'File too large (max 50MB)'}), 413
    except Exception as e:
        logging.error(f"Upload error: {str(e)}")
        return jsonify({'status': 'error', 'message': f'Upload failed: {str(e)}'}), 500

@app.route('/api/download/<item_id>/<item_type>')
def download_item(item_id: str, item_type: str):
    """Download file or project"""
    try:
        if item_type == 'code':
            conn = db_manager.get_connection()
            cursor = conn.cursor()
            cursor.execute('SELECT file_path, title FROM codes WHERE id = ?', (item_id,))
            result = cursor.fetchone()
            conn.close()
            
            if not result:
                return jsonify({'status': 'error', 'message': 'Item not found'}), 404
            
            file_path = Path(CONFIG['UPLOAD_FOLDER']) / result['file_path']
            if not file_path.exists():
                return jsonify({'status': 'error', 'message': 'File not found'}), 404
            
            # Increment download count
            db_manager.increment_download_count(item_id, 'code')
            
            return send_from_directory(
                str(file_path.parent),
                result['title'],
                as_attachment=True,
                mimetype='application/octet-stream'
            )
            
        elif item_type == 'project':
            conn = db_manager.get_connection()
            cursor = conn.cursor()
            cursor.execute('SELECT file_path, title FROM projects WHERE id = ?', (item_id,))
            result = cursor.fetchone()
            conn.close()
            
            if not result:
                return jsonify({'status': 'error', 'message': 'Project not found'}), 404
            
            project_path = Path(CONFIG['UPLOAD_FOLDER']) / result['file_path']
            if not project_path.exists():
                return jsonify({'status': 'error', 'message': 'Project not found'}), 404
            
            # Increment download count
            db_manager.increment_download_count(item_id, 'project')
            
            # Create ZIP of project files
            import zipfile
            import tempfile
            
            zip_path = Path(tempfile.gettempdir()) / f"{item_id}.zip"
            with zipfile.ZipFile(zip_path, 'w', zipfile.ZIP_DEFLATED) as zf:
                for file_path in project_path.rglob('*'):
                    zf.write(file_path, file_path.name)
            
            return send_from_directory(
                str(zip_path.parent),
                zip_path.name,
                as_attachment=True,
                mimetype='application/zip'
            )
            
        else:
            return jsonify({'status': 'error', 'message': 'Invalid item type'}), 400
            
    except Exception as e:
        logging.error(f"Download error: {str(e)}")
        return jsonify({'status': 'error', 'message': f'Download failed: {str(e)}'}), 500

@app.route('/api/stats')
def get_stats():
    """Get platform statistics"""
    try:
        conn = db_manager.get_connection()
        cursor = conn.cursor()
        
        # Get counts
        cursor.execute("SELECT COUNT(*) as count FROM codes")
        total_codes = cursor.fetchone()['count']
        
        cursor.execute("SELECT COUNT(*) as count FROM projects")
        total_projects = cursor.fetchone()['count']
        
        # Get downloads
        cursor.execute("SELECT SUM(download_count) as total FROM codes")
        code_downloads = cursor.fetchone()['total'] or 0
        
        cursor.execute("SELECT SUM(download_count) as total FROM projects")
        project_downloads = cursor.fetchone()['total'] or 0
        
        # Get featured counts
        cursor.execute("SELECT COUNT(*) as count FROM codes WHERE featured = 1")
        featured_codes = cursor.fetchone()['count']
        
        cursor.execute("SELECT COUNT(*) as count FROM projects WHERE featured = 1")
        featured_projects = cursor.fetchone()['count']
        
        conn.close()
        
        return jsonify({
            'status': 'success',
            'stats': {
                'total_codes': total_codes,
                'total_projects': total_projects,
                'total_downloads': code_downloads + project_downloads,
                'featured_codes': featured_codes,
                'featured_projects': featured_projects
            }
        })
        
    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)}), 500

def check_python_version():
    """Check if Python version is compatible"""
    version = sys.version_info
    if version.major < 3 or (version.major == 3 and version.minor < 8):
        print("Python 3.8+ is required")
        print(f"   Current version: {version.major}.{version.minor}.{version.micro}")
        print("   Please upgrade Python: https://www.python.org/downloads/")
        return False
    return True

def check_dependencies():
    """Check if required packages are installed"""
    required_packages = [
        'flask', 'flask_cors', 'werkzeug', 
        'sqlalchemy', 'gunicorn'
    ]
    
    missing_packages = []
    for package in required_packages:
        try:
            __import__(package.replace('-', '_'))
        except ImportError:
            missing_packages.append(package)
    
    if missing_packages:
        print("Missing required packages:")
        for package in missing_packages:
            print(f"   {package}")
        print("\nInstall missing packages:")
        print(f"   pip install {' '.join(missing_packages)}")
        return False
    
    print("All dependencies are installed")
    return True

def create_directories():
    """Create required directories"""
    directories = ['uploads', 'uploads/codes', 'uploads/projects', 'logs']
    
    for directory in directories:
        if not os.path.exists(directory):
            try:
                os.makedirs(directory, exist_ok=True)
                print(f"Created directory: {directory}")
            except Exception as e:
                print(f"Failed to create directory {directory}: {e}")
                return False
    
    print("All directories are ready")
    return True

def check_port_availability(port):
    """Check if port is available"""
    import socket
    
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            s.bind(('localhost', port))
            return True
    except OSError:
        return False

def start_server():
    """Start the Flask server"""
    port = 5000
    
    if not check_port_availability(port):
        print(f"Port {port} is already in use")
        print("Please stop the existing server or use a different port")
        return False
    
    print("Starting Script Kittens Cheats Vault Backend...")
    print(f"Server: http://localhost:{port}")
    print(f"API Documentation: http://localhost:{port}/api")
    print("Logs: tail -f cheats_vault.log")
    print("\nPress Ctrl+C to stop the server")
    
    try:
        # Use gunicorn for production-like deployment
        subprocess.run([
            sys.executable, '-m', 'gunicorn',
            '--bind', f'0.0.0.0:{port}',
            '--workers', '4',
            '--timeout', '120',
            '--access-logfile', '-',
            '--error-logfile', '-',
            '--log-level', 'info',
            'backend:app'
        ])
    except KeyboardInterrupt:
        print("\nServer stopped by user")
    except Exception as e:
        print(f"Failed to start server: {e}")
        return False
    
    return True

def main():
    """Main startup function"""
    print("Script Kittens Cheats Vault - Backend Setup")
    print("=" * 50)
    
    # System checks
    print("System checks...")
    if not check_python_version():
        return
    if not check_dependencies():
        return
    if not create_directories():
        return
    if not setup_database():
        return
    
    print("\nAll checks passed!")
    print("=" * 50)
    
    # Start server
    start_server()

if __name__ == '__main__':
    main()
