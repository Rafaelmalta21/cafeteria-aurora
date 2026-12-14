# ===========================================
# Script para demo de outro cliente
# Uso: .\scripts\demo-cliente.ps1 -Nome "Café do João" -CorPrimaria "#2E7D32" -CorSecundaria "#C74A2E"
# ===========================================

param(
    [string]$Nome = "Café do João",
    [string]$Slug = "cafe-do-joao",
    [string]$CorPrimaria = "#2E7D32",
    [string]$CorSecundaria = "#C74A2E",
    [string]$CorAccent = "#F9A825",
    [string]$Endereco = "Av. Brasil, 456 - Jardins, São Paulo - SP",
    [string]$Telefone = "(11) 98888-7777",
    [string]$Email = "contato@cafedojoao.com",
    [string]$Site = "https://cafedojoao.com.br",
    [string]$CNPJ = "98.765.432/0001-10",
    [string]$PixKey = "contato@cafedojoao.com",
    [int]$PontosPorReal = 15,
    [int]$BonusBoasVindas = 100,
    [string]$Instagram = "@cafedojoao",
    [string]$Facebook = "cafedojoao"
)

Write-Host "🎨 Configurando demo para: $Nome" -ForegroundColor Green

$envContent = @"
# ===========================================
# CAFETERIA TEMPLATE - Configuração: $Nome
# Gerado automaticamente em $(Get-Date -Format "dd/MM/yyyy HH:mm")
# ===========================================

# --- Identidade da Cafeteria ---
VITE_STORE_NAME="$Nome"
VITE_STORE_SLUG="$Slug"
VITE_STORE_DESCRIPTION="A melhor cafeteria da região"

# --- Contato ---
VITE_ADDRESS="$Endereco"
VITE_PHONE="$Telefone"
VITE_EMAIL="$Email"
VITE_WEBSITE="$Site"
VITE_CNPJ="$CNPJ"

# --- Tema / Cores (Hex) ---
VITE_PRIMARY_COLOR="$CorPrimaria"
VITE_SECONDARY_COLOR="$CorSecundaria"
VITE_ACCENT_COLOR="$CorAccent"

# --- Logo ---
VITE_LOGO_LIGHT="/logos/logo-light.svg"
VITE_LOGO_DARK="/logos/logo-dark.svg"
VITE_FAVICON="/favicon.svg"

# --- Fidelidade ---
VITE_POINTS_PER_REAL=$PontosPorReal
VITE_MIN_POINTS_REDEEM=50
VITE_POINTS_EXPIRY_MONTHS=12
VITE_WELCOME_BONUS=$BonusBoasVindas
VITE_BIRTHDAY_BONUS=100
VITE_REFERRAL_BONUS=200

# --- Pagamentos ---
VITE_PIX_KEY="$PixKey"
VITE_ENABLE_PIX=true
VITE_ENABLE_CARD=true
VITE_ENABLE_CASH=true
VITE_ENABLE_LOYALTY_PAYMENT=true
VITE_CARD_PROCESSOR="mercadopago"

# --- Pedidos / Delivery ---
VITE_ENABLE_LOCAL=true
VITE_ENABLE_TAKEAWAY=true
VITE_ENABLE_DELIVERY=true
VITE_DELIVERY_RADIUS_KM=5
VITE_DELIVERY_FEE=8.00
VITE_FREE_DELIVERY_OVER=50
VITE_PREP_TIME_DEFAULT_MIN=15
VITE_AUTO_ACCEPT_ORDERS=true
VITE_MAX_ORDERS_PER_HOUR=50

# --- Notificações ---
VITE_EMAIL_NEW_ORDER=true
VITE_EMAIL_ORDER_READY=true
VITE_EMAIL_DAILY_REPORT=true
VITE_PUSH_NEW_ORDER=true
VITE_SMS_ENABLED=false

# --- Impressora ---
VITE_PRINTER_IP="192.168.1.100"
VITE_PRINT_AUTO=true

# --- Redes Sociais / SEO ---
VITE_INSTAGRAM="$Instagram"
VITE_FACEBOOK="$Facebook"
VITE_GOOGLE_MAPS_URL="https://maps.google.com/?q=$([System.Web.HttpUtility]::UrlEncode($Endereco))"

# --- Features Flags ---
VITE_DARK_MODE_DEFAULT=false
VITE_COMPACT_MODE=false
VITE_ANALYTICS_ID=""

# --- Demo Credentials ---
VITE_DEMO_EMAIL="admin@$Slug.com"
VITE_DEMO_PASSWORD="123456"
"@

$envContent | Out-File -FilePath ".env" -Encoding utf8

Write-Host "✅ .env criado com sucesso!" -ForegroundColor Green
Write-Host "🚀 Inicie com: npm run dev" -ForegroundColor Cyan
Write-Host ""
Write-Host "📋 Credenciais demo:" -ForegroundColor Yellow
Write-Host "   E-mail: admin@$Slug.com" -ForegroundColor Yellow
Write-Host "   Senha:  123456" -ForegroundColor Yellow