// ===========================================
// CAFETERIA TEMPLATE - Configuração Centralizada
// ===========================================
// Todas as configs vindas de variáveis de ambiente (Vite: import.meta.env)
// ===========================================

interface LoyaltyTier {
  name: string;
  minPoints: number;
  color: string;
  benefits: string;
}

interface StoreConfig {
  // Identidade
  name: string;
  slug: string;
  description: string;

  // Contato
  address: string;
  phone: string;
  email: string;
  website: string;
  cnpj: string;

  // Tema
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };

  // Assets
  logo: {
    light: string;
    dark: string;
  };
  favicon: string;

  // Fidelidade
  loyalty: {
    pointsPerReal: number;
    minPointsToRedeem: number;
    pointsExpiryMonths: number;
    welcomeBonus: number;
    birthdayBonus: number;
    referralBonus: number;
    tiers: LoyaltyTier[];
  };

  // Pagamentos
  payments: {
    pixKey: string;
    enablePix: boolean;
    enableCard: boolean;
    enableCash: boolean;
    enableLoyaltyPayment: boolean;
    cardProcessor: string;
  };

  // Pedidos / Delivery
  orders: {
    enableLocal: boolean;
    enableTakeaway: boolean;
    enableDelivery: boolean;
    deliveryRadiusKm: number;
    deliveryFee: number;
    freeDeliveryOver: number;
    prepTimeDefaultMin: number;
    autoAcceptOrders: boolean;
    maxOrdersPerHour: number;
  };

  // Notificações
  notifications: {
    emailNewOrder: boolean;
    emailOrderReady: boolean;
    emailDailyReport: boolean;
    pushNewOrder: boolean;
    smsEnabled: boolean;
  };

  // Impressora
  printer: {
    ip: string;
    autoPrint: boolean;
  };

  // Social / SEO
  social: {
    instagram: string;
    facebook: string;
    googleMapsUrl: string;
  };

  // Features
  features: {
    darkModeDefault: boolean;
    compactMode: boolean;
    analyticsId: string;
  };
}

// Helper para parsear JSON de env com fallback
function parseJsonEnv<T>(envValue: string | undefined, fallback: T): T {
  if (!envValue) return fallback;
  try {
    return JSON.parse(envValue) as T;
  } catch {
    console.warn('Erro ao parsear JSON de env, usando fallback');
    return fallback;
  }
}

// Helper para boolean
function parseBoolEnv(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined) return fallback;
  return value.toLowerCase() === 'true';
}

// Helper para number
function parseNumberEnv(value: string | undefined, fallback: number): number {
  if (value === undefined) return fallback;
  const parsed = Number(value);
  return isNaN(parsed) ? fallback : parsed;
}

// Configuração padrão dos tiers de fidelidade
const defaultTiers: LoyaltyTier[] = [
  { name: 'Bronze', minPoints: 0, color: 'amber', benefits: 'Bem-vindo ao programa!' },
  { name: 'Prata', minPoints: 100, color: 'gray', benefits: '5% desconto em cafés' },
  { name: 'Ouro', minPoints: 300, color: 'yellow', benefits: '10% desconto + café grátis no mês' },
  { name: 'Platina', minPoints: 500, color: 'purple', benefits: '15% desconto + prioridade no balcão' },
];

