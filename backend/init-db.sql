-- ===========================================
-- CAFETERIA AURORA - Inicialização SQL Server
-- ===========================================

-- Criar database se não existir
IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = 'cafeteria_prod')
BEGIN
    CREATE DATABASE cafeteria_prod;
    PRINT 'Database cafeteria_prod criada';
END
ELSE
BEGIN
    PRINT 'Database cafeteria_prod já existe';
END

USE cafeteria_prod;

-- ===========================================
-- Tabela: tenants
-- ===========================================
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'tenants')
BEGIN
    CREATE TABLE tenants (
        id UNIQUEIDENTIFIER NOT NULL DEFAULT NEWID(),
        created_at DATETIMEOFFSET NOT NULL DEFAULT SYSDATETIMEOFFSET(),
        updated_at DATETIMEOFFSET NOT NULL DEFAULT SYSDATETIMEOFFSET(),
        deleted_at DATETIMEOFFSET NULL,
        version BIGINT NOT NULL DEFAULT 0,
        
        name NVARCHAR(150) NOT NULL,
        slug NVARCHAR(50) NOT NULL,
        description NVARCHAR(500) NULL,
        address NVARCHAR(200) NULL,
        phone NVARCHAR(20) NULL,
        email NVARCHAR(150) NULL,
        website NVARCHAR(255) NULL,
        cnpj NVARCHAR(20) NULL,
        
        primary_color NVARCHAR(7) NOT NULL DEFAULT '#C74A2E',
        secondary_color NVARCHAR(7) NOT NULL DEFAULT '#4A8C3E',
        accent_color NVARCHAR(7) NOT NULL DEFAULT '#EBA343',
        logo_light_url NVARCHAR(255) NULL,
        logo_dark_url NVARCHAR(255) NULL,
        favicon_url NVARCHAR(255) NULL,
        
        points_per_real INT NOT NULL DEFAULT 10,
        min_points_redeem INT NOT NULL DEFAULT 50,
        points_expiry_months INT NOT NULL DEFAULT 12,
        welcome_bonus INT NOT NULL DEFAULT 50,
        birthday_bonus INT NOT NULL DEFAULT 100,
        referral_bonus INT NOT NULL DEFAULT 200,
        
        enable_local BIT NOT NULL DEFAULT 1,
        enable_takeaway BIT NOT NULL DEFAULT 1,
        enable_delivery BIT NOT NULL DEFAULT 1,
        delivery_radius_km INT NOT NULL DEFAULT 5,
        delivery_fee DECIMAL(10,2) NOT NULL DEFAULT 8.00,
        free_delivery_over DECIMAL(10,2) NOT NULL DEFAULT 50.00,
        prep_time_default_min INT NOT NULL DEFAULT 15,
        auto_accept_orders BIT NOT NULL DEFAULT 1,
        max_orders_per_hour INT NOT NULL DEFAULT 50,
        
        pix_key NVARCHAR(150) NULL,
        enable_pix BIT NOT NULL DEFAULT 1,
        enable_card BIT NOT NULL DEFAULT 1,
        enable_cash BIT NOT NULL DEFAULT 1,
        enable_loyalty_payment BIT NOT NULL DEFAULT 1,
        card_processor NVARCHAR(50) NOT NULL DEFAULT 'mercadopago',
        
        status NVARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
        plan NVARCHAR(20) NOT NULL DEFAULT 'FREE',
        plan_expires_at DATETIMEOFFSET NULL,
        
        CONSTRAINT PK_tenants PRIMARY KEY (id),
        CONSTRAINT UK_tenants_slug UNIQUE (slug),
        CONSTRAINT UK_tenants_email UNIQUE (email)
    );
    
    CREATE INDEX IX_tenants_slug ON tenants(slug);
    CREATE INDEX IX_tenants_status ON tenants(status);
    
    PRINT 'Tabela tenants criada';
END

