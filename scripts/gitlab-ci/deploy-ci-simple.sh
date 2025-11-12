#!/bin/bash

# CI 環境簡化部署腳本
# 這個腳本不需要 Docker，專為 GitLab CI 環境設計

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Parse command line arguments
AFFECTED_BASE=""
while [[ $# -gt 0 ]]; do
    case $1 in
        --affected-base=*)
            AFFECTED_BASE="${1#*=}"
            shift
            ;;
        -h|--help)
            echo "Usage: $0 [OPTIONS]"
            echo ""
            echo "Options:"
            echo "  --affected-base=SHA  受影響的基礎 commit SHA"
            echo "  -h, --help           顯示此說明訊息"
            exit 0
            ;;
        *)
            print_error "未知選項: $1"
            exit 1
            ;;
    esac
done

# Display CI deployment information
print_status "開始 CI 環境簡化部署流程..."
echo "=================================="
echo "環境: GitLab CI (無 Docker)"
echo "受影響基礎: ${AFFECTED_BASE:-"未指定"}"
echo "工作目錄: $(pwd)"
echo "=================================="
echo ""

# Check if we're in CI environment
if [[ -z "$CI" ]]; then
    print_warning "未檢測到 CI 環境，建議使用完整的部署腳本"
fi

# Step 1: Verify build artifacts
print_status "步驟 1/3: 驗證構建產物..."

# List current directory contents for debugging
print_status "當前目錄內容:"
ls -la

# Check if dist directory exists
if [[ -d "dist" ]]; then
    print_success "構建產物目錄存在: dist/"
    
    # List build artifacts
    print_status "構建產物內容:"
    ls -la dist/
    
    # Check for essential files
    if [[ -f "dist/index.html" ]]; then
        print_success "主要檔案 index.html 存在"
    else
        print_error "缺少主要檔案 index.html"
        exit 1
    fi
    
    # Check file sizes
    print_status "檢查檔案大小..."
    du -sh dist/
else
    print_error "構建產物目錄不存在: dist/"
    print_status "請確保先執行構建步驟"
    print_status "或者檢查 artifacts 是否正確傳遞"
    
    # Show what we have instead
    print_status "可用的檔案和目錄:"
    ls -la
    
    # Check if we're in the right directory
    if [[ -f "package.json" ]]; then
        print_status "檢測到 package.json，嘗試構建..."
        if command -v pnpm &> /dev/null; then
            print_status "pnpm 可用，嘗試構建..."
            pnpm build
            if [[ -d "dist" ]]; then
                print_success "構建成功，dist/ 目錄已創建"
            else
                print_error "構建失敗，dist/ 目錄仍未創建"
                exit 1
            fi
        else
            print_error "pnpm 不可用，無法構建"
            exit 1
        fi
    else
        print_error "未檢測到 package.json，可能不在正確的專案目錄中"
        exit 1
    fi
fi

# Step 2: Prepare deployment package
print_status "步驟 2/3: 準備部署包..."

# Create deployment directory
DEPLOY_DIR="deployment-$(date +%Y%m%d-%H%M%S)"
mkdir -p "$DEPLOY_DIR"

# Copy build artifacts
print_status "複製構建產物到部署目錄..."
cp -r dist/* "$DEPLOY_DIR/"

# Create deployment info file
cat > "$DEPLOY_DIR/deployment-info.txt" << EOF
部署時間: $(date)
Git 提交: $(git rev-parse HEAD 2>/dev/null || echo "未知")
受影響基礎: ${AFFECTED_BASE:-"未指定"}
構建環境: GitLab CI
EOF

print_success "部署包準備完成: $DEPLOY_DIR"

# Step 3: Simulate deployment
print_status "步驟 3/3: 模擬部署流程..."

# In a real CI environment, you would:
# 1. Upload to a web server
# 2. Deploy to a cloud platform
# 3. Update deployment status
# 4. Send notifications

print_status "模擬部署到目標環境..."
sleep 2  # Simulate deployment time

# Create deployment status file
cat > "$DEPLOY_DIR/deployment-status.txt" << EOF
狀態: 成功
部署時間: $(date)
目標環境: CI 測試環境
EOF

print_success "部署模擬完成！"

# Final success message
echo ""
print_success "🎉 CI 環境簡化部署完成！"
echo ""
echo "部署摘要:"
echo "- 構建產物: 已驗證"
echo "- 部署包: $DEPLOY_DIR"
echo "- 狀態: 成功"
echo "- 環境: CI 測試環境"
echo ""
echo "部署包內容:"
ls -la "$DEPLOY_DIR/"

# Create artifacts for GitLab CI
if [[ -n "$CI" ]]; then
    print_status "為 GitLab CI 創建構建產物..."
    echo "deployment-*" > .gitlab-ci-artifacts
    print_success "構建產物配置完成"
fi

exit 0
