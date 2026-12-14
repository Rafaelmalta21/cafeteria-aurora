package com.cafeaurora.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Index;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotNull;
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
@Table(name = "resgates",
    indexes = {
        @Index(name = "idx_resgate_tenant", columnList = "tenant_id"),
        @Index(name = "idx_resgate_cliente", columnList = "cliente_id"),
        @Index(name = "idx_resgate_recompensa", columnList = "recompensa_id"),
        @Index(name = "idx_resgate_pedido", columnList = "pedido_id"),
        @Index(name = "idx_resgate_created", columnList = "tenant_id, created_at")
    }
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Resgate extends BaseEntity {

    @NotNull
    @ManyToOne(optional = false)
    private Tenant tenant;

    @NotNull
    @ManyToOne(optional = false)
    private Cliente cliente;

    @NotNull
    @ManyToOne(optional = false)
    private Recompensa recompensa;

    @ManyToOne
    private Pedido pedido;

    @NotNull
    @Column(name = "points_spent", nullable = false)
    private Integer pointsSpent;

    @Column(name = "discount_applied", precision = 10, scale = 2)
    private BigDecimal discountApplied;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 20)
    @Builder.Default
    private Status status = Status.PENDING;

    @Column(name = "used_at")
    private OffsetDateTime usedAt;

    @Column(name = "expires_at")
    private OffsetDateTime expiresAt;

    @Size(max = 500)
    @Column(name = "notes", length = 500)
    private String notes;

    @Size(max = 100)
    @Column(name = "voucher_code", length = 100)
    private String voucherCode;

    // Para auditoria
    @Column(name = "recompensa_snapshot", columnDefinition = "JSON")
    private String recompensaSnapshot;

    public enum Status {
        PENDING, USED, EXPIRED, CANCELLED
    }

    public boolean isExpired() {
        return expiresAt != null && OffsetDateTime.now().isAfter(expiresAt);
    }

    public void markUsed(Pedido pedido) {
        this.status = Status.USED;
        this.usedAt = OffsetDateTime.now();
        this.pedido = pedido;
    }

    public void cancel() {
        this.status = Status.CANCELLED;
    }
}