-- ===========================================
-- Tabela: clientes
-- ===========================================
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'clientes')
BEGIN
    CREATE TABLE clientes (
        id UNIQUEIDENTIFIER NOT NULL DEFAULT NEWID(),
        created_at DATETIMEOFFSET NOT NULL DEFAULT SYSDATETIMEOFFSET(),
        updated_at DATETIMEOFFSET NOT NULL DEFAULT SYSDATETIMEOFFSET(),
        deleted_at DATETIMEOFFSET NULL,
        version BIGINT NOT NULL DEFAULT 0,
        
        tenant_id UNIQUEIDENTIFIER NOT NULL,
        name NVARCHAR(150) NOT NULL,
        email NVARCHAR(150) NULL,
        phone NVARCHAR(20) NULL,
        birth_date DATE NULL,
        address NVARCHAR(300) NULL,
        favorite_product NVARCHAR(100) NULL,
        password_hash NVARCHAR(255) NULL,
        
        points INT NOT NULL DEFAULT 0,
        tier NVARCHAR(20) NOT NULL DEFAULT 'BRONZE',
        total_spent DECIMAL(12,2) NOT NULL DEFAULT 0,
        visits_count INT NOT NULL DEFAULT 0,
        last_visit_at DATETIMEOFFSET NULL,
        last_purchase_at DATETIMEOFFSET NULL,
        
        status NVARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
        referral_code NVARCHAR(20) NULL,
        referred_by_id UNIQUEIDENTIFIER NULL,
        referral_bonus_claimed BIT NOT NULL DEFAULT 0,
        notes NVARCHAR(MAX) NULL,
        custom_fields NVARCHAR(MAX) NULL,
        
        CONSTRAINT PK_clientes PRIMARY KEY (id),
        CONSTRAINT FK_clientes_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id),
        CONSTRAINT UK_clientes_tenant_email UNIQUE (tenant_id, email),
        CONSTRAINT UK_clientes_tenant_phone UNIQUE (tenant_id, phone),
        CONSTRAINT UK_clientes_referral_code UNIQUE (referral_code)
    );
    
    CREATE INDEX IX_clientes_tenant ON clientes(tenant_id);
    CREATE INDEX IX_clientes_tenant_status ON clientes(tenant_id, status);
    CREATE INDEX IX_clientes_tenant_tier ON clientes(tenant_id, tier);
    CREATE INDEX IX_clientes_tenant_name ON clientes(tenant_id, name);
    CREATE INDEX IX_clientes_birth_date ON clientes(tenant_id, birth_date);
    
    PRINT 'Tabela clientes criada';
END

-- ===========================================
-- Tabela: produtos
-- ===========================================
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'produtos')
BEGIN
    CREATE TABLE produtos (
        id UNIQUEIDENTIFIER NOT NULL DEFAULT NEWID(),
        created_at DATETIMEOFFSET NOT NULL DEFAULT SYSDATETIMEOFFSET(),
        updated_at DATETIMEOFFSET NOT NULL DEFAULT SYSDATETIMEOFFSET(),
        deleted_at DATETIMEOFFSET NULL,
        version BIGINT NOT NULL DEFAULT 0,
        
        tenant_id UNIQUEIDENTIFIER NOT NULL,
        name NVARCHAR(150) NOT NULL,
        slug NVARCHAR(80) NOT NULL,
        description NVARCHAR(500) NULL,
        categoria NVARCHAR(50) NULL,
        subcategoria NVARCHAR(50) NULL,
        
        price DECIMAL(10,2) NOT NULL,
        promo_price DECIMAL(10,2) NULL,
        cost DECIMAL(10,2) NULL,
        
        track_stock BIT NOT NULL DEFAULT 0,
        stock_quantity INT NOT NULL DEFAULT 0,
        min_stock_alert INT NOT NULL DEFAULT 5,
        unlimited_stock BIT NOT NULL DEFAULT 0,
        
        points_reward INT NOT NULL DEFAULT 0,
        points_cost INT NULL,
        
        image_url NVARCHAR(500) NULL,
        thumbnail_url NVARCHAR(500) NULL,
        options NVARCHAR(MAX) NULL,
        ingredients NVARCHAR(MAX) NULL,
        allergens NVARCHAR(MAX) NULL,
        nutritional_info NVARCHAR(MAX) NULL,
        
        prep_time_min INT NOT NULL DEFAULT 5,
        prep_instructions NVARCHAR(1000) NULL,
        tags NVARCHAR(MAX) NULL,
        
        destaque BIT NOT NULL DEFAULT 0,
        display_order INT NOT NULL DEFAULT 0,
        status NVARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
        availability NVARCHAR(20) NOT NULL DEFAULT 'ALWAYS',
        schedule NVARCHAR(MAX) NULL,
        
        CONSTRAINT PK_produtos PRIMARY KEY (id),
        CONSTRAINT FK_produtos_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id),
        CONSTRAINT UK_produtos_tenant_slug UNIQUE (tenant_id, slug)
    );
    
    CREATE INDEX IX_produtos_tenant ON produtos(tenant_id);
    CREATE INDEX IX_produtos_tenant_categoria ON produtos(tenant_id, categoria);
    CREATE INDEX IX_produtos_tenant_status ON produtos(tenant_id, status);
    CREATE INDEX IX_produtos_tenant_destaque ON produtos(tenant_id, destaque);
    
    PRINT 'Tabela produtos criada';