// ===========================================
// EXPORT - Configuração Principal
// ===========================================
export const storeConfig: StoreConfig = {
  // Identidade
  name: import.meta.env.VITE_STORE_NAME || 'Café Aurora',
  slug: import.meta.env.VITE_STORE_SLUG || 'cafe-aurora',
  description: import.meta.env.VITE_STORE_DESCRIPTION || 'A melhor cafeteria da região',

  // Contato
  address: import.meta.env.VITE_ADDRESS || 'Rua das Flores, 123 - Centro, São Paulo - SP',
  phone: import.meta.env.VITE_PHONE || '(11) 99999-9999',
  email: import.meta.env.VITE_EMAIL || 'contato@cafeaurora.com',
  website: import.meta.env.VITE_WEBSITE || 'https://cafeaurora.com.br',
  cnpj: import.meta.env.VITE_CNPJ || '12.345.678/0001-90',

  // Tema
  colors: {
    primary: import.meta.env.VITE_PRIMARY_COLOR || '#C74A2E',
    secondary: import.meta.env.VITE_SECONDARY_COLOR || '#4A8C3E',
    accent: import.meta.env.VITE_ACCENT_COLOR || '#EBA343',
  },

  // Assets
  logo: {
    light: import.meta.env.VITE_LOGO_LIGHT || '/logos/logo-light.svg',
    dark: import.meta.env.VITE_LOGO_DARK || '/logos/logo-dark.svg',
  },
  favicon: import.meta.env.VITE_FAVICON || '/favicon.svg',

  // Fidelidade
  loyalty: {
    pointsPerReal: parseNumberEnv(import.meta.env.VITE_POINTS_PER_REAL, 10),
    minPointsToRedeem: parseNumberEnv(import.meta.env.VITE_MIN_POINTS_REDEEM, 50),
    pointsExpiryMonths: parseNumberEnv(import.meta.env.VITE_POINTS_EXPIRY_MONTHS, 12),
    welcomeBonus: parseNumberEnv(import.meta.env.VITE_WELCOME_BONUS, 50),
    birthdayBonus: parseNumberEnv(import.meta.env.VITE_BIRTHDAY_BONUS, 100),
    referralBonus: parseNumberEnv(import.meta.env.VITE_REFERRAL_BONUS, 200),
    tiers: parseJsonEnv(import.meta.env.VITE_LOYALTY_TIERS, defaultTiers),
  },

  // Pagamentos
  payments: {
    pixKey: import.meta.env.VITE_PIX_KEY || 'contato@cafeaurora.com',
    enablePix: parseBoolEnv(import.meta.env.VITE_ENABLE_PIX, true),
    enableCard: parseBoolEnv(import.meta.env.VITE_ENABLE_CARD, true),
    enableCash: parseBoolEnv(import.meta.env.VITE_ENABLE_CASH, true),
    enableLoyaltyPayment: parseBoolEnv(import.meta.env.VITE_ENABLE_LOYALTY_PAYMENT, true),
    cardProcessor: import.meta.env.VITE_CARD_PROCESSOR || 'mercadopago',
  },

  // Pedidos / Delivery
  orders: {
    enableLocal: parseBoolEnv(import.meta.env.VITE_ENABLE_LOCAL, true),
    enableTakeaway: parseBoolEnv(import.meta.env.VITE_ENABLE_TAKEAWAY, true),
    enableDelivery: parseBoolEnv(import.meta.env.VITE_ENABLE_DELIVERY, true),
    deliveryRadiusKm: parseNumberEnv(import.meta.env.VITE_DELIVERY_RADIUS_KM, 5),
    deliveryFee: parseNumberEnv(import.meta.env.VITE_DELIVERY_FEE, 8.0),
    freeDeliveryOver: parseNumberEnv(import.meta.env.VITE_FREE_DELIVERY_OVER, 50),
    prepTimeDefaultMin: parseNumberEnv(import.meta.env.VITE_PREP_TIME_DEFAULT_MIN, 15),
    autoAcceptOrders: parseBoolEnv(import.meta.env.VITE_AUTO_ACCEPT_ORDERS, true),
    maxOrdersPerHour: parseNumberEnv(import.meta.env.VITE_MAX_ORDERS_PER_HOUR, 50),
  },

  // Notificações
  notifications: {
    emailNewOrder: parseBoolEnv(import.meta.env.VITE_EMAIL_NEW_ORDER, true),
    emailOrderReady: parseBoolEnv(import.meta.env.VITE_EMAIL_ORDER_READY, true),
    emailDailyReport: parseBoolEnv(import.meta.env.VITE_EMAIL_DAILY_REPORT, true),
    pushNewOrder: parseBoolEnv(import.meta.env.VITE_PUSH_NEW_ORDER, true),
    smsEnabled: parseBoolEnv(import.meta.env.VITE_SMS_ENABLED, false),
  },

  // Impressora
  printer: {
    ip: import.meta.env.VITE_PRINTER_IP || '192.168.1.100',
    autoPrint: parseBoolEnv(import.meta.env.VITE_PRINT_AUTO, true),
  },

  // Social / SEO
  social: {
    instagram: import.meta.env.VITE_INSTAGRAM || '@cafeaurora',
    facebook: import.meta.env.VITE_FACEBOOK || 'cafeaurora',
    googleMapsUrl: import.meta.env.VITE_GOOGLE_MAPS_URL || 'https://maps.google.com/?q=Caf%C3%A9+Aurora',
  },

  // Features
  features: {
    darkModeDefault: parseBoolEnv(import.meta.env.VITE_DARK_MODE_DEFAULT, false),
    compactMode: parseBoolEnv(import.meta.env.VITE_COMPACT_MODE, false),
    analyticsId: import.meta.env.VITE_ANALYTICS_ID || '',
  },
};

