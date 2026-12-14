package com.cafeaurora.controller;

import com.cafeaurora.dto.TenantDTO;
import com.cafeaurora.domain.Tenant;
import com.cafeaurora.repository.ClienteRepository;
import com.cafeaurora.repository.PedidoRepository;
import com.cafeaurora.repository.ProdutoRepository;
import com.cafeaurora.repository.ResgateRepository;
import com.cafeaurora.repository.TenantRepository;
import com.cafeaurora.security.JwtTokenProvider;
import com.cafeaurora.exception.ResourceNotFoundException;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/tenants")
@RequiredArgsConstructor
@Tag(name = "Tenant", description = "Gerenciamento de cafeterias (multi-tenancy)")
public class TenantController {

    private final TenantRepository tenantRepository;
    private final ClienteRepository clienteRepository;
    private final ProdutoRepository produtoRepository;
    private final PedidoRepository pedidoRepository;
    private final ResgateRepository resgateRepository;
    private final JwtTokenProvider jwtTokenProvider;

    @GetMapping("/{slug}")
    @Operation(summary = "Buscar tenant por slug", description = "Retorna dados públicos da cafeteria")
    public ResponseEntity<TenantDTO.TenantResponse> getBySlug(@PathVariable String slug) {
        Tenant tenant = tenantRepository.findBySlug(slug)
            .orElseThrow(() -> new ResourceNotFoundException("Tenant não encontrado"));

        return ResponseEntity.ok(toResponse(tenant));
    }

    @GetMapping
    @Operation(summary = "Listar tenants", description = "Lista todas as cafeterias ativas (público)")
    public ResponseEntity<Page<TenantDTO.TenantResponse>> list(
            @RequestParam(required = false) String search,
            @PageableDefault(size = 20) Pageable pageable) {
        
        Page<Tenant> tenants;
        if (search != null && !search.isBlank()) {
            tenants = tenantRepository.searchActive(search.toLowerCase(), pageable);
        } else {
            tenants = tenantRepository.findAllActive(pageable);
        }

        return ResponseEntity.ok(tenants.map(this::toResponse));
    }

    @GetMapping("/me")
    @Operation(summary = "Meu tenant", description = "Retorna tenant do usuário autenticado")
    @PreAuthorize("hasRole('GERENTE') or hasRole('OWNER')")
    public ResponseEntity<TenantDTO.TenantResponse> getMe(Authentication authentication) {
        UUID tenantId = jwtTokenProvider.getTenantIdFromToken(
            ((org.springframework.security.web.authentication.WebAuthenticationDetails) authentication.getDetails()).getRemoteAddress()
        );
        
        Tenant tenant = tenantRepository.findById(tenantId)
            .orElseThrow(() -> new ResourceNotFoundException("Tenant não encontrado"));

        return ResponseEntity.ok(toResponse(tenant));
    }

    @PostMapping
    @Operation(summary = "Criar tenant", description = "Cria nova cafeteria (registro inicial)")
    public ResponseEntity<TenantDTO.TenantResponse> create(@Valid @RequestBody TenantDTO.TenantCreateRequest request) {
        if (tenantRepository.existsBySlug(request.getSlug())) {
            return ResponseEntity.status(HttpStatus.CONFLICT).build();
        }

        Tenant tenant = Tenant.builder()
            .name(request.getName())
            .slug(request.getSlug())
            .description(request.getDescription())
            .address(request.getAddress())
            .phone(request.getPhone())
            .email(request.getEmail())
            .website(request.getWebsite())
            .cnpj(request.getCnpj())
            .primaryColor(request.getPrimaryColor() != null ? request.getPrimaryColor() : "#C74A2E")
            .secondaryColor(request.getSecondaryColor() != null ? request.getSecondaryColor() : "#4A8C3E")
            .accentColor(request.getAccentColor() != null ? request.getAccentColor() : "#EBA343")
            .status(Tenant.TenantStatus.TRIAL)
            .plan(Tenant.TenantPlan.FREE)
            .build();

        tenant = tenantRepository.save(tenant);
        return ResponseEntity.status(HttpStatus.CREATED).body(toResponse(tenant));
    }

