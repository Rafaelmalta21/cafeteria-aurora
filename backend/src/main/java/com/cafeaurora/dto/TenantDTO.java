package com.cafeaurora.dto;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

public class TenantDTO {

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class TenantResponse {
        private UUID id;
        private String name;
        private String slug;
        private String description;
        private String address;
        private String phone;
        private String email;
        private String website;
        private String cnpj;
        private String primaryColor;
        private String secondaryColor;
        private String accentColor;
        private String logoLightUrl;
        private String logoDarkUrl;
        private String faviconUrl;
        private Tenant.TenantStatus status;
        private Tenant.TenantPlan plan;
        private java.time.OffsetDateTime planExpiresAt;
        private java.time.OffsetDateTime createdAt;
        private java.time.OffsetDateTime updatedAt;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class TenantCreateRequest {
        @NotBlank @Size(max = 150)
        private String name;

        @NotBlank @Size(max = 50)
        private String slug;

        @Size(max = 500)
        private String description;

        @Size(max = 200)
        private String address;

        @Size(max = 20)
        private String phone;

        @Email @Size(max = 150)
        private String email;

        @Size(max = 255)
        private String website;

        @Size(max = 20)
        private String cnpj;

        @Size(max = 7) @Pattern(regexp = "^#[0-9A-Fa-f]{6}$")
        private String primaryColor;

        @Size(max = 7) @Pattern(regexp = "^#[0-9A-Fa-f]{6}$")
        private String secondaryColor;

        @Size(max = 7) @Pattern(regexp = "^#[0-9A-Fa-f]{6}$")
        private String accentColor;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class TenantUpdateRequest {
        @Size(max = 150)
        private String name;

        @Size(max = 500)
        private String description;

        @Size(max = 200)
        private String address;

        @Size(max = 20)
        private String phone;

        @Email @Size(max = 150)
        private String email;

        @Size(max = 255)
        private String website;

        @Size(max = 20)
        private String cnpj;

        @Size(max = 7) @Pattern(regexp = "^#[0-9A-Fa-f]{6}$")
        private String primaryColor;

        @Size(max = 7) @Pattern(regexp = "^#[0-9A-Fa-f]{6}$")
        private String secondaryColor;

        @Size(max = 7) @Pattern(regexp = "^#[0-9A-Fa-f]{6}$")
        private String accentColor;

        @Size(max = 255)
        private String logoLightUrl;

        @Size(max = 255)
        private String logoDarkUrl;

        @Size(max = 255)
        private String faviconUrl;

        // Configurações Fidelidade
        @Min(1) @Max(1000)
        private Integer pointsPerReal;

        @Min(1) @Max(10000)
        private Integer minPointsRedeem;

        @Min(1) @Max(60)
        private Integer pointsExpiryMonths;

        @Min(0) @Max(10000)
        private Integer welcomeBonus;

        @Min(0) @Max(10000)
        private Integer birthdayBonus;

        @Min(0) @Max(10000)
        private Integer referralBonus;

        // Configurações Pedidos
        private Boolean enableLocal;
        private Boolean enableTakeaway;
        private Boolean enableDelivery;

        @Min(1) @Max(100)
        private Integer deliveryRadiusKm;

        @DecimalMin("0.0")
        private BigDecimal deliveryFee;

        @DecimalMin("0.0")
        private BigDecimal freeDeliveryOver;

        @Min(1) @Max(120)
        private Integer prepTimeDefaultMin;

        private Boolean autoAcceptOrders;

        @Min(1) @Max(500)
        private Integer maxOrdersPerHour;

        // Pagamentos
        private String pixKey;
        private Boolean enablePix;
        private Boolean enableCard;
        private Boolean enableCash;
        private Boolean enableLoyaltyPayment;
        private String cardProcessor;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class LoyaltyConfigRequest {
        @Min(1) @Max(1000)
        private Integer pointsPerReal;

        @Min(1) @Max(10000)
        private Integer minPointsRedeem;

        @Min(1) @Max(60)
        private Integer pointsExpiryMonths;

        @Min(0) @Max(10000)
        private Integer welcomeBonus;

        @Min(0) @Max(10000)
        private Integer birthdayBonus;

        @Min(0) @Max(10000)
        private Integer referralBonus;

        private List<LoyaltyTierRequest> tiers;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class LoyaltyTierRequest {
        @NotBlank @Size(max = 30)
        private String name;

        @Min(0)
        private Integer minPoints;

        @Size(max = 20)
        private String color;

        @Size(max = 200)
        private String benefits;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class DashboardStatsResponse {
        private long totalClientes;
        private long clientesAtivos;
        private long totalPedidos;
        private long pedidosHoje;
        private BigDecimal faturamentoTotal;
        private BigDecimal faturamentoHoje;
        private BigDecimal ticketMedio;
        private long totalPontos;
        private long resgatesHoje;
        private long produtosAtivos;
        private long produtosEstoqueBaixo;
    }
}