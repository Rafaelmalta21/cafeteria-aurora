package com.cafeaurora.domain;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Index;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "pedidos",
    uniqueConstraints = {
        @UniqueConstraint(name = "uk_pedido_numero", columnNames = {"tenant_id", "numero"})
    },
    indexes = {
        @Index(name = "idx_pedido_tenant", columnList = "tenant_id"),
        @Index(name = "idx_pedido_tenant_status", columnList = "tenant_id, status"),
        @Index(name = "idx_pedido_tenant_type", columnList = "tenant_id, tipo"),
        @Index(name = "idx_pedido_tenant_created", columnList = "tenant_id, created_at"),
        @Index(name = "idx_pedido_cliente", columnList = "cliente_id"),
        @Index(name = "idx_pedido_numero", columnList = "tenant_id, numero")
    }
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Pedido extends BaseEntity {

    @NotNull
    @ManyToOne(optional = false)
    private Tenant tenant;

    @ManyToOne
    private Cliente cliente;

    @NotBlank
    @Size(max = 30)
    @Column(name = "numero", nullable = false, length = 30)
    private String numero;

    @Enumerated(EnumType.STRING)
    @Column(name = "tipo", nullable = false, length = 20)
    @Builder.Default
    private PedidoTipo tipo = PedidoTipo.LOCAL;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 20)
    @Builder.Default
    private PedidoStatus status = PedidoStatus.PENDING;

    // Itens
    @OneToMany(mappedBy = "pedido", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<PedidoItem> itens = new ArrayList<>();

    // Valores
    @NotNull
    @Column(name = "subtotal", nullable = false, precision = 12, scale = 2)
    private BigDecimal subtotal = BigDecimal.ZERO;

    @Column(name = "discount", precision = 12, scale = 2)
    private BigDecimal discount = BigDecimal.ZERO;

    @Column(name = "delivery_fee", precision = 10, scale = 2)
    private BigDecimal deliveryFee = BigDecimal.ZERO;

    @NotNull
    @Column(name = "total", nullable = false, precision = 12, scale = 2)
    private BigDecimal total = BigDecimal.ZERO;

    // Fidelidade
    @Column(name = "points_used")
    private Integer pointsUsed;

    @Column(name = "points_earned")
    private Integer pointsEarned;

    @Column(name = "loyalty_discount", precision = 10, scale = 2)
    private BigDecimal loyaltyDiscount = BigDecimal.ZERO;

    // Pagamento
    @Enumerated(EnumType.STRING)
    @Column(name = "payment_method", length = 20)
    private PaymentMethod paymentMethod;

    @Enumerated(EnumType.STRING)
    @Column(name = "payment_status", length = 20)
    @Builder.Default
    private PaymentStatus paymentStatus = PaymentStatus.PENDING;

    @Size(max = 100)
    @Column(name = "payment_id", length = 100)
    private String paymentId;

    // Tempo
    @Column(name = "estimated_ready_at")
    private OffsetDateTime estimatedReadyAt;

    @Column(name = "ready_at")
    private OffsetDateTime readyAt;

    @Column(name = "delivered_at")
    private OffsetDateTime deliveredAt;

    @Column(name = "cancelled_at")
    private OffsetDateTime cancelledAt;

    @Size(max = 500)
    @Column(name = "cancel_reason", length = 500)
    private String cancelReason;

    // Endereço (para delivery)
    @Size(max = 300)
    @Column(name = "delivery_address", length = 300)
    private String deliveryAddress;

    @Size(max = 100)
    @Column(name = "delivery_neighborhood", length = 100)
    private String deliveryNeighborhood;

    @Size(max = 20)
    @Column(name = "delivery_phone", length = 20)
    private String deliveryPhone;

    @Column(name = "delivery_latitude", precision = 10, scale = 7)
    private BigDecimal deliveryLatitude;

    @Column(name = "delivery_longitude", precision = 10, scale = 7)
    private BigDecimal deliveryLongitude;

    @Column(name = "delivery_distance_km", precision = 5, scale = 2)
    private BigDecimal deliveryDistanceKm;

    @Column(name = "delivery_time_min")
    private Integer deliveryTimeMin;

    // Observações
    @Column(name = "notes", columnDefinition = "TEXT")
    private String notes;

    @Column(name = "internal_notes", columnDefinition = "TEXT")
    private String internalNotes;

    // Dispositivo/Origem
    @Size(max = 50)
    @Column(name = "source", length = 50)
    private String source;

    @Size(max = 100)
    @Column(name = "device_id", length = 100)
    private String deviceId;

    // Métodos de negócio
    public void addItem(PedidoItem item) {
        item.setPedido(this);
        this.itens.add(item);
        recalculateTotals();
    }

    public void removeItem(PedidoItem item) {
        this.itens.remove(item);
        item.setPedido(null);
        recalculateTotals();
    }

    public void recalculateTotals() {
        this.subtotal = itens.stream()
            .map(PedidoItem::getTotalPrice)
            .reduce(BigDecimal.ZERO, BigDecimal::add);

        this.total = this.subtotal
            .subtract(this.discount != null ? this.discount : BigDecimal.ZERO)
            .subtract(this.loyaltyDiscount != null ? this.loyaltyDiscount : BigDecimal.ZERO)
            .add(this.deliveryFee != null ? this.deliveryFee : BigDecimal.ZERO);

        if (this.total.compareTo(BigDecimal.ZERO) < 0) {
            this.total = BigDecimal.ZERO;
        }
    }

    public void transitionTo(PedidoStatus newStatus) {
        this.status = newStatus;
        OffsetDateTime now = OffsetDateTime.now();

        switch (newStatus) {
            case PREPARING -> {}
            case READY -> this.readyAt = now;
            case DELIVERED -> this.deliveredAt = now;
            case CANCELLED -> this.cancelledAt = now;
            default -> {}
        }
    }

    public boolean canTransitionTo(PedidoStatus newStatus) {
        // Validações de transição de status
        return switch (this.status) {
            case PENDING -> newStatus == PedidoStatus.PREPARING || newStatus == PedidoStatus.CANCELLED;
            case PREPARING -> newStatus == PedidoStatus.READY || newStatus == PedidoStatus.CANCELLED;
            case READY -> newStatus == PedidoStatus.DELIVERED || newStatus == PedidoStatus.CANCELLED;
            case DELIVERED, CANCELLED -> false;
        };
    }

    public boolean isActive() {
        return status != PedidoStatus.DELIVERED && status != PedidoStatus.CANCELLED;
    }

    public enum PedidoTipo {
        LOCAL, TAKEAWAY, DELIVERY
    }

    public enum PedidoStatus {
        PENDING, CONFIRMED, PREPARING, READY, OUT_FOR_DELIVERY, DELIVERED, CANCELLED
    }

    public enum PaymentMethod {
        CASH, CARD, PIX, LOYALTY_POINTS, MIXED
    }

    public enum PaymentStatus {
        PENDING, PAID, PARTIAL, REFUNDED, FAILED
    }
}