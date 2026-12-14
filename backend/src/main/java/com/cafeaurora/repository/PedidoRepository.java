package com.cafeaurora.repository;

import com.cafeaurora.domain.Cliente;
import com.cafeaurora.domain.Pedido;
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
public interface PedidoRepository extends JpaRepository<Pedido, UUID> {

    Optional<Pedido> findByTenantAndNumero(Tenant tenant, String numero);

    boolean existsByTenantAndNumero(Tenant tenant, String numero);

    @Query("SELECT p FROM Pedido p WHERE p.tenant = :tenant AND p.status IN (com.cafeaurora.domain.Pedido.PedidoStatus.PENDING, com.cafeaurora.domain.Pedido.PedidoStatus.CONFIRMED, com.cafeaurora.domain.Pedido.PedidoStatus.PREPARING, com.cafeaurora.domain.Pedido.PedidoStatus.READY, com.cafeaurora.domain.Pedido.PedidoStatus.OUT_FOR_DELIVERY) ORDER BY p.createdAt ASC")
    List<Pedido> findActiveByTenant(@Param("tenant") Tenant tenant);

    @Query("SELECT p FROM Pedido p WHERE p.tenant = :tenant AND p.status IN (com.cafeaurora.domain.Pedido.PedidoStatus.PENDING, com.cafeaurora.domain.Pedido.PedidoStatus.CONFIRMED, com.cafeaurora.domain.Pedido.PedidoStatus.PREPARING, com.cafeaurora.domain.Pedido.PedidoStatus.READY, com.cafeaurora.domain.Pedido.PedidoStatus.OUT_FOR_DELIVERY) ORDER BY p.createdAt ASC")
    Page<Pedido> findActiveByTenant(@Param("tenant") Tenant tenant, Pageable pageable);

    @Query("SELECT p FROM Pedido p WHERE p.tenant = :tenant AND p.cliente = :cliente ORDER BY p.createdAt DESC")
    Page<Pedido> findByCliente(@Param("cliente") Cliente cliente, Pageable pageable);

    @Query("SELECT p FROM Pedido p WHERE p.tenant = :tenant AND p.tipo = :tipo AND p.status IN (com.cafeaurora.domain.Pedido.PedidoStatus.PENDING, com.cafeaurora.domain.Pedido.PedidoStatus.CONFIRMED, com.cafeaurora.domain.Pedido.PedidoStatus.PREPARING, com.cafeaurora.domain.Pedido.PedidoStatus.READY) ORDER BY p.createdAt ASC")
    List<Pedido> findActiveByTenantAndTipo(@Param("tenant") Tenant tenant, @Param("tipo") Pedido.PedidoTipo tipo);

    @Query("SELECT p FROM Pedido p WHERE p.tenant = :tenant AND p.status = :status ORDER BY p.createdAt DESC")
    Page<Pedido> findByTenantAndStatus(@Param("tenant") Tenant tenant, @Param("status") Pedido.PedidoStatus status, Pageable pageable);

    @Query("SELECT p FROM Pedido p WHERE p.tenant = :tenant AND p.createdAt >= :start AND p.createdAt <= :end ORDER BY p.createdAt DESC")
    Page<Pedido> findByTenantAndDateRange(@Param("tenant") Tenant tenant, @Param("start") OffsetDateTime start, @Param("end") OffsetDateTime end, Pageable pageable);

    @Query("SELECT COUNT(p) FROM Pedido p WHERE p.tenant = :tenant AND p.createdAt >= :start AND p.createdAt <= :end")
    long countByTenantAndDateRange(@Param("tenant") Tenant tenant, @Param("start") OffsetDateTime start, @Param("end") OffsetDateTime end);

    @Query("SELECT SUM(p.total) FROM Pedido p WHERE p.tenant = :tenant AND p.createdAt >= :start AND p.createdAt <= :end AND p.status != com.cafeaurora.domain.Pedido.PedidoStatus.CANCELLED")
    java.math.BigDecimal sumTotalByTenantAndDateRange(@Param("tenant") Tenant tenant, @Param("start") OffsetDateTime start, @Param("end") OffsetDateTime end);

    @Query("SELECT COUNT(p) FROM Pedido p WHERE p.tenant = :tenant AND p.createdAt >= :start AND p.createdAt <= :end AND p.status != com.cafeaurora.domain.Pedido.PedidoStatus.CANCELLED")
    long countCompletedByTenantAndDateRange(@Param("tenant") Tenant tenant, @Param("start") OffsetDateTime start, @Param("end") OffsetDateTime end);

    @Query("SELECT p.tipo, COUNT(p) FROM Pedido p WHERE p.tenant = :tenant AND p.createdAt >= :start AND p.createdAt <= :end GROUP BY p.tipo")
    List<Object[]> countByTipoAndDateRange(@Param("tenant") Tenant tenant, @Param("start") OffsetDateTime start, @Param("end") OffsetDateTime end);

    @Query("SELECT p.paymentMethod, COUNT(p) FROM Pedido p WHERE p.tenant = :tenant AND p.createdAt >= :start AND p.createdAt <= :end GROUP BY p.paymentMethod")
    List<Object[]> countByPaymentMethodAndDateRange(@Param("tenant") Tenant tenant, @Param("start") OffsetDateTime start, @Param("end") OffsetDateTime end);

    @Query("SELECT p.status, COUNT(p) FROM Pedido p WHERE p.tenant = :tenant GROUP BY p.status")
    List<Object[]> countByStatus(@Param("tenant") Tenant tenant);

    // Top produtos vendidos
    @Query("SELECT pi.produto, SUM(pi.quantity) as totalQty, SUM(pi.totalPrice) as totalRevenue FROM PedidoItem pi WHERE pi.pedido.tenant = :tenant AND pi.pedido.createdAt >= :start AND pi.pedido.createdAt <= :end AND pi.pedido.status != com.cafeaurora.domain.Pedido.PedidoStatus.CANCELLED GROUP BY pi.produto ORDER BY totalQty DESC")
    List<Object[]> findTopProductsByTenantAndDateRange(@Param("tenant") Tenant tenant, @Param("start") OffsetDateTime start, @Param("end") OffsetDateTime end, Pageable pageable);

    @Query("SELECT p FROM Pedido p WHERE p.tenant = :tenant AND p.estimatedReadyAt IS NOT NULL AND p.estimatedReadyAt < :now AND p.status IN (com.cafeaurora.domain.Pedido.PedidoStatus.PENDING, com.cafeaurora.domain.Pedido.PedidoStatus.CONFIRMED, com.cafeaurora.domain.Pedido.PedidoStatus.PREPARING)")
    List<Pedido> findOverdueByTenant(@Param("tenant") Tenant tenant, @Param("now") OffsetDateTime now);
}