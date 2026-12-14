import { useState } from 'react'
import { Save, Loader2, Bell, Shield, Palette, Store, Coffee, Truck, MapPin, Clock, Printer, CreditCard, User, Moon, Sun, CheckCircle } from 'lucide-react'
import { clsx } from 'clsx'

const tabs = [
  { id: 'geral', label: 'Geral', icon: Store },
  { id: 'fidelidade', label: 'Fidelidade', icon: Coffee },
  { id: 'pedidos', label: 'Pedidos', icon: Truck },
  { id: 'pagamentos', label: 'Pagamentos', icon: CreditCard },
  { id: 'notificacoes', label: 'Notificações', icon: Bell },
  { id: 'aparencia', label: 'Aparência', icon: Palette },
  { id: 'conta', label: 'Minha Conta', icon: User },
]

export default function Configuracoes() {
  const [activeTab, setActiveTab] = useState('geral')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  // Form states
  const [generalSettings, setGeneralSettings] = useState({
    storeName: 'Café Aurora',
    storeSlug: 'cafe-aurora',
    description: 'A melhor cafeteria da região',
    address: 'Rua das Flores, 123 - Centro, São Paulo - SP',
    phone: '(11) 99999-9999',
    email: 'contato@cafeaurora.com',
    website: 'https://cafeaurora.com.br',
    cnpj: '12.345.678/0001-90',
    timezone: 'America/Sao_Paulo',
    currency: 'BRL',
  })

  const [loyaltySettings, setLoyaltySettings] = useState({
    pointsPerReal: 10,
    minPointsToRedeem: 50,
    pointsExpiryMonths: 12,
    welcomeBonus: 50,
    birthdayBonus: 100,
    referralBonus: 200,
    tiers: [
      { name: 'Bronze', minPoints: 0, color: 'amber', benefits: 'Bem-vindo ao programa!' },
      { name: 'Prata', minPoints: 100, color: 'gray', benefits: '5% desconto em cafés' },
      { name: 'Ouro', minPoints: 300, color: 'yellow', benefits: '10% desconto + café grátis no mês' },
      { name: 'Platina', minPoints: 500, color: 'purple', benefits: '15% desconto + prioridade no balcão' },
    ],
  })

  const [orderSettings, setOrderSettings] = useState({
    enableLocal: true,
    enableTakeaway: true,
    enableDelivery: true,
    deliveryRadius: 5,
    deliveryFee: 8.00,
    freeDeliveryOver: 50,
    prepTimeDefault: 15,
    autoAcceptOrders: true,
    maxOrdersPerHour: 50,
    printAutomatically: true,
    printerIp: '192.168.1.100',
  })

  const [paymentSettings, setPaymentSettings] = useState({
    enablePix: true,
    pixKey: 'contato@cafeaurora.com',
    enableCard: true,
    cardProcessor: 'mercadopago',
    enableCash: true,
    enableLoyaltyPayment: true,
    requirePaymentForDelivery: true,
  })

  const [notificationSettings, setNotificationSettings] = useState({
    emailNewOrder: true,
    emailOrderReady: true,
    emailOrderDelivered: true,
    emailLowStock: true,
    emailDailyReport: true,
    pushNewOrder: true,
    pushOrderReady: true,
    smsNewOrder: false,
    smsOrderReady: false,
  })

  const [appearanceSettings, setAppearanceSettings] = useState({
    primaryColor: '#C74A2E',
    secondaryColor: '#4A8C3E',
    darkMode: false,
    compactMode: false,
    showImages: true,
    animations: true,
  })

  const [accountSettings, setAccountSettings] = useState({
    name: 'Gerente Aurora',
    email: 'gerente@cafeaurora.com',
    phone: '(11) 98888-7777',
    avatar: null,
    twoFactor: false,
    language: 'pt-BR',
  })

  const handleSave = async () => {
    setSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const TabIcon = tabs.find((t) => t.id === activeTab)?.icon || Store

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="page-header flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-terracota-100 text-terracota-600">
            <TabIcon className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <h1 className="page-title">Configurações</h1>
            <p className="page-subtitle">Personalize sua cafeteria e preferências</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {saved && (
            <span className="text-sm text-verde-600 flex items-center gap-1">
              <CheckCircle className="h-4 w-4" aria-hidden="true" />
              Salvo com sucesso
            </span>
          )}
          <button onClick={handleSave} disabled={saving} className="btn-primary">
            {saving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin mr-2" aria-hidden="true" />
                Salvando...
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" aria-hidden="true" />
                Salvar Alterações
              </>
            )}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="card-admin">
        <div className="border-b border-marrom-100 overflow-x-auto">
          <nav className="flex gap-1 p-1 min-w-max" aria-label="Abas de configurações">
            {tabs.map((tab) => {
              const TabIcon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={clsx(
                    'flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap',
                    activeTab === tab.id
                      ? 'bg-terracota-50 text-terracota-700'
                      : 'text-marrom-600 hover:bg-marrom-50 hover:text-marrom-900'
                  )}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                >
                  <TabIcon className="h-4 w-4" aria-hidden="true" />
                  {tab.label}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Tab Panels */}
        <div className="p-6">
          {activeTab === 'geral' && <GeneralSettings settings={generalSettings} onChange={setGeneralSettings} />}
          {activeTab === 'fidelidade' && <LoyaltySettings settings={loyaltySettings} onChange={setLoyaltySettings} />}
          {activeTab === 'pedidos' && <OrderSettings settings={orderSettings} onChange={setOrderSettings} />}
          {activeTab === 'pagamentos' && <PaymentSettings settings={paymentSettings} onChange={setPaymentSettings} />}
          {activeTab === 'notificacoes' && <NotificationSettings settings={notificationSettings} onChange={setNotificationSettings} />}
          {activeTab === 'aparencia' && <AppearanceSettings settings={appearanceSettings} onChange={setAppearanceSettings} />}
          {activeTab === 'conta' && <AccountSettings settings={accountSettings} onChange={setAccountSettings} />}
        </div>
      </div>
    </div>
  )
}

// ===== Tab Components =====

function GeneralSettings({ settings, onChange }) {
  const handleChange = (field, value) => onChange({ ...settings, [field]: value })

  return (
    <div className="space-y-6 max-w-3xl">
      <section>
        <h3 className="font-medium text-marrom-900 mb-4">Informações da Cafeteria</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Nome da cafeteria" required>
            <input type="text" value={settings.storeName} onChange={(e) => handleChange('storeName', e.target.value)} className="input-field" />
          </Field>
          <Field label="Slug (URL)" required>
            <input type="text" value={settings.storeSlug} onChange={(e) => handleChange('storeSlug', e.target.value)} className="input-field" placeholder="cafe-aurora" />
          </Field>
          <Field label="Telefone" required>
            <input type="tel" value={settings.phone} onChange={(e) => handleChange('phone', e.target.value)} className="input-field" placeholder="(11) 99999-9999" />
          </Field>
          <Field label="E-mail" required>
            <input type="email" value={settings.email} onChange={(e) => handleChange('email', e.target.value)} className="input-field" placeholder="contato@cafeaurora.com" />
          </Field>
          <Field label="Site" md={2}>
            <input type="url" value={settings.website} onChange={(e) => handleChange('website', e.target.value)} className="input-field" placeholder="https://cafeaurora.com.br" />
          </Field>
          <Field label="CNPJ" md={2}>
            <input type="text" value={settings.cnpj} onChange={(e) => handleChange('cnpj', e.target.value)} className="input-field" placeholder="12.345.678/0001-90" />
          </Field>
          <Field label="Endereço completo" md={2}>
            <textarea value={settings.address} onChange={(e) => handleChange('address', e.target.value)} className="input-field min-h-[80px] resize-y" rows={3} />
          </Field>
          <Field label="Descrição" md={2}>
            <textarea value={settings.description} onChange={(e) => handleChange('description', e.target.value)} className="input-field min-h-[80px] resize-y" rows={3} />
          </Field>
        </div>
      </section>

      <section>
        <h3 className="font-medium text-marrom-900 mb-4">Regionalização</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Fuso horário">
            <select value={settings.timezone} onChange={(e) => handleChange('timezone', e.target.value)} className="input-field">
              <option value="America/Sao_Paulo">São Paulo (UTC-3)</option>
              <option value="America/Manaus">Manaus (UTC-4)</option>
              <option value="America/Belem">Belém (UTC-3)</option>
              <option value="America/Fortaleza">Fortaleza (UTC-3)</option>
              <option value="America/Recife">Recife (UTC-3)</option>
            </select>
          </Field>
          <Field label="Moeda">
            <select value={settings.currency} onChange={(e) => handleChange('currency', e.target.value)} className="input-field">
              <option value="BRL">Real Brasileiro (R$)</option>
              <option value="USD">Dólar Americano ($)</option>
              <option value="EUR">Euro (€)</option>
            </select>
          </Field>
        </div>
      </section>
    </div>
  )
}

function LoyaltySettings({ settings, onChange }) {
  const handleChange = (field, value) => onChange({ ...settings, [field]: value })

  const updateTier = (index, field, value) => {
    const newTiers = [...settings.tiers]
    newTiers[index] = { ...newTiers[index], [field]: value }
    onChange({ ...settings, tiers: newTiers })
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <section>
        <h3 className="font-medium text-marrom-900 mb-4">Regras de Pontuação</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Pontos por R$ 1,00 gasto" required>
            <input type="number" value={settings.pointsPerReal} onChange={(e) => handleChange('pointsPerReal', parseInt(e.target.value) || 0)} className="input-field" min="1" />
          </Field>
          <Field label="Mínimo de pontos para resgatar" required>
            <input type="number" value={settings.minPointsToRedeem} onChange={(e) => handleChange('minPointsToRedeem', parseInt(e.target.value) || 0)} className="input-field" min="1" />
          </Field>
          <Field label="Validade dos pontos (meses)" required>
            <input type="number" value={settings.pointsExpiryMonths} onChange={(e) => handleChange('pointsExpiryMonths', parseInt(e.target.value) || 0)} className="input-field" min="1" />
          </Field>
          <Field label="Bônus de boas-vindas">
            <input type="number" value={settings.welcomeBonus} onChange={(e) => handleChange('welcomeBonus', parseInt(e.target.value) || 0)} className="input-field" min="0" />
          </Field>
          <Field label="Bônus de aniversário">
            <input type="number" value={settings.birthdayBonus} onChange={(e) => handleChange('birthdayBonus', parseInt(e.target.value) || 0)} className="input-field" min="0" />
          </Field>
          <Field label="Bônus por indicação">
            <input type="number" value={settings.referralBonus} onChange={(e) => handleChange('referralBonus', parseInt(e.target.value) || 0)} className="input-field" min="0" />
          </Field>
        </div>
      </section>

      <section>
        <h3 className="font-medium text-marrom-900 mb-4">Níveis de Fidelidade</h3>
        <div className="space-y-4">
          {settings.tiers.map((tier, index) => (
            <div key={index} className="card-admin p-4">
              <div className="flex items-center gap-4">
                <div className={clsx('flex h-10 w-10 items-center justify-center rounded-lg', `bg-${tier.color}-100 text-${tier.color}-600`)}>
                  <span className="font-bold text-lg">{tier.name[0]}</span>
                </div>
                <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Field label="Nome do nível" sm>
                    <input type="text" value={tier.name} onChange={(e) => updateTier(index, 'name', e.target.value)} className="input-field" />
                  </Field>
                  <Field label="Pontos mínimos" sm>
                    <input type="number" value={tier.minPoints} onChange={(e) => updateTier(index, 'minPoints', parseInt(e.target.value) || 0)} className="input-field" min="0" />
                  </Field>
                  <Field label="Cor" sm>
                    <select value={tier.color} onChange={(e) => updateTier(index, 'color', e.target.value)} className="input-field">
                      <option value="amber">Âmbar</option>
                      <option value="gray">Cinza</option>
                      <option value="yellow">Amarelo</option>
                      <option value="purple">Roxo</option>
                      <option value="blue">Azul</option>
                      <option value="green">Verde</option>
                      <option value="red">Vermelho</option>
                    </select>
                  </Field>
                  <Field label="Benefícios" md={3}>
                    <input type="text" value={tier.benefits} onChange={(e) => updateTier(index, 'benefits', e.target.value)} className="input-field" placeholder="Ex: 10% desconto + café grátis" />
                  </Field>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

function OrderSettings({ settings, onChange }) {
  const handleChange = (field, value) => onChange({ ...settings, [field]: value })

  return (
    <div className="space-y-6 max-w-3xl">
      <section>
        <h3 className="font-medium text-marrom-900 mb-4">Tipos de Pedido</h3>
        <div className="space-y-3">
          {[
            { key: 'enableLocal', label: 'Consumo no local', icon: Coffee },
            { key: 'enableTakeaway', label: 'Para levar (takeaway)', icon: Package },
            { key: 'enableDelivery', label: 'Delivery', icon: Truck },
          ].map(({ key, label, icon: Icon }) => (
            <ToggleSetting
              key={key}
              label={label}
              icon={Icon}
              checked={settings[key]}
              onChange={(v) => handleChange(key, v)}
            />
          ))}
        </div>
      </section>

      <section>
        <h3 className="font-medium text-marrom-900 mb-4">Configurações de Delivery</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Raio de entrega (km)">
            <input type="number" value={settings.deliveryRadius} onChange={(e) => handleChange('deliveryRadius', parseFloat(e.target.value) || 0)} className="input-field" min="0.5" max="50" step="0.5" />
          </Field>
          <Field label="Taxa de entrega (R$)">
            <input type="number" value={settings.deliveryFee} onChange={(e) => handleChange('deliveryFee', parseFloat(e.target.value) || 0)} className="input-field" min="0" step="0.5" />
          </Field>
          <Field label="Entrega grátis acima de (R$)">
            <input type="number" value={settings.freeDeliveryOver} onChange={(e) => handleChange('freeDeliveryOver', parseFloat(e.target.value) || 0)} className="input-field" min="0" step="1" />
          </Field>
        </div>
      </section>

      <section>
        <h3 className="font-medium text-marrom-900 mb-4">Operação</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Tempo padrão de preparo (min)">
            <input type="number" value={settings.prepTimeDefault} onChange={(e) => handleChange('prepTimeDefault', parseInt(e.target.value) || 0)} className="input-field" min="1" max="120" />
          </Field>
          <Field label="Máx. pedidos por hora">
            <input type="number" value={settings.maxOrdersPerHour} onChange={(e) => handleChange('maxOrdersPerHour', parseInt(e.target.value) || 0)} className="input-field" min="1" />
          </Field>
        </div>
        <div className="space-y-3 mt-4">
          <ToggleSetting
            label="Aceitar pedidos automaticamente"
            description="Pedidos entram direto na fila sem confirmação manual"
            checked={settings.autoAcceptOrders}
            onChange={(v) => handleChange('autoAcceptOrders', v)}
          />
          <ToggleSetting
            label="Imprimir automaticamente"
            description="Enviar para impressora térmica ao receber pedido"
            checked={settings.printAutomatically}
            onChange={(v) => handleChange('printAutomatically', v)}
          />
        </div>
      </section>

      <section>
        <h3 className="font-medium text-marrom-900 mb-4">Impressora</h3>
        <Field label="IP da impressora térmica">
          <input type="text" value={settings.printerIp} onChange={(e) => handleChange('printerIp', e.target.value)} className="input-field" placeholder="192.168.1.100" />
        </Field>
      </section>
    </div>
  )
}

function PaymentSettings({ settings, onChange }) {
  const handleChange = (field, value) => onChange({ ...settings, [field]: value })

  return (
    <div className="space-y-6 max-w-3xl">
      <section>
        <h3 className="font-medium text-marrom-900 mb-4">Métodos de Pagamento</h3>
        <div className="space-y-3">
          {[
            { key: 'enablePix', label: 'PIX', icon: 'PIX', description: 'Pagamento instantâneo via PIX', extra: <PixKeyField settings={settings} onChange={onChange} /> },
            { key: 'enableCard', label: 'Cartão de Crédito/Débito', icon: CreditCard, description: 'Processado via Mercado Pago', extra: <CardProcessorField settings={settings} onChange={onChange} /> },
            { key: 'enableCash', label: 'Dinheiro', icon: DollarSign, description: 'Pagamento em espécie no balcão' },
            { key: 'enableLoyaltyPayment', label: 'Pontos de Fidelidade', icon: Coffee, description: 'Permitir pagar total ou parcialmente com pontos' },
          ].map(({ key, label, icon: Icon, description, extra }) => (
            <PaymentMethodSetting
              key={key}
              label={label}
              icon={Icon}
              description={description}
              checked={settings[key]}
              onChange={(v) => handleChange(key, v)}
              extra={extra}
            />
          ))}
        </div>
      </section>

      <section>
        <h3 className="font-medium text-marrom-900 mb-4">Regras de Pagamento</h3>
        <div className="space-y-3">
          <ToggleSetting
            label="Exigir pagamento antecipado no delivery"
            description="Cliente deve pagar online antes da preparação"
            checked={settings.requirePaymentForDelivery}
            onChange={(v) => handleChange('requirePaymentForDelivery', v)}
          />
        </div>
      </section>
    </div>
  )
}

function PixKeyField({ settings, onChange }) {
  return (
    <Field label="Chave PIX" md={2} style={{ marginTop: '8px' }}>
      <input type="text" value={settings.pixKey} onChange={(e) => onChange('pixKey', e.target.value)} className="input-field" placeholder="contato@cafeaurora.com" />
    </Field>
  )
}

function CardProcessorField({ settings, onChange }) {
  return (
    <Field label="Processadora" md={2} style={{ marginTop: '8px' }}>
      <select value={settings.cardProcessor} onChange={(e) => onChange('cardProcessor', e.target.value)} className="input-field">
        <option value="mercadopago">Mercado Pago</option>
        <option value="stripe">Stripe</option>
        <option value="pagseguro">PagSeguro</option>
        <option value="cielo">Cielo</option>
      </select>
    </Field>
  )
}

function NotificationSettings({ settings, onChange }) {
  const handleChange = (field, value) => onChange({ ...settings, [field]: value })

  const groups = [
    { title: 'E-mail', icon: '📧', fields: ['emailNewOrder', 'emailOrderReady', 'emailOrderDelivered', 'emailLowStock', 'emailDailyReport'] },
    { title: 'Push (App)', icon: '🔔', fields: ['pushNewOrder', 'pushOrderReady'] },
    { title: 'SMS', icon: '📱', fields: ['smsNewOrder', 'smsOrderReady'] },
  ]

  const labels = {
    emailNewOrder: 'Novo pedido recebido',
    emailOrderReady: 'Pedido pronto para retirada/entrega',
    emailOrderDelivered: 'Pedido entregue/retirado',
    emailLowStock: 'Alerta de estoque baixo',
    emailDailyReport: 'Relatório diário de vendas',
    pushNewOrder: 'Novo pedido recebido',
    pushOrderReady: 'Pedido pronto',
    smsNewOrder: 'Novo pedido (urgente)',
    smsOrderReady: 'Pedido pronto para retirada',
  }

  return (
    <div className="space-y-6 max-w-3xl">
      {groups.map((group) => (
        <section key={group.title}>
          <h3 className="font-medium text-marrom-900 mb-4 flex items-center gap-2">
            <span>{group.icon}</span> {group.title}
          </h3>
          <div className="space-y-3">
            {group.fields.map((field) => (
              <ToggleSetting
                key={field}
                label={labels[field]}
                checked={settings[field]}
                onChange={(v) => handleChange(field, v)}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

function AppearanceSettings({ settings, onChange }) {
  const handleChange = (field, value) => onChange({ ...settings, [field]: value })

  return (
    <div className="space-y-6 max-w-3xl">
      <section>
        <h3 className="font-medium text-marrom-900 mb-4">Cores do Tema</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Cor primária (Terracota)">
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={settings.primaryColor}
                onChange={(e) => handleChange('primaryColor', e.target.value)}
                className="w-12 h-12 rounded-lg border border-marrom-200 cursor-pointer"
              />
              <input type="text" value={settings.primaryColor} onChange={(e) => handleChange('primaryColor', e.target.value)} className="input-field flex-1 font-mono" />
            </div>
          </Field>
          <Field label="Cor secundária (Verde)">
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={settings.secondaryColor}
                onChange={(e) => handleChange('secondaryColor', e.target.value)}
                className="w-12 h-12 rounded-lg border border-marrom-200 cursor-pointer"
              />
              <input type="text" value={settings.secondaryColor} onChange={(e) => handleChange('secondaryColor', e.target.value)} className="input-field flex-1 font-mono" />
            </div>
          </Field>
        </div>
      </section>

      <section>
        <h3 className="font-medium text-marrom-900 mb-4">Preferências de Interface</h3>
        <div className="space-y-3">
          <ToggleSetting
            label="Modo escuro"
            description="Usar tema escuro em todo o painel"
            icon={settings.darkMode ? Moon : Sun}
            checked={settings.darkMode}
            onChange={(v) => handleChange('darkMode', v)}
          />
          <ToggleSetting
            label="Modo compacto"
            description="Reduzir espaçamentos para ver mais conteúdo"
            checked={settings.compactMode}
            onChange={(v) => handleChange('compactMode', v)}
          />
          <ToggleSetting
            label="Mostrar imagens"
            description="Exibir fotos de produtos e clientes"
            checked={settings.showImages}
            onChange={(v) => handleChange('showImages', v)}
          />
          <ToggleSetting
            label="Animações"
            description="Ativar transições e micro-animações"
            checked={settings.animations}
            onChange={(v) => handleChange('animations', v)}
          />
        </div>
      </section>
    </div>
  )
}

function AccountSettings({ settings, onChange }) {
  const handleChange = (field, value) => onChange({ ...settings, [field]: value })

  return (
    <div className="space-y-6 max-w-2xl">
      <section>
        <h3 className="font-medium text-marrom-900 mb-4">Perfil</h3>
        <div className="flex items-center gap-6">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-terracota-100 flex items-center justify-center overflow-hidden">
              {settings.avatar ? (
                <img src={settings.avatar} alt="" className="w-full h-full object-cover" />
              ) : (
                <span className="text-3xl font-bold text-terracota-600">{settings.name.split(' ').map(n => n[0]).join('')}</span>
              )}
            </div>
            <label className="absolute bottom-0 right-0 btn-primary p-2 h-auto w-auto rounded-full" style={{ fontSize: '12px' }}>
              Alterar foto
              <input type="file" accept="image/*" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
            </label>
          </div>
          <div className="flex-1 space-y-4">
            <Field label="Nome completo">
              <input type="text" value={settings.name} onChange={(e) => handleChange('name', e.target.value)} className="input-field" />
            </Field>
            <Field label="E-mail">
              <input type="email" value={settings.email} onChange={(e) => handleChange('email', e.target.value)} className="input-field" />
            </Field>
            <Field label="Telefone">
              <input type="tel" value={settings.phone} onChange={(e) => handleChange('phone', e.target.value)} className="input-field" />
            </Field>
          </div>
        </div>
      </section>

      <section>
        <h3 className="font-medium text-marrom-900 mb-4">Segurança</h3>
        <div className="space-y-3">
          <ToggleSetting
            label="Autenticação de dois fatores (2FA)"
            description="Adiciona uma camada extra de segurança ao login"
            icon={Shield}
            checked={settings.twoFactor}
            onChange={(v) => handleChange('twoFactor', v)}
          />
          <button className="btn-secondary">Alterar senha</button>
        </div>
      </section>

      <section>
        <h3 className="font-medium text-marrom-900 mb-4">Preferências</h3>
        <Field label="Idioma">
          <select value={settings.language} onChange={(e) => handleChange('language', e.target.value)} className="input-field w-auto">
            <option value="pt-BR">Português (Brasil)</option>
            <option value="en-US">English (US)</option>
            <option value="es-ES">Español</option>
          </select>
        </Field>
      </section>
    </div>
  )
}

// ===== Shared Components =====

function Field({ label, required, children, md, sm, style }) {
  return (
    <div className={clsx('space-y-1.5', md === 2 && 'md:col-span-2', md === 3 && 'md:col-span-3', sm && 'md:col-span-1')} style={style}>
      <label className="label-field flex items-center gap-1">
        {label}
        {required && <span className="text-red-500">*</span>}
      </label>
      {children}
    </div>
  )
}

function ToggleSetting({ label, description, icon, checked, onChange }) {
  return (
    <label className="flex items-center justify-between p-3 rounded-lg border border-marrom-100 hover:bg-marrom-50/50 transition-colors cursor-pointer">
      <div className="flex items-center gap-3">
        {icon && (
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-terracota-100 text-terracota-600">
            {typeof icon === 'function' ? <icon className="h-5 w-5" aria-hidden="true" /> : <span>{icon}</span>}
          </div>
        )}
        <div>
          <p className="font-medium text-marrom-900">{label}</p>
          {description && <p className="text-sm text-marrom-500">{description}</p>}
        </div>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={clsx(
          'relative w-11 h-6 rounded-full transition-colors flex-shrink-0',
          checked ? 'bg-terracota-500' : 'bg-marrom-200'
        )}
      >
        <span
          className={clsx(
            'absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-transform',
            checked && 'translate-x-5'
          )}
          aria-hidden="true"
        />
      </button>
    </label>
  )
}

function PaymentMethodSetting({ label, icon: Icon, description, checked, onChange, extra }) {
  return (
    <label className={clsx('flex items-start gap-4 p-4 rounded-xl border-2 transition-colors', checked ? 'border-terracota-300 bg-terracota-50' : 'border-marrom-100 hover:border-terracota-200')}>
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-terracota-100 text-terracota-600 flex-shrink-0">
        {typeof Icon === 'function' ? <Icon className="h-5 w-5" aria-hidden="true" /> : <span className="text-lg">{Icon}</span>}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <p className="font-medium text-marrom-900">{label}</p>
          <button
            type="button"
            role="switch"
            aria-checked={checked}
            onClick={() => onChange(!checked)}
            className={clsx(
              'relative w-11 h-6 rounded-full transition-colors flex-shrink-0',
              checked ? 'bg-terracota-500' : 'bg-marrom-200'
            )}
          >
            <span
              className={clsx(
                'absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-transform',
                checked && 'translate-x-5'
              )}
              aria-hidden="true"
            />
          </button>
        </div>
        <p className="text-sm text-marrom-500 mt-0.5">{description}</p>
      </div>
      {extra && <div className="mt-4 ml-14">{extra}</div>}
    </label>
  )
}