// ===========================================
// Helpers de Cor para Tailwind (CSS Variables)
// ===========================================
export function applyThemeColors() {
  const root = document.documentElement;
  const { primary, secondary, accent } = storeConfig.colors;

  // Converter hex para CSS variables (rgb values para opacity)
  const hexToRgb = (hex: string) => {
    const clean = hex.replace('#', '');
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return { r, g, b };
  };

  const primaryRgb = hexToRgb(primary);
  const secondaryRgb = hexToRgb(secondary);
  const accentRgb = hexToRgb(accent);

  // Set CSS custom properties para uso no Tailwind arbitrário
  root.style.setProperty('--color-primary', primary);
  root.style.setProperty('--color-primary-rgb', `${primaryRgb.r}, ${primaryRgb.g}, ${primaryRgb.b}`);
  root.style.setProperty('--color-secondary', secondary);
  root.style.setProperty('--color-secondary-rgb', `${secondaryRgb.r}, ${secondaryRgb.g}, ${secondaryRgb.b}`);
  root.style.setProperty('--color-accent', accent);
  root.style.setProperty('--color-accent-rgb', `${accentRgb.r}, ${accentRgb.g}, ${accentRgb.b}`);

  // Cores derivadas (lighter/darker) - simples
  root.style.setProperty('--color-primary-light', lightenColor(primary, 20));
  root.style.setProperty('--color-primary-dark', darkenColor(primary, 20));
  root.style.setProperty('--color-secondary-light', lightenColor(secondary, 20));
  root.style.setProperty('--color-secondary-dark', darkenColor(secondary, 20));
}

function lightenColor(hex: string, percent: number): string {
  const { r, g, b } = hexToRgb(hex);
  const factor = 1 + percent / 100;
  return rgbToHex(
    Math.min(255, Math.round(r * factor)),
    Math.min(255, Math.round(g * factor)),
    Math.min(255, Math.round(b * factor))
  );
}

function darkenColor(hex: string, percent: number): string {
  const { r, g, b } = hexToRgb(hex);
  const factor = 1 - percent / 100;
  return rgbToHex(
    Math.max(0, Math.round(r * factor)),
    Math.max(0, Math.round(g * factor)),
    Math.max(0, Math.round(b * factor))
  );
}

function hexToRgb(hex: string) {
  const clean = hex.replace('#', '');
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

function rgbToHex(r: number, g: number, b: number): string {
  return '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
}

// ===========================================
// Export types para uso em componentes
// ===========================================
export type { StoreConfig, LoyaltyTier };