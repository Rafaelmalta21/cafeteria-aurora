package com.cafeaurora.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Index;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.UUID;

@Entity
@Table(name = "recompensas",
    uniqueConstraints = {
        @UniqueConstraint(name = "uk_recompensa_tenant_slug", columnNames = {"tenant_id", "slug"})
    },
    indexes = {
        @Index(name = "idx_recompensa_tenant", columnList = "tenant_id"),
        @Index(name = "idx_recompensa_tenant_active", columnList = "tenant_id, active"),
        @Index(name = "idx_recompensa_tenant_categoria", columnList = "tenant_id, categoria"),
        @Index(name = "idx_recompensa_points_cost", columnList = "tenant_id, points_cost")
    }
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Recompensa extends BaseEntity {

    @NotNull
    @ManyToOne(optional = false)
    private Tenant tenant;

    @NotBlank
    @Size(max = 100)
    @Column(name = "name", nullable = false, length = 100)
    private String name;

    @NotBlank
    @Size(max = 80)
    @Column(name = "slug", nullable = false, length = 80)
    private String slug;

    @Size(max = 500)
    @Column(name = "description", length = 500)
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(name = "tipo", nullable = false, length = 20)
    @Builder.Default
    private TipoRecompensa tipo = TipoRecompensa.PRODUTO;

    @NotNull
    @Positive
    @Column(name = "points_cost", nullable = false)
    private Integer pointsCost;

    @PositiveOrZero
    @Column(name = "value", precision = 10, scale = 2)
    private BigDecimal value;

    @Size(max = 50)
    @Column(name = "categoria", length = 50)
    private String categoria;

    @ManyToOne
    private Produto produto;

    // Limites
    @Column(name = "max_redemptions_per_day")
    @Builder.Default
    private Integer maxRedemptionsPerDay = 1;

    @Column(name = "max_redemptions_per_client")
    private Integer maxRedemptionsPerClient;

    @Column(name = "max_total_redemptions")
    private Integer maxTotalRedemptions;

    @Column(name = "total_redemptions")
    @Builder.Default
    private Integer totalRedemptions = 0;

    // Validade
    @Column(name = "valid_from")
    private OffsetDateTime validFrom;

    @Column(name = "valid_until")
    private OffsetDateTime validUntil;

    // Imagem
    @Size(max = 500)
    @Column(name = "image_url", length = 500)
    private String imageUrl;

    // Condições (JSON)
    @Column(name = "conditions", columnDefinition = "JSON")
    private String conditions;

    // Produtos aplicáveis (para descontos)
    @Column(name = "applicable_products", columnDefinition = "JSON")
    private String applicableProducts;

    // Categorias aplicáveis
    @Column(name = "applicable_categories", columnDefinition = "JSON")
    private String applicableCategories;

    // Valor mínimo do pedido
    @Column(name = "min_order_value", precision = 10, scale = 2)
    private BigDecimal minOrderValue;

    // Exclusivo para tiers
    @Column(name = "exclusive_tiers", columnDefinition = "JSON")
    private String exclusiveTiers;

    // Status
    @Column(name = "active")
    @Builder.Default
    private Boolean active = true;

    @Column(name = "display_order")
    @Builder.Default
    private Integer displayOrder = 0;

    public enum TipoRecompensa {
        PRODUTO,           // Produto grátis
        DESCONTO_PERCENT,  // Desconto percentual (%)
        DESCONTO_FIXO,     // Desconto valor fixo (R$)
        CREDITO,           // Crédito na conta
        FRETE_GRATIS,      // Frete grátis
        BRINDE             // Brinde extra
    }

    // Métodos de negócio
    public boolean isValidNow() {
        OffsetDateTime now = OffsetDateTime.now();
        if (!active) return false;
        if (validFrom != null && now.isBefore(validFrom)) return false;
        if (validUntil != null && now.isAfter(validUntil)) return false;
        if (maxTotalRedemptions != null && totalRedemptions >= maxTotalRedemptions) return false;
        return true;
    }

    public boolean canRedeem(Cliente cliente, Integer todayRedemptions) {
        if (!isValidNow()) return false;
        if (cliente == null || !cliente.canRedeem(pointsCost)) return false;
        if (maxRedemptionsPerDay != null && todayRedemptions >= maxRedemptionsPerDay) return false;
        if (maxRedemptionsPerClient != null) {
            // Verificar quantas vezes este cliente já resgatou hoje
        }
        if (exclusiveTiers != null && !exclusiveTiers.isEmpty()) {
            // Verificar se o tier do cliente está na lista
        }
        return true;
    }

    public void incrementRedemptions() {
        this.totalRedemptions = (this.totalRedemptions == null ? 0 : this.totalRedemptions) + 1;
    }
}