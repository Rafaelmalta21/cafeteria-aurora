package com.cafeaurora.repository;

import com.cafeaurora.domain.Produto;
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
public interface ProdutoRepository extends JpaRepository<Produto, UUID> {

    Optional<Produto> findByTenantAndSlug(Tenant tenant, String slug);

    boolean existsByTenantAndSlug(Tenant tenant, String slug);

    @Query("SELECT p FROM Produto p WHERE p.tenant = :tenant AND p.status = com.cafeaurora.domain.Produto.ProdutoStatus.ACTIVE")
    Page<Produto> findAllActiveByTenant(@Param("tenant") Tenant tenant, Pageable pageable);

    @Query("SELECT p FROM Produto p WHERE p.tenant = :tenant AND p.status = com.cafeaurora.domain.Produto.ProdutoStatus.ACTIVE AND p.destaque = true ORDER BY p.displayOrder ASC")
    List<Produto> findFeaturedByTenant(@Param("tenant") Tenant tenant);

    @Query("SELECT p FROM Produto p WHERE p.tenant = :tenant AND p.status = com.cafeaurora.domain.Produto.ProdutoStatus.ACTIVE AND p.categoria = :categoria ORDER BY p.displayOrder ASC, p.name ASC")
    List<Produto> findByTenantAndCategoria(@Param("tenant") Tenant tenant, @Param("categoria") String categoria);

    @Query("SELECT p FROM Produto p WHERE p.tenant = :tenant AND p.status = com.cafeaurora.domain.Produto.ProdutoStatus.ACTIVE AND (LOWER(p.name) LIKE %:term% OR LOWER(p.description) LIKE %:term% OR LOWER(p.categoria) LIKE %:term%)")
    Page<Produto> searchActiveByTenant(@Param("tenant") Tenant tenant, @Param("term") String term, Pageable pageable);

    @Query("SELECT p FROM Produto p WHERE p.tenant = :tenant AND p.trackStock = true AND p.unlimitedStock = false AND p.stockQuantity <= p.minStockAlert")
    List<Produto> findLowStockByTenant(@Param("tenant") Tenant tenant);

    @Query("SELECT p FROM Produto p WHERE p.tenant = :tenant AND p.trackStock = true AND p.unlimitedStock = false AND p.stockQuantity = 0")
    List<Produto> findOutOfStockByTenant(@Param("tenant") Tenant tenant);

    @Query("SELECT DISTINCT p.categoria FROM Produto p WHERE p.tenant = :tenant AND p.status = com.cafeaurora.domain.Produto.ProdutoStatus.ACTIVE AND p.categoria IS NOT NULL ORDER BY p.categoria")
    List<String> findDistinctCategoriasByTenant(@Param("tenant") Tenant tenant);

    @Query("SELECT COUNT(p) FROM Produto p WHERE p.tenant = :tenant AND p.status = com.cafeaurora.domain.Produto.ProdutoStatus.ACTIVE")
    long countActiveByTenant(@Param("tenant") Tenant tenant);
}