END

-- ===========================================
-- Tabela: pedidos
-- ===========================================
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'pedidos')
BEGIN
    CREATE TABLE pedidos (
        id UNIQUEIDENTIFIER NOT NULL DEFAULT NEWID(),
        created_at DATETIMEOFFSET NOT NULL DEFAULT SYSDATETIMEOFFSET(),
        updated_at DATETIMEOFFSET NOT NULL DEFAULT SYSDATETIMEOFFSET(),
        deleted_at DATETIMEOFFSET NULL,
        version BIGINT NOT NULL DEFAULT 0,
        
        tenant_id UNIQUEIDENTIFIER NOT NULL,
        cliente_id UNIQUEIDENTIFIER NULL,
        numero NVARCHAR(30) NOT NULL,
        tipo NVARCHAR(20) NOT NULL DEFAULT 'LOCAL',
        status NVARCHAR(20) NOT NULL DEFAULT 'PENDING',
        
        subtotal DECIMAL(12,2) NOT NULL DEFAULT 0,
        discount DECIMAL(12,2) NOT NULL DEFAULT 0,
        delivery_fee DECIMAL(10,2) NOT NULL DEFAULT 0,
        total DECIMAL(12,2) NOT NULL DEFAULT 0,
        
        points_used INT NULL,
        points_earned INT NULL,
        loyalty_discount DECIMAL(10,2) NOT NULL DEFAULT 0,
        
        payment_method NVARCHAR(20) NULL,
        payment_status NVARCHAR(20) NOT NULL DEFAULT 'PENDING',
        payment_id NVARCHAR(100) NULL,
        
        estimated_ready_at DATETIMEOFFSET NULL,
        ready_at DATETIMEOFFSET NULL,
        delivered_at DATETIMEOFFSET NULL,
        cancelled_at DATETIMEOFFSET NULL,
        cancel_reason NVARCHAR(500) NULL,
        
        delivery_address NVARCHAR(300) NULL,
        delivery_neighborhood NVARCHAR(100) NULL,
        delivery_phone NVARCHAR(20) NULL,
        delivery_latitude DECIMAL(10,7) NULL,
        delivery_longitude DECIMAL(10,7) NULL,
        delivery_distance_km DECIMAL(5,2) NULL,
        delivery_time_min INT NULL,
        
        notes NVARCHAR(MAX) NULL,
        internal_notes NVARCHAR(MAX) NULL,
        source NVARCHAR(50) NULL,
        device_id NVARCHAR(100) NULL,
        
        CONSTRAINT PK_pedidos PRIMARY KEY (id),
        CONSTRAINT FK_pedidos_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id),
        CONSTRAINT FK_pedidos_cliente FOREIGN KEY (cliente_id) REFERENCES clientes(id),
        CONSTRAINT UK_pedidos_tenant_numero UNIQUE (tenant_id, numero)
    );
    
    CREATE INDEX IX_pedidos_tenant ON pedidos(tenant_id);
    CREATE INDEX IX_pedidos_tenant_status ON pedidos(tenant_id, status);
    CREATE INDEX IX_pedidos_tenant_tipo ON pedidos(tenant_id, tipo);
    CREATE INDEX IX_pedidos_tenant_created ON pedidos(tenant_id, created_at);
    CREATE INDEX IX_pedidos_cliente ON pedidos(cliente_id);
    
    PRINT 'Tabela pedidos criada';
END

-- ===========================================
-- Tabela: pedido_itens
-- ===========================================
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'pedido_itens')
BEGIN
    CREATE TABLE pedido_itens (
        id UNIQUEIDENTIFIER NOT NULL DEFAULT NEWID(),
        created_at DATETIMEOFFSET NOT NULL DEFAULT SYSDATETIMEOFFSET(),
        updated_at DATETIMEOFFSET NOT NULL DEFAULT SYSDATETIMEOFFSET(),
        deleted_at DATETIMEOFFSET NULL,
        version BIGINT NOT NULL DEFAULT 0,
        
        pedido_id UNIQUEIDENTIFIER NOT NULL,
        produto_id UNIQUEIDENTIFIER NULL,
        product_name NVARCHAR(150) NOT NULL,
        product_description NVARCHAR(500) NULL,
        quantity INT NOT NULL DEFAULT 1,
        unit_price DECIMAL(10,2) NOT NULL,
        promo_price DECIMAL(10,2) NULL,
        total_price DECIMAL(12,2) NOT NULL,
        
        points_earned INT NULL,
        points_cost INT NULL,
        customizations NVARCHAR(MAX) NULL,
        notes NVARCHAR(500) NULL,
        selected_options NVARCHAR(MAX) NULL,
        
        item_status NVARCHAR(20) NOT NULL DEFAULT 'PENDING',
        started_at DATETIMEOFFSET NULL,
        completed_at DATETIMEOFFSET NULL,
        
        CONSTRAINT PK_pedido_itens PRIMARY KEY (id),
        CONSTRAINT FK_pedido_itens_pedido FOREIGN KEY (pedido_id) REFERENCES pedidos(id),
        CONSTRAINT FK_pedido_itens_produto FOREIGN KEY (produto_id) REFERENCES produtos(id)
    );
    
    CREATE INDEX IX_pedido_itens_pedido ON pedido_itens(pedido_id);
    CREATE INDEX IX_pedido_itens_produto ON pedido_itens(produto_id);
    
    PRINT 'Tabela pedido_itens criada';
