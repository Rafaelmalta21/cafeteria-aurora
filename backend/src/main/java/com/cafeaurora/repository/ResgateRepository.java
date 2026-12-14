package com.cafeaurora.repository;

import com.cafeaurora.domain.Cliente;
import com.cafeaurora.domain.Resgate;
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
public interface ResgateRepository extends JpaRepository<Resgate, UUID> {

    Optional<Resgate> findByVoucherCode(String voucherCode);

    @Query("SELECT r FROM Resgate r WHERE r.tenant = :tenant AND r.cliente = :cliente ORDER BY r.createdAt DESC")
    Page<Resgate> findByCliente(@Param("cliente") Cliente cliente, Pageable pageable);

    @Query("SELECT r FROM Resgate r WHERE r.tenant = :tenant AND r.recompensa = :recompensa ORDER BY r.createdAt DESC")
    List<Resgate> findByRecompensa(@Param("recompensa") com.cafeaurora.domain.Recompensa recompensa);

    @Query("SELECT r FROM Resgate r WHERE r.tenant = :tenant AND r.pedido = :pedido")
    List<Resgate> findByPedido(@Param("pedido") com.cafeaurora.domain.Pedido pedido);

    @Query("SELECT COUNT(r) FROM Resgate r WHERE r.tenant = :tenant AND r.cliente = :cliente AND r.createdAt >= :startOfDay AND r.createdAt < :endOfDay")
    long countTodayByCliente(@Param("tenant") Tenant tenant, @Param("cliente") Cliente cliente, @Param("startOfDay") OffsetDateTime startOfDay, @Param("endOfDay") OffsetDateTime endOfDay);

    @Query("SELECT COUNT(r) FROM Resgate r WHERE r.tenant = :tenant AND r.recompensa = :recompensa AND r.createdAt >= :start AND r.createdAt <= :end")
    long countByRecompensaAndDateRange(@Param("recompensa") com.cafeaurora.domain.Recompensa recompensa, @Param("start") OffsetDateTime start, @Param("end") OffsetDateTime end);

    @Query("SELECT r FROM Resgate r WHERE r.tenant = :tenant AND r.status = com.cafeaurora.domain.Resgate.Status.PENDING AND r.expiresAt IS NOT NULL AND r.expiresAt < :now")
    List<Resgate> findExpiredPendingByTenant(@Param("tenant") Tenant tenant, @Param("now") OffsetDateTime now);
}