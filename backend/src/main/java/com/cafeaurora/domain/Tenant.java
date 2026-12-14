package com.cafeaurora.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Index;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "tenants",
    uniqueConstraints = {
        @UniqueConstraint(name = "uk_tenant_slug", columnNames = "slug"),
        @UniqueConstraint(name = "uk_tenant_email", columnNames = "email")
    },
    indexes = {
        @Index(name = "idx_tenant_slug", columnList = "slug"),
        @Index(name = "idx_tenant_status", columnList = "status")
    }
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Tenant extends BaseEntity {

    @NotBlank
    @Size(max = 150)
    @Column(name = "name", nullable = false, length = 150)
    private String name;

    @NotBlank
    @Size(max = 50)
    @Column(name = "slug", nullable = false, length = 50, unique = true)
    private String slug;

    @Size(max = 500)
    @Column(name = "description", length = 500)
    private String description;

    // Contato
    @Size(max = 200)
    @Column(name = "address", length = 200)
    private String address;

    @Size(max = 20)
    @Column(name = "phone", length = 20)
    private String phone;

    @Email
    @Size(max = 150)
    @Column(name = "email", length = 150)
    private String email;

    @Size(max = 255)
    @Column(name = "website", length = 255)
    private String website;

    @Size(max = 20)
    @Column(name = "cnpj", length = 20)
    private String cnpj;

    // Tema/Cores
    @Size(max = 7)
    @Column(name = "primary_color", length = 7)
    private String primaryColor = "#C74A2E";

    @Size(max = 7)
    @Column(name = "secondary_color", length = 7)
    private String secondaryColor = "#4A8C3E";

    @Size(max = 7)
    @Column(name = "accent_color", length = 7)
    private String accentColor = "#EBA343";

    @Size(max = 255)
    @Column(name = "logo_light_url", length = 255)
    private String logoLightUrl;

    @Size(max = 255)
    @Column(name = "logo_dark_url", length = 255)
    private String logoDarkUrl;

    @Size(max = 255)
    @Column(name = "favicon_url", length = 255)
    private String faviconUrl;

    // Configurações Fidelidade (JSON ou colunas separadas)
    @Column(name = "points_per_real")
    private Integer pointsPerReal = 10;

    @Column(name = "min_points_redeem")
    private Integer minPointsRedeem = 50;

    @Column(name = "points_expiry_months")
    private Integer pointsExpiryMonths = 12;

    @Column(name = "welcome_bonus")
    private Integer welcomeBonus = 50;

    @Column(name = "birthday_bonus")
    private Integer birthdayBonus = 100;

    @Column(name = "referral_bonus")
    private Integer referralBonus = 200;

    // Configurações Pedidos
    @Column(name = "enable_local")
    private Boolean enableLocal = true;

    @Column(name = "enable_takeaway")
    private Boolean enableTakeaway = true;

    @Column(name = "enable_delivery")
    private Boolean enableDelivery = true;

    @Column(name = "delivery_radius_km")
    private Integer deliveryRadiusKm = 5;

    @Column(name = "delivery_fee", precision = 10, scale = 2)
    private java.math.BigDecimal deliveryFee = java.math.BigDecimal.valueOf(8.00);

    @Column(name = "free_delivery_over", precision = 10, scale = 2)
    private java.math.BigDecimal freeDeliveryOver = java.math.BigDecimal.valueOf(50.00);

    @Column(name = "prep_time_default_min")
    private Integer prepTimeDefaultMin = 15;

    @Column(name = "auto_accept_orders")
    private Boolean autoAcceptOrders = true;

    @Column(name = "max_orders_per_hour")
    private Integer maxOrdersPerHour = 50;

    // Configurações Pagamentos
    @Column(name = "pix_key", length = 150)
    private String pixKey;

    @Column(name = "enable_pix")
    private Boolean enablePix = true;

    @Column(name = "enable_card")
    private Boolean enableCard = true;

    @Column(name = "enable_cash")
    private Boolean enableCash = true;

    @Column(name = "enable_loyalty_payment")
    private Boolean enableLoyaltyPayment = true;

    @Size(max = 50)
    @Column(name = "card_processor", length = 50)
    private String cardProcessor = "mercadopago";

    // Status
    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 20)
    @Builder.Default
    private TenantStatus status = TenantStatus.ACTIVE;

    // Planos/Assinatura (futuro)
    @Enumerated(EnumType.STRING)
    @Column(name = "plan", length = 20)
    private TenantPlan plan = TenantPlan.FREE;

    @Column(name = "plan_expires_at")
    private java.time.OffsetDateTime planExpiresAt;

    public enum TenantStatus {
        ACTIVE, INACTIVE, SUSPENDED, TRIAL
    }

    public enum TenantPlan {
        FREE, BASIC, PRO, ENTERPRISE
    }
}