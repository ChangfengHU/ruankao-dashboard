#!/bin/bash

echo "=== 软考助手系统功能验证脚本 ==="

echo "1. 测试后端健康状态..."
curl -s http://127.0.0.1:8000/health | jq .

echo -e "\n2. 测试PDF任务管理..."
curl -s http://127.0.0.1:8000/api/pdf/tasks | jq .

echo -e "\n3. 测试Agent管理..."
curl -s http://127.0.0.1:8000/api/agents/list | jq .

echo -e "\n4. 检查前端服务状态..."
if curl -s http://localhost:3001 >/dev/null; then
    echo "✅ 前端服务运行正常"
else
    echo "❌ 前端服务未启动，请运行: npm run dev"
fi

echo -e "\n=== 验证完成 ==="
echo "🚀 访问管理后台: http://localhost:3001/admin/dashboard"