#!/usr/bin/env python3
"""
Script Kittens Cheats Vault - Startup Script
Professional backend initialization and management
"""

import os
import sys
import subprocess
import sqlite3
from pathlib import Path

def check_python_version():
    """Check if Python version is compatible"""
    version = sys.version_info
    if version.major < 3 or (version.major == 3 and version.minor < 8):
        print("❌ Python 3.8+ is required")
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
        print("❌ Missing required packages:")
        for package in missing_packages:
            print(f"   {package}")
        print("\n📦 Install missing packages:")
        print(f"   pip install {' '.join(missing_packages)}")
        return False
    
    print("✅ All dependencies are installed")
    return True

def setup_database():
    """Initialize database with proper schema"""
    db_path = 'cheats_vault.db'
    
    if not os.path.exists(db_path):
        print("🗄️ Creating new database...")
        try:
            conn = sqlite3.connect(db_path)
            cursor = conn.cursor()
            
            # Create codes table
            cursor.execute('''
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
                )
            ''')
            
            # Create projects table
            cursor.execute('''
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
                )
            ''')
            
            # Create indexes
            cursor.execute('CREATE INDEX idx_codes_category ON codes(category)')
            cursor.execute('CREATE INDEX idx_codes_language ON codes(language)')
            cursor.execute('CREATE INDEX idx_codes_featured ON codes(featured)')
            cursor.execute('CREATE INDEX idx_projects_category ON projects(category)')
            cursor.execute('CREATE INDEX idx_projects_featured ON projects(featured)')
            
            conn.commit()
            conn.close()
            print("✅ Database initialized successfully")
            
        except Exception as e:
            print(f"❌ Database initialization failed: {e}")
            return False
    
    else:
        print("✅ Database already exists")
    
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