    @PutMapping("/me")
    @Operation(summary = "Atualizar meu tenant", description = "Atualiza configurações da cafeteria logada")
    @PreAuthorize("hasRole('GERENTE') or hasRole('OWNER')")
    public ResponseEntity<TenantDTO.TenantResponse> updateMe(
            Authentication authentication,
            @Valid @RequestBody TenantDTO.TenantUpdateRequest request) {

        UUID tenantId = jwtTokenProvider.getTenantIdFromToken(
            ((org.springframework.security.web.authentication.WebAuthenticationDetails) authentication.getDetails()).getRemoteAddress()
        );

        Tenant tenant = tenantRepository.findById(tenantId)
            .orElseThrow(() -> new ResourceNotFoundException("Tenant não encontrado"));

        // Atualizar campos básicos
        if (request.getName() != null) tenant.setName(request.getName());
        if (request.getDescription() != null) tenant.setDescription(request.getDescription());
        if (request.getAddress() != null) tenant.setAddress(request.getAddress());
        if (request.getPhone() != null) tenant.setPhone(request.getPhone());
        if (request.getEmail() != null) tenant.setEmail(request.getEmail());
        if (request.getWebsite() != null) tenant.setWebsite(request.getWebsite());
        if (request.getCnpj() != null) tenant.setCnpj(request.getCnpj());
        if (request.getPrimaryColor() != null) tenant.setPrimaryColor(request.getPrimaryColor());
        if (request.getSecondaryColor() != null) tenant.setSecondaryColor(request.getSecondaryColor());
        if (request.getAccentColor() != null) tenant.setAccentColor(request.getAccentColor());
        if (request.getLogoLightUrl() != null) tenant.setLogoLightUrl(request.getLogoLightUrl());
        if (request.getLogoDarkUrl() != null) tenant.setLogoDarkUrl(request.getLogoDarkUrl());
        if (request.getFaviconUrl() != null) tenant.setFaviconUrl(request.getFaviconUrl());

        // Configurações Fidelidade
        if (request.getPointsPerReal() != null) tenant.setPointsPerReal(request.getPointsPerReal());
        if (request.getMinPointsRedeem() != null) tenant.setMinPointsRedeem(request.getMinPointsRedeem());
        if (request.getPointsExpiryMonths() != null) tenant.setPointsExpiryMonths(request.getPointsExpiryMonths());
        if (request.getWelcomeBonus() != null) tenant.setWelcomeBonus(request.getWelcomeBonus());
        if (request.getBirthdayBonus() != null) tenant.setBirthdayBonus(request.getBirthdayBonus());
        if (request.getReferralBonus() != null) tenant.setReferralBonus(request.getReferralBonus());

        // Configurações Pedidos
        if (request.getEnableLocal() != null) tenant.setEnableLocal(request.getEnableLocal());
        if (request.getEnableTakeaway() != null) tenant.setEnableTakeaway(request.getEnableTakeaway());
        if (request.getEnableDelivery() != null) tenant.setEnableDelivery(request.getEnableDelivery());
        if (request.getDeliveryRadiusKm() != null) tenant.setDeliveryRadiusKm(request.getDeliveryRadiusKm());
        if (request.getDeliveryFee() != null) tenant.setDeliveryFee(request.getDeliveryFee());
        if (request.getFreeDeliveryOver() != null) tenant.setFreeDeliveryOver(request.getFreeDeliveryOver());
        if (request.getPrepTimeDefaultMin() != null) tenant.setPrepTimeDefaultMin(request.getPrepTimeDefaultMin());
        if (request.getAutoAcceptOrders() != null) tenant.setAutoAcceptOrders(request.getAutoAcceptOrders());
        if (request.getMaxOrdersPerHour() != null) tenant.setMaxOrdersPerHour(request.getMaxOrdersPerHour());

        // Pagamentos
        if (request.getPixKey() != null) tenant.setPixKey(request.getPixKey());
        if (request.getEnablePix() != null) tenant.setEnablePix(request.getEnablePix());
        if (request.getEnableCard() != null) tenant.setEnableCard(request.getEnableCard());
        if (request.getEnableCash() != null) tenant.setEnableCash(request.getEnableCash());
        if (request.getEnableLoyaltyPayment() != null) tenant.setEnableLoyaltyPayment(request.getEnableLoyaltyPayment());
        if (request.getCardProcessor() != null) tenant.setCardProcessor(request.getCardProcessor());

        tenant = tenantRepository.save(tenant);
        return ResponseEntity.ok(toResponse(tenant));
    }

