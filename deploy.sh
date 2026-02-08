#!/bin/bash

# joker-cv 部署脚本
# 使用方法: ./deploy.sh

set -e

# 配置信息
APP_ID="dv4b8ftpuw1ou"
BRANCH="main"
REGION="us-east-1"

echo "=== joker-cv 部署脚本 ==="
echo ""

# 1. 安装依赖
echo "[1/5] 安装依赖..."
pnpm install --registry https://registry.npmjs.org

# 2. 构建项目
echo "[2/5] 构建项目..."
pnpm build

# 3. 打包 dist 目录
echo "[3/5] 打包构建产物..."
cd dist
rm -f ../deployment.zip
zip -r ../deployment.zip .
cd ..

# 4. 创建部署并获取上传 URL
echo "[4/5] 创建部署任务..."
DEPLOY_RESULT=$(aws amplify create-deployment \
  --app-id $APP_ID \
  --branch-name $BRANCH \
  --region $REGION \
  --output json)

JOB_ID=$(echo $DEPLOY_RESULT | python3 -c "import sys, json; print(json.load(sys.stdin)['jobId'])")
UPLOAD_URL=$(echo $DEPLOY_RESULT | python3 -c "import sys, json; print(json.load(sys.stdin)['zipUploadUrl'])")

echo "Job ID: $JOB_ID"

# 5. 上传并启动部署
echo "[5/5] 上传并部署..."
curl -s -T deployment.zip "$UPLOAD_URL"

aws amplify start-deployment \
  --app-id $APP_ID \
  --branch-name $BRANCH \
  --job-id $JOB_ID \
  --region $REGION

echo ""
echo "=== 部署完成 ==="
echo "Amplify URL: https://main.${APP_ID}.amplifyapp.com"
echo "自定义域名: https://www.jokerfe.com"
echo ""

# 清理
rm -f deployment.zip
