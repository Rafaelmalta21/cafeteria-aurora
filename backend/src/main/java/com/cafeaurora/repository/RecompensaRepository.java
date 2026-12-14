package com.cafeaurora.repository;

import com.cafeaurora.domain.Recompensa;
import com.cafeaurora.domain.Tenant;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface RecompensaRepository extends JpaRepository<Recompensa, UUID> {

    Optional<Recompensa> findByTenantAndSlug(Tenant tenant, String slug);

    boolean existsByTenantAndSlug(Tenant tenant, String slug);

    @Query("SELECT r FROM Recompensa r WHERE r.tenant = :tenant AND r.active = true")
    List<Recompensa> findAllActiveByTenant(@Param("tenant") Tenant tenant);

    @Query("SELECT r FROM Recompensa r WHERE r.tenant = :tenant AND r.active = true AND r.tipo = :tipo")
    List<Recompensa> findActiveByTenantAndTipo(@Param("tenant") Tenant tenant, @Param("tipo") Recompensa.TipoRecompensa tipo);

    @Query("SELECT r FROM Recompensa r WHERE r.tenant = :tenant AND r.active = true AND r.pointsCost <= :points ORDER BY r.pointsCost ASC")
    List<Recompensa> findAffordableByTenantAndPoints(@Param("tenant") Tenant tenant, @Param("points") int points);

    @Query("SELECT r FROM Recompensa r WHERE r.tenant = :tenant AND r.active = true AND (r.validUntil IS NULL OR r.validUntil >= :now) AND (r.validFrom IS NULL OR r.validFrom <= :now) ORDER BY r.pointsCost ASC")
    List<Recompensa> findValidByTenant(@Param("tenant") Tenant tenant, @Param("now") java.time.OffsetDateTime now);

    @Query("SELECT r FROM Recompensa r WHERE r.tenant = :tenant AND r.active = true AND r.categoria = :categoria ORDER BY r.pointsCost ASC")
    List<Recompensa> findActiveByTenantAndCategoria(@Param("tenant") Tenant tenant, @Param("categoria") String categoria);

    @Query("SELECT r FROM Recompensa r WHERE r.tenant = :tenant ORDER BY r.createdAt DESC")
    Page<Recompensa> findAllByTenant(@Param("tenant") Tenant tenant, Pageable pageable);

    @Query("SELECT r FROM Recompensa r WHERE r.tenant = :tenant AND r.active = true AND r.maxTotalRedemptions IS NOT NULL AND r.totalRedemptions >= r.maxTotalRedemptions")
    List<Recompensa> findExhaustedByTenant(@Param("tenant") Tenant tenant);
}