package com.cafeaurora.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Index;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.UUID;

@Entity
@Table(name = "produtos",
    uniqueConstraints = {
        @UniqueConstraint(name = "uk_produto_tenant_slug", columnNames = {"tenant_id", "slug"})
    },
    indexes = {
        @Index(name = "idx_produto_tenant", columnList = "tenant_id"),
        @Index(name = "idx_produto_tenant_categoria", columnList = "tenant_id, categoria"),
        @Index(name = "idx_produto_tenant_status", columnList = "tenant_id, status"),
        @Index(name = "idx_produto_tenant_destaque", columnList = "tenant_id, destaque")
    }
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Produto extends BaseEntity {

    @NotNull
    @ManyToOne(optional = false)
    private Tenant tenant;

    @NotBlank
    @Size(max = 150)
    @Column(name = "name", nullable = false, length = 150)
    private String name;

    @NotBlank
    @Size(max = 80)
    @Column(name = "slug", nullable = false, length = 80)
    private String slug;

    @Size(max = 500)
    @Column(name = "description", length = 500)
    private String description;

    @Size(max = 50)
    @Column(name = "categoria", length = 50)
    private String categoria;

    @Size(max = 50)
    @Column(name = "subcategoria", length = 50)
    private String subcategoria;

    @NotNull
    @PositiveOrZero
    @Column(name = "price", nullable = false, precision = 10, scale = 2)
    private BigDecimal price;

    @PositiveOrZero
    @Column(name = "promo_price", precision = 10, scale = 2)
    private BigDecimal promoPrice;

    @Column(name = "cost", precision = 10, scale = 2)
    private BigDecimal cost;

    // Estoque
    @Column(name = "track_stock")
    @Builder.Default
    private Boolean trackStock = false;

    @Column(name = "stock_quantity")
    @Builder.Default
    private Integer stockQuantity = 0;

    @Column(name = "min_stock_alert")
    @Builder.Default
    private Integer minStockAlert = 5;

    @Column(name = "unlimited_stock")
    @Builder.Default
    private Boolean unlimitedStock = false;

    // Fidelidade
    @Column(name = "points_reward")
    @Builder.Default
    private Integer pointsReward = 0;

    @Column(name = "points_cost")
    private Integer pointsCost;

    // Imagem
    @Size(max = 500)
    @Column(name = "image_url", length = 500)
    private String imageUrl;

    @Size(max = 500)
    @Column(name = "thumbnail_url", length = 500)
    private String thumbnailUrl;

    // Opções/Variantes (JSON)
    @Column(name = "options", columnDefinition = "JSON")
    private String options;

    // Ingredientes/Alergenos (JSON)
    @Column(name = "ingredients", columnDefinition = "JSON")
    private String ingredients;

    @Column(name = "allergens", columnDefinition = "JSON")
    private String allergens;

    // Nutricional (JSON)
    @Column(name = "nutritional_info", columnDefinition = "JSON")
    private String nutritionalInfo;

    // Preparo
    @Column(name = "prep_time_min")
    @Builder.Default
    private Integer prepTimeMin = 5;

    @Size(max = 1000)
    @Column(name = "prep_instructions", length = 1000)
    private String prepInstructions;

    // Tags
    @Column(name = "tags", columnDefinition = "JSON")
    private String tags;

    // Destaque/Ordenação
    @Column(name = "destaque")
    @Builder.Default
    private Boolean destaque = false;

    @Column(name = "display_order")
    @Builder.Default
    private Integer displayOrder = 0;

    // Status
    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 20)
    @Builder.Default
    private ProdutoStatus status = ProdutoStatus.ACTIVE;

    @Enumerated(EnumType.STRING)
    @Column(name = "availability", length = 20)
    @Builder.Default
    private Availability availability = Availability.ALWAYS;

    // Disponibilidade por horário (JSON)
    @Column(name = "schedule", columnDefinition = "JSON")
    private String schedule;

    public enum ProdutoStatus {
        ACTIVE, INACTIVE, DISCONTINUED, OUT_OF_STOCK
    }

    public enum Availability {
        ALWAYS, SCHEDULE, CUSTOM
    }

    // Métodos de negócio
    public BigDecimal getEffectivePrice() {
        return promoPrice != null && promoPrice.compareTo(BigDecimal.ZERO) > 0 && promoPrice.compareTo(price) < 0
            ? promoPrice : price;
    }

    public boolean isInStock(Integer quantity) {
        if (unlimitedStock != null && unlimitedStock) return true;
        if (trackStock != null && trackStock) {
            return stockQuantity != null && stockQuantity >= quantity;
        }
        return true; // Não rastreia estoque
    }

    public void decreaseStock(Integer quantity) {
        if (trackStock != null && trackStock && stockQuantity != null && !unlimitedStock) {
            this.stockQuantity = Math.max(0, this.stockQuantity - quantity);
            if (this.stockQuantity <= (minStockAlert != null ? minStockAlert : 5)) {
                // Trigger alerta de estoque baixo
            }
            if (this.stockQuantity == 0) {
                this.status = ProdutoStatus.OUT_OF_STOCK;
            }
        }
    }

    public boolean isAvailableNow() {
        if (status != ProdutoStatus.ACTIVE) return false;
        if (availability == Availability.ALWAYS) return true;
        // TODO: verificar schedule se CUSTOM
        return true;
    }
}