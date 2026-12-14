package com.cafeaurora.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Index;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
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
import java.util.UUID;

@Entity
@Table(name = "pedido_itens",
    indexes = {
        @Index(name = "idx_pedido_item_pedido", columnList = "pedido_id"),
        @Index(name = "idx_pedido_item_produto", columnList = "produto_id")
    }
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PedidoItem extends BaseEntity {

    @NotNull
    @ManyToOne(optional = false)
    private Pedido pedido;

    @ManyToOne
    private Produto produto;

    // Snapshot do produto no momento do pedido
    @NotBlank
    @Size(max = 150)
    @Column(name = "product_name", nullable = false, length = 150)
    private String productName;

    @Size(max = 500)
    @Column(name = "product_description", length = 500)
    private String productDescription;

    @NotNull
    @Positive
    @Column(name = "quantity", nullable = false)
    private Integer quantity = 1;

    @NotNull
    @PositiveOrZero
    @Column(name = "unit_price", nullable = false, precision = 10, scale = 2)
    private BigDecimal unitPrice;

    @Column(name = "promo_price", precision = 10, scale = 2)
    private BigDecimal promoPrice;

    @Column(name = "total_price", precision = 12, scale = 2)
    private BigDecimal totalPrice;

    // Fidelidade
    @Column(name = "points_earned")
    private Integer pointsEarned;

    @Column(name = "points_cost")
    private Integer pointsCost;

    // Personalização
    @Column(name = "customizations", columnDefinition = "JSON")
    private String customizations;

    @Size(max = 500)
    @Column(name = "notes", length = 500)
    private String notes;

    // Opções selecionadas (ex: tamanho, açúcar, leite)
    @Column(name = "selected_options", columnDefinition = "JSON")
    private String selectedOptions;

    // Status do item (para cozinha)
    @Enumerated(EnumType.STRING)
    @Column(name = "item_status", length = 20)
    @Builder.Default
    private ItemStatus itemStatus = ItemStatus.PENDING;

    @Column(name = "started_at")
    private OffsetDateTime startedAt;

    @Column(name = "completed_at")
    private OffsetDateTime completedAt;

    // Métodos de negócio
    public void calculateTotal() {
        BigDecimal effectivePrice = promoPrice != null && promoPrice.compareTo(BigDecimal.ZERO) > 0
            ? promoPrice : unitPrice;
        this.totalPrice = effectivePrice.multiply(BigDecimal.valueOf(quantity));
    }

    public void markPreparing() {
        this.itemStatus = ItemStatus.PREPARING;
        this.startedAt = OffsetDateTime.now();
    }

    public void markReady() {
        this.itemStatus = ItemStatus.READY;
        this.completedAt = OffsetDateTime.now();
    }

    public enum ItemStatus {
        PENDING, PREPARING, READY, DELIVERED, CANCELLED
    }
}