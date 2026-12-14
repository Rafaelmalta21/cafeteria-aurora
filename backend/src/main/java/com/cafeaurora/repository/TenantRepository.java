package com.cafeaurora.repository;

import com.cafeaurora.domain.Tenant;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface TenantRepository extends JpaRepository<Tenant, UUID> {

    Optional<Tenant> findBySlug(String slug);

    Optional<Tenant> findByEmail(String email);

    boolean existsBySlug(String slug);

    boolean existsByEmail(String email);

    @Query("SELECT t FROM Tenant t WHERE t.status = com.cafeaurora.domain.Tenant.TenantStatus.ACTIVE")
    Page<Tenant> findAllActive(Pageable pageable);

    @Query("SELECT t FROM Tenant t WHERE t.status = com.cafeaurora.domain.Tenant.TenantStatus.ACTIVE AND (LOWER(t.name) LIKE %:term% OR LOWER(t.slug) LIKE %:term%)")
    Page<Tenant> searchActive(@Param("term") String term, Pageable pageable);

    long countByStatus(Tenant.TenantStatus status);
}