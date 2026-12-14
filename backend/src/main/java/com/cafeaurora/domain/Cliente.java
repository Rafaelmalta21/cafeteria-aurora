package com.cafeaurora.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Index;
import jakarta.persistence.ManyToOne;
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

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.util.UUID;

@Entity
@Table(name = "clientes",
    uniqueConstraints = {
        @UniqueConstraint(name = "uk_cliente_tenant_email", columnNames = {"tenant_id", "email"}),
        @UniqueConstraint(name = "uk_cliente_tenant_phone", columnNames = {"tenant_id", "phone"})
    },
    indexes = {
        @Index(name = "idx_cliente_tenant", columnList = "tenant_id"),
        @Index(name = "idx_cliente_tenant_status", columnList = "tenant_id, status"),
        @Index(name = "idx_cliente_tenant_tier", columnList = "tenant_id, tier"),
        @Index(name = "idx_cliente_tenant_name", columnList = "tenant_id, name"),
        @Index(name = "idx_cliente_birth_date", columnList = "tenant_id, birth_date")
    }
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Cliente extends BaseEntity {

    @NotNull
    @ManyToOne(optional = false)
    private Tenant tenant;

    @NotBlank
    @Size(max = 150)
    @Column(name = "name", nullable = false, length = 150)
    private String name;

    @Email
    @Size(max = 150)
    @Column(name = "email", length = 150)
    private String email;

    @Size(max = 20)
    @Column(name = "phone", length = 20)
    private String phone;

    @Column(name = "birth_date")
    private LocalDate birthDate;

    @Size(max = 300)
    @Column(name = "address", length = 300)
    private String address;

    @Size(max = 100)
    @Column(name = "favorite_product", length = 100)
    private String favoriteProduct;

    @Size(max = 255)
    @Column(name = "password_hash", length = 255)
    private String passwordHash;

    // Fidelidade
    @Column(name = "points")
    @Builder.Default
    private Integer points = 0;

    @Enumerated(EnumType.STRING)
    @Column(name = "tier", nullable = false, length = 20)
    @Builder.Default
    private ClienteTier tier = ClienteTier.BRONZE;

    @Column(name = "total_spent", precision = 12, scale = 2)
    @Builder.Default
    private BigDecimal totalSpent = BigDecimal.ZERO;

    @Column(name = "visits_count")
    @Builder.Default
    private Integer visitsCount = 0;

    @Column(name = "last_visit_at")
    private OffsetDateTime lastVisitAt;

    @Column(name = "last_purchase_at")
    private OffsetDateTime lastPurchaseAt;

    // Status
    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 20)
    @Builder.Default
    private ClienteStatus status = ClienteStatus.ACTIVE;

    // Referral
    @Column(name = "referral_code", length = 20, unique = true)
    private String referralCode;

    @Column(name = "referred_by_id")
    private UUID referredById;

    @Column(name = "referral_bonus_claimed")
    @Builder.Default
    private Boolean referralBonusClaimed = false;

    // Observações
    @Column(name = "notes", columnDefinition = "TEXT")
    private String notes;

    // Tags/Campos personalizados (JSON)
    @Column(name = "custom_fields", columnDefinition = "JSON")
    private String customFields;

    public enum ClienteStatus {
        ACTIVE, INACTIVE, BLOCKED
    }

    public enum ClienteTier {
        BRONZE, SILVER, GOLD, PLATINUM
    }

    // Métodos de negócio
    public void addPoints(Integer points) {
        this.points = (this.points == null ? 0 : this.points) + points;
        updateTier();
    }

    public void subtractPoints(Integer points) {
        this.points = Math.max(0, (this.points == null ? 0 : this.points) - points);
        updateTier();
    }

    public void registerVisit(BigDecimal amount) {
        this.visitsCount = (this.visitsCount == null ? 0 : this.visitsCount) + 1;
        this.totalSpent = (this.totalSpent == null ? BigDecimal.ZERO : this.totalSpent).add(amount);
        this.lastVisitAt = OffsetDateTime.now();
        this.lastPurchaseAt = OffsetDateTime.now();
        updateTier();
    }

    private void updateTier() {
        int pts = this.points == null ? 0 : this.points;
        if (pts >= 500) {
            this.tier = ClienteTier.PLATINUM;
        } else if (pts >= 300) {
            this.tier = ClienteTier.GOLD;
        } else if (pts >= 100) {
            this.tier = ClienteTier.SILVER;
        } else {
            this.tier = ClienteTier.BRONZE;
        }
    }

    public boolean canRedeem(Integer minPoints) {
        return this.status == ClienteStatus.ACTIVE && (this.points == null ? 0 : this.points) >= minPoints;
    }
}