    @GetMapping("/me/dashboard")
    @Operation(summary = "Dashboard stats", description = "Estatísticas para o painel do gerente")
    @PreAuthorize("hasRole('GERENTE') or hasRole('OWNER')")
    public ResponseEntity<TenantDTO.DashboardStatsResponse> getDashboardStats(Authentication authentication) {
        UUID tenantId = jwtTokenProvider.getTenantIdFromToken(
            ((org.springframework.security.web.authentication.WebAuthenticationDetails) authentication.getDetails()).getRemoteAddress()
        );

        Tenant tenant = tenantRepository.findById(tenantId)
            .orElseThrow(() -> new ResourceNotFoundException("Tenant não encontrado"));

        OffsetDateTime startOfDay = OffsetDateTime.now().toLocalDate().atStartOfDay().atOffset(OffsetDateTime.now().getOffset());
        OffsetDateTime endOfDay = startOfDay.plusDays(1);

        long totalClientes = clienteRepository.countActiveByTenant(tenant);
        long totalPedidos = pedidoRepository.countByTenantAndDateRange(tenant, OffsetDateTime.now().minusMonths(1), OffsetDateTime.now());
        long pedidosHoje = pedidoRepository.countByTenantAndDateRange(tenant, startOfDay, endOfDay);
        
        BigDecimal faturamentoTotal = pedidoRepository.sumTotalByTenantAndDateRange(tenant, OffsetDateTime.now().minusMonths(1), OffsetDateTime.now());
        BigDecimal faturamentoHoje = pedidoRepository.sumTotalByTenantAndDateRange(tenant, startOfDay, endOfDay);
        
        Long totalPontos = clienteRepository.sumPointsByTenant(tenant);
        BigDecimal totalSpent = clienteRepository.sumTotalSpentByTenant(tenant);
        
        long resgatesHoje = resgateRepository.countByTenantAndDateRange(tenant, startOfDay, endOfDay);
        
        long produtosAtivos = produtoRepository.countActiveByTenant(tenant);
        long produtosEstoqueBaixo = produtoRepository.findLowStockByTenant(tenant).size();

        BigDecimal ticketMedio = totalPedidos > 0 && faturamentoTotal != null 
            ? faturamentoTotal.divide(BigDecimal.valueOf(totalPedidos), 2, BigDecimal.ROUND_HALF_UP)
            : BigDecimal.ZERO;

        return ResponseEntity.ok(TenantDTO.DashboardStatsResponse.builder()
            .totalClientes(totalClientes)
            .clientesAtivos(totalClientes) // TODO: separar ativos
            .totalPedidos(totalPedidos)
            .pedidosHoje(pedidosHoje)
            .faturamentoTotal(faturamentoTotal != null ? faturamentoTotal : BigDecimal.ZERO)
            .faturamentoHoje(faturamentoHoje != null ? faturamentoHoje : BigDecimal.ZERO)
            .ticketMedio(ticketMedio)
            .totalPontos(totalPontos != null ? totalPontos : 0)
            .resgatesHoje(resgatesHoje)
            .produtosAtivos(produtosAtivos)
            .produtosEstoqueBaixo(produtosEstoqueBaixo)
            .build());
    }

    @DeleteMapping("/me")
    @Operation(summary = "Desativar tenant", description = "Marca tenant como inativo (soft delete)")
    @PreAuthorize("hasRole('OWNER')")
    public ResponseEntity<Void> deactivateMe(Authentication authentication) {
        UUID tenantId = jwtTokenProvider.getTenantIdFromToken(
            ((org.springframework.security.web.authentication.WebAuthenticationDetails) authentication.getDetails()).getRemoteAddress()
        );

        Tenant tenant = tenantRepository.findById(tenantId)
            .orElseThrow(() -> new ResourceNotFoundException("Tenant não encontrado"));

        tenant.setStatus(Tenant.TenantStatus.INACTIVE);
        tenantRepository.save(tenant);
        return ResponseEntity.noContent().build();
    }

    private TenantDTO.TenantResponse toResponse(Tenant tenant) {
        return TenantDTO.TenantResponse.builder()
            .id(tenant.getId())
            .name(tenant.getName())
            .slug(tenant.getSlug())
            .description(tenant.getDescription())
            .address(tenant.getAddress())
            .phone(tenant.getPhone())
            .email(tenant.getEmail())
            .website(tenant.getWebsite())
            .cnpj(tenant.getCnpj())
            .primaryColor(tenant.getPrimaryColor())
            .secondaryColor(tenant.getSecondaryColor())
            .accentColor(tenant.getAccentColor())
            .logoLightUrl(tenant.getLogoLightUrl())
            .logoDarkUrl(tenant.getLogoDarkUrl())
            .faviconUrl(tenant.getFaviconUrl())
            .status(tenant.getStatus())
            .plan(tenant.getPlan())
            .planExpiresAt(tenant.getPlanExpiresAt())
            .createdAt(tenant.getCreatedAt())
            .updatedAt(tenant.getUpdatedAt())
            .build();
    }
}