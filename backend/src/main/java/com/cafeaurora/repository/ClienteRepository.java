package com.cafeaurora.repository;

import com.cafeaurora.domain.Cliente;
import com.cafeaurora.domain.Tenant;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.OffsetDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface ClienteRepository extends JpaRepository<Cliente, UUID> {

    Optional<Cliente> findByTenantAndEmail(Tenant tenant, String email);

    Optional<Cliente> findByTenantAndPhone(Tenant tenant, String phone);

    Optional<Cliente> findByTenantAndReferralCode(Tenant tenant, String referralCode);

    boolean existsByTenantAndEmail(Tenant tenant, String email);

    boolean existsByTenantAndPhone(Tenant tenant, String phone);

    boolean existsByTenantAndReferralCode(Tenant tenant, String referralCode);

    @Query("SELECT c FROM Cliente c WHERE c.tenant = :tenant AND c.status = com.cafeaurora.domain.Cliente.ClienteStatus.ACTIVE")
    Page<Cliente> findAllActiveByTenant(@Param("tenant") Tenant tenant, Pageable pageable);

    @Query("SELECT c FROM Cliente c WHERE c.tenant = :tenant AND c.status = com.cafeaurora.domain.Cliente.ClienteStatus.ACTIVE AND (LOWER(c.name) LIKE %:term% OR LOWER(c.email) LIKE %:term% OR c.phone LIKE %:term%)")
    Page<Cliente> searchActiveByTenant(@Param("tenant") Tenant tenant, @Param("term") String term, Pageable pageable);

    @Query("SELECT c FROM Cliente c WHERE c.tenant = :tenant AND c.birthDate IS NOT NULL AND FUNCTION('MONTH', c.birthDate) = :month AND FUNCTION('DAY', c.birthDate) = :day")
    List<Cliente> findBirthdaysByTenant(@Param("tenant") Tenant tenant, @Param("month") int month, @Param("day") int day);

    @Query("SELECT c FROM Cliente c WHERE c.tenant = :tenant AND c.lastVisitAt IS NOT NULL AND c.lastVisitAt < :since")
    List<Cliente> findInactiveSince(@Param("tenant") Tenant tenant, @Param("since") OffsetDateTime since);

    @Query("SELECT c FROM Cliente c WHERE c.tenant = :tenant AND c.points >= :minPoints ORDER BY c.points DESC")
    List<Cliente> findTopClientsByPoints(@Param("tenant") Tenant tenant, @Param("minPoints") int minPoints, Pageable pageable);

    @Query("SELECT COUNT(c) FROM Cliente c WHERE c.tenant = :tenant AND c.status = com.cafeaurora.domain.Cliente.ClienteStatus.ACTIVE")
    long countActiveByTenant(@Param("tenant") Tenant tenant);

    @Query("SELECT SUM(c.points) FROM Cliente c WHERE c.tenant = :tenant AND c.status = com.cafeaurora.domain.Cliente.ClienteStatus.ACTIVE")
    Long sumPointsByTenant(@Param("tenant") Tenant tenant);

    @Query("SELECT SUM(c.totalSpent) FROM Cliente c WHERE c.tenant = :tenant AND c.status = com.cafeaurora.domain.Cliente.ClienteStatus.ACTIVE")
    java.math.BigDecimal sumTotalSpentByTenant(@Param("tenant") Tenant tenant);
}