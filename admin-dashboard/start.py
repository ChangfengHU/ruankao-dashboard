#!/usr/bin/env python3
"""
软考助手智能处理系统启动脚本
"""

import os
import sys
import subprocess
import argparse
import logging
from pathlib import Path

# 设置日志
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

def check_python_version():
    """检查Python版本"""
    if sys.version_info < (3, 8):
        logger.error("需要Python 3.8或更高版本")
        sys.exit(1)
    logger.info(f"Python版本检查通过: {sys.version}")

def install_dependencies():
    """安装依赖"""
    logger.info("正在安装Python依赖...")
    
    try:
        subprocess.run([
            sys.executable, "-m", "pip", "install", "-r", "requirements.txt"
        ], check=True, cwd="backend")
        logger.info("依赖安装完成")
    except subprocess.CalledProcessError as e:
        logger.error(f"依赖安装失败: {e}")
        sys.exit(1)

def setup_environment():
    """设置环境"""
    logger.info("设置环境变量...")
    
    # 创建必要的目录
    os.makedirs("backend/uploads", exist_ok=True)
    os.makedirs("backend/logs", exist_ok=True)
    os.makedirs("backend/data", exist_ok=True)
    
    # 创建.env文件（如果不存在）
    env_file = Path("backend/.env")
    if not env_file.exists():
        env_content = """
# DeepSeek API配置
DEEPSEEK_API_KEY=your-deepseek-api-key-here
DEEPSEEK_API_BASE=https://api.deepseek.com/v1

# 数据库配置
DATABASE_URL=sqlite:///./data/ruankao.db
REDIS_URL=redis://localhost:6379

# 系统配置
DEBUG=true
LOG_LEVEL=INFO
MAX_UPLOAD_SIZE=50MB
MAX_CONCURRENT_TASKS=10

# CORS配置
ALLOWED_ORIGINS=["http://localhost:3001", "http://localhost:3000"]
""".strip()
        
        env_file.write_text(env_content)
        logger.info("创建了默认的.env配置文件，请根据需要修改")

def start_backend_server(host="0.0.0.0", port=8000, reload=True):
    """启动后端服务器"""
    logger.info(f"启动FastAPI服务器 (http://{host}:{port})")
    
    cmd = [
        sys.executable, "-m", "uvicorn", 
        "main:app",
        "--host", host,
        "--port", str(port)
    ]
    
    if reload:
        cmd.append("--reload")
    
    try:
        subprocess.run(cmd, cwd="backend", check=True)
    except KeyboardInterrupt:
        logger.info("服务器已停止")
    except subprocess.CalledProcessError as e:
        logger.error(f"服务器启动失败: {e}")
        sys.exit(1)

def start_frontend_server():
    """启动前端开发服务器"""
    logger.info("启动Next.js前端服务器...")
    
    try:
        # 检查是否已安装依赖
        if not Path("node_modules").exists():
            logger.info("安装前端依赖...")
            subprocess.run(["npm", "install"], check=True)
        
        # 启动开发服务器
        subprocess.run(["npm", "run", "dev"], check=True)
    except KeyboardInterrupt:
        logger.info("前端服务器已停止")
    except subprocess.CalledProcessError as e:
        logger.error(f"前端服务器启动失败: {e}")
        sys.exit(1)

def run_tests():
    """运行测试"""
    logger.info("运行测试套件...")
    
    try:
        subprocess.run([
            sys.executable, "-m", "pytest", 
            "tests/", "-v", "--tb=short"
        ], cwd="backend", check=True)
        logger.info("测试完成")
    except subprocess.CalledProcessError as e:
        logger.error(f"测试失败: {e}")
        sys.exit(1)

def main():
    parser = argparse.ArgumentParser(description="软考助手智能处理系统")
    parser.add_argument("command", choices=[
        "setup", "backend", "frontend", "dev", "test"
    ], help="要执行的命令")
    parser.add_argument("--host", default="0.0.0.0", help="后端服务器主机")
    parser.add_argument("--port", type=int, default=8000, help="后端服务器端口")
    parser.add_argument("--no-reload", action="store_true", help="禁用自动重载")
    
    args = parser.parse_args()
    
    # 检查Python版本
    check_python_version()
    
    if args.command == "setup":
        logger.info("=== 初始化软考助手系统 ===")
        install_dependencies()
        setup_environment()
        logger.info("系统初始化完成！")
        logger.info("运行 'python start.py dev' 启动开发环境")
    
    elif args.command == "backend":
        logger.info("=== 启动后端服务 ===")
        setup_environment()
        start_backend_server(args.host, args.port, not args.no_reload)
    
    elif args.command == "frontend":
        logger.info("=== 启动前端服务 ===")
        start_frontend_server()
    
    elif args.command == "dev":
        logger.info("=== 启动开发环境 ===")
        setup_environment()
        
        # 并行启动前后端
        import threading
        
        backend_thread = threading.Thread(
            target=start_backend_server,
            args=(args.host, args.port, not args.no_reload)
        )
        frontend_thread = threading.Thread(target=start_frontend_server)
        
        backend_thread.daemon = True
        frontend_thread.daemon = True
        
        logger.info("启动后端服务器...")
        backend_thread.start()
        
        # 等待一下再启动前端
        import time
        time.sleep(2)
        
        logger.info("启动前端服务器...")
        frontend_thread.start()
        
        try:
            # 保持主线程运行
            backend_thread.join()
            frontend_thread.join()
        except KeyboardInterrupt:
            logger.info("开发服务器已停止")
    
    elif args.command == "test":
        logger.info("=== 运行测试 ===")
        run_tests()

if __name__ == "__main__":
    main()