END

-- ===========================================
-- Tabela: recompensas
-- ===========================================
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'recompensas')
BEGIN
    CREATE TABLE recompensas (
        id UNIQUEIDENTIFIER NOT NULL DEFAULT NEWID(),
        created_at DATETIMEOFFSET NOT NULL DEFAULT SYSDATETIMEOFFSET(),
        updated_at DATETIMEOFFSET NOT NULL DEFAULT SYSDATETIMEOFFSET(),
        deleted_at DATETIMEOFFSET NULL,
        version BIGINT NOT NULL DEFAULT 0,
        
        tenant_id UNIQUEIDENTIFIER NOT NULL,
        name NVARCHAR(100) NOT NULL,
        slug NVARCHAR(80) NOT NULL,
        description NVARCHAR(500) NULL,
        tipo NVARCHAR(20) NOT NULL DEFAULT 'PRODUTO',
        points_cost INT NOT NULL,
        value DECIMAL(10,2) NULL,
        categoria NVARCHAR(50) NULL,
        produto_id UNIQUEIDENTIFIER NULL,
        
        max_redemptions_per_day INT NOT NULL DEFAULT 1,
        max_redemptions_per_client INT NULL,
        max_total_redemptions INT NULL,
        total_redemptions INT NOT NULL DEFAULT 0,
        
        valid_from DATETIMEOFFSET NULL,
        valid_until DATETIMEOFFSET NULL,
        
        image_url NVARCHAR(500) NULL,
        conditions NVARCHAR(MAX) NULL,
        applicable_products NVARCHAR(MAX) NULL,
        applicable_categories NVARCHAR(MAX) NULL,
        min_order_value DECIMAL(10,2) NULL,
        exclusive_tiers NVARCHAR(MAX) NULL,
        
        active BIT NOT NULL DEFAULT 1,
        display_order INT NOT NULL DEFAULT 0,
        
        CONSTRAINT PK_recompensas PRIMARY KEY (id),
        CONSTRAINT FK_recompensas_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id),
        CONSTRAINT FK_recompensas_produto FOREIGN KEY (produto_id) REFERENCES produtos(id),
        CONSTRAINT UK_recompensas_tenant_slug UNIQUE (tenant_id, slug)
    );
    
    CREATE INDEX IX_recompensas_tenant ON recompensas(tenant_id);
    CREATE INDEX IX_recompensas_tenant_active ON recompensas(tenant_id, active);
    CREATE INDEX IX_recompensas_tenant_categoria ON recompensas(tenant_id, categoria);
    CREATE INDEX IX_recompensas_points_cost ON recompensas(tenant_id, points_cost);
    
    PRINT 'Tabela recompensas criada';
END

-- ===========================================
-- Tabela: resgates
-- ===========================================
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'resgates')
BEGIN
    CREATE TABLE resgates (
        id UNIQUEIDENTIFIER NOT NULL DEFAULT NEWID(),
        created_at DATETIMEOFFSET NOT NULL DEFAULT SYSDATETIMEOFFSET(),
        updated_at DATETIMEOFFSET NOT NULL DEFAULT SYSDATETIMEOFFSET(),
        deleted_at DATETIMEOFFSET NULL,
        version BIGINT NOT NULL DEFAULT 0,
        
        tenant_id UNIQUEIDENTIFIER NOT NULL,
        cliente_id UNIQUEIDENTIFIER NOT NULL,
        recompensa_id UNIQUEIDENTIFIER NOT NULL,
        pedido_id UNIQUEIDENTIFIER NULL,
        
        points_spent INT NOT NULL,
        discount_applied DECIMAL(10,2) NULL,
        status NVARCHAR(20) NOT NULL DEFAULT 'PENDING',
        used_at DATETIMEOFFSET NULL,
        expires_at DATETIMEOFFSET NULL,
        notes NVARCHAR(500) NULL,
        voucher_code NVARCHAR(100) NULL,
        recompensa_snapshot NVARCHAR(MAX) NULL,
        
        CONSTRAINT PK_resgates PRIMARY KEY (id),
        CONSTRAINT FK_resgates_tenant FOREIGN KEY (tenant_id) REFERENCES tenants(id),
        CONSTRAINT FK_resgates_cliente FOREIGN KEY (cliente_id) REFERENCES clientes(id),
        CONSTRAINT FK_resgates_recompensa FOREIGN KEY (recompensa_id) REFERENCES recompensas(id),
        CONSTRAINT FK_resgates_pedido FOREIGN KEY (pedido_id) REFERENCES pedidos(id)
    );
    
    CREATE INDEX IX_resgates_tenant ON resgates(tenant_id);
    CREATE INDEX IX_resgates_cliente ON resgates(cliente_id);
    CREATE INDEX IX_resgates_recompensa ON resgates(recompensa_id);
    CREATE INDEX IX_resgates_pedido ON resgates(pedido_id);
    CREATE INDEX IX_resgates_created ON resgates(tenant_id, created_at);
    
    PRINT 'Tabela resgates criada';
END

-- ===========================================
-- Dados iniciais (Seed)
-- ===========================================

-- Tenant padrão
IF NOT EXISTS (SELECT 1 FROM tenants WHERE slug = 'cafe-aurora')
BEGIN
    INSERT INTO tenants (
        id, name, slug, description, address, phone, email, website, cnpj,
        primary_color, secondary_color, accent_color,
        points_per_real, min_points_redeem, points_expiry_months,
        welcome_bonus, birthday_bonus, referral_bonus,
        enable_local, enable_takeaway, enable_delivery,
        delivery_radius_km, delivery_fee, free_delivery_over,
        prep_time_default_min, auto_accept_orders, max_orders_per_hour,
        pix_key, enable_pix, enable_card, enable_cash, enable_loyalty_payment,
        card_processor, status, plan
    ) VALUES (
        NEWID(), 'Café Aurora', 'cafe-aurora', 'A melhor cafeteria da região',
        'Rua das Flores, 123 - Centro, São Paulo - SP',
        '(11) 99999-9999', 'contato@cafeaurora.com', 'https://cafeaurora.com.br', '12.345.678/0001-90',
        '#C74A2E', '#4A8C3E', '#EBA343',
        10, 50, 12, 50, 100, 200,
        1, 1, 1, 5, 8.00, 50.00, 15, 1, 50,
        'contato@cafeaurora.com', 1, 1, 1, 1, 'mercadopago', 'ACTIVE', 'FREE'
    );
    PRINT 'Tenant padrão criado';
END

-- Recompensas padrão
IF NOT EXISTS (SELECT 1 FROM recompensas WHERE slug = 'cafe-gratis')
BEGIN
    DECLARE @tenant_id UNIQUEIDENTIFIER;
    SELECT @tenant_id = id FROM tenants WHERE slug = 'cafe-aurora';
    
    INSERT INTO recompensas (tenant_id, name, slug, description, tipo, points_cost, value, categoria, active, display_order)
    VALUES 
        (@tenant_id, 'Café Grátis', 'cafe-gratis', 'Qualquer café do cardápio (até R$ 15)', 'PRODUTO', 100, 15.00, 'cafe', 1, 1),
        (@tenant_id, 'Desconto 10%', 'desconto-10', '10% de desconto no total do pedido', 'DESCONTO_PERCENT', 50, 10.00, 'desconto', 1, 2),
        (@tenant_id, 'R$ 10 de Crédito', 'credito-10', 'Crédito de R$ 10 para usar em qualquer compra', 'CREDITO', 200, 10.00, 'credito', 1, 3),
        (@tenant_id, 'Croissant Grátis', 'croissant-gratis', 'Qualquer croissant do cardápio', 'PRODUTO', 80, 12.00, 'doce', 1, 4),
        (@tenant_id, 'Bebida Gelada Grátis', 'bebida-gelada-gratis', 'Qualquer bebida gelada (frappé, cold brew, chá gelado)', 'PRODUTO', 120, 18.00, 'bebida_gelada', 1, 5);
    
    PRINT 'Recompensas padrão criadas';
END

PRINT 'Inicialização concluída com sucesso!';