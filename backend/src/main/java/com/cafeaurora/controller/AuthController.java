package com.cafeaurora.controller;

import com.cafeaurora.dto.AuthDTO;
import com.cafeaurora.domain.Cliente;
import com.cafeaurora.domain.Tenant;
import com.cafeaurora.repository.ClienteRepository;
import com.cafeaurora.repository.TenantRepository;
import com.cafeaurora.security.JwtTokenProvider;
import com.cafeaurora.exception.ResourceNotFoundException;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@Tag(name = "Autenticação", description = "Endpoints de login, registro e gerenciamento de tokens")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider jwtTokenProvider;
    private final PasswordEncoder passwordEncoder;
    private final ClienteRepository clienteRepository;
    private final TenantRepository tenantRepository;

    @PostMapping("/login")
    @Operation(summary = "Login", description = "Autentica usuário e retorna tokens JWT")
    public ResponseEntity<AuthDTO.LoginResponse> login(@Valid @RequestBody AuthDTO.LoginRequest request) {
        Tenant tenant;
        if (request.getTenantSlug() != null) {
            tenant = tenantRepository.findBySlug(request.getTenantSlug())
                .orElseThrow(() -> new ResourceNotFoundException("Tenant não encontrado"));
        } else {
            // Tentar encontrar tenant pelo email do cliente
            var clienteOpt = clienteRepository.findByEmail(request.getEmail());
            if (clienteOpt.isPresent()) {
                tenant = clienteOpt.get().getTenant();
            } else {
                throw new BadCredentialsException("Credenciais inválidas");
            }
        }

        try {
            Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
            );

            String accessToken = jwtTokenProvider.generateTokenWithTenant(
                request.getEmail(),
                tenant.getId(),
                authentication.getAuthorities().stream()
                    .map(a -> a.getAuthority().replace("ROLE_", ""))
                    .toList()
            );

            String refreshToken = jwtTokenProvider.generateRefreshToken(request.getEmail(), tenant.getId());

            // Buscar usuário completo
            Cliente cliente = clienteRepository.findByTenantAndEmail(tenant, request.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("Cliente não encontrado"));

            AuthDTO.LoginResponse response = AuthDTO.LoginResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .expiresIn(jwtTokenProvider.getExpiration())
                .tokenType("Bearer")
                .user(AuthDTO.LoginResponse.UserInfo.builder()
                    .id(cliente.getId())
                    .name(cliente.getName())
                    .email(cliente.getEmail())
                    .role("CLIENTE")
                    .avatar(null)
                    .build())
                .tenant(AuthDTO.LoginResponse.TenantInfo.builder()
                    .id(tenant.getId())
                    .name(tenant.getName())
                    .slug(tenant.getSlug())
                    .primaryColor(tenant.getPrimaryColor())
                    .secondaryColor(tenant.getSecondaryColor())
                    .build())
                .build();

            return ResponseEntity.ok(response);

        } catch (BadCredentialsException e) {
            throw new BadCredentialsException("E-mail ou senha incorretos");
        }
    }

    @PostMapping("/refresh")
    @Operation(summary = "Renovar token", description = "Gera novo access token usando refresh token")
    public ResponseEntity<AuthDTO.LoginResponse> refresh(@Valid @RequestBody AuthDTO.RefreshRequest request) {
        String refreshToken = request.getRefreshToken();

        if (!jwtTokenProvider.validateToken(refreshToken)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        if (!"refresh".equals(jwtTokenProvider.getTokenType(refreshToken))) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        String username = jwtTokenProvider.getUsernameFromToken(refreshToken);
        UUID tenantId = jwtTokenProvider.getTenantIdFromToken(refreshToken);

        Tenant tenant = tenantRepository.findById(tenantId)
            .orElseThrow(() -> new ResourceNotFoundException("Tenant não encontrado"));

        Cliente cliente = clienteRepository.findByTenantAndEmail(tenant, username)
            .orElseThrow(() -> new ResourceNotFoundException("Cliente não encontrado"));

        String newAccessToken = jwtTokenProvider.generateTokenWithTenant(
            username, tenantId, java.util.Collections.singletonList("CLIENTE")
        );

        String newRefreshToken = jwtTokenProvider.generateRefreshToken(username, tenantId);

        return ResponseEntity.ok(AuthDTO.LoginResponse.builder()
            .accessToken(newAccessToken)
            .refreshToken(newRefreshToken)
            .expiresIn(jwtTokenProvider.getExpiration())
            .tokenType("Bearer")
            .user(AuthDTO.LoginResponse.UserInfo.builder()
                .id(cliente.getId())
                .name(cliente.getName())
                .email(cliente.getEmail())
                .role("CLIENTE")
                .build())
            .tenant(AuthDTO.LoginResponse.TenantInfo.builder()
                .id(tenant.getId())
                .name(tenant.getName())
                .slug(tenant.getSlug())
                .primaryColor(tenant.getPrimaryColor())
                .secondaryColor(tenant.getSecondaryColor())
                .build())
            .build());
    }

    @PostMapping("/register")
    @Operation(summary = "Registrar cliente", description = "Cria novo cliente e tenant (se não existir)")
    public ResponseEntity<AuthDTO.LoginResponse> register(@Valid @RequestBody AuthDTO.RegisterRequest request) {
        // Verificar se tenant já existe pelo slug
        Tenant tenant;
        if (tenantRepository.existsBySlug(request.getTenantSlug())) {
            return ResponseEntity.status(HttpStatus.CONFLICT).build();
        }

        // Criar tenant
        tenant = Tenant.builder()
            .name(request.getTenantName())
            .slug(request.getTenantSlug())
            .email(request.getEmail())
            .phone(request.getPhone())
            .address(request.getAddress())
            .primaryColor("#C74A2E")
            .secondaryColor("#4A8C3E")
            .status(Tenant.TenantStatus.ACTIVE)
            .plan(Tenant.TenantPlan.FREE)
            .build();
        tenant = tenantRepository.save(tenant);

        // Criar cliente (dono)
        String encodedPassword = passwordEncoder.encode(request.getPassword());
        Cliente cliente = Cliente.builder()
            .tenant(tenant)
            .name(request.getName())
            .email(request.getEmail())
            .phone(request.getPhone())
            .address(request.getAddress())
            .passwordHash(encodedPassword)
            .status(Cliente.ClienteStatus.ACTIVE)
            .tier(Cliente.ClienteTier.BRONZE)
            .points(tenant.getWelcomeBonus())
            .build();
        cliente = clienteRepository.save(cliente);

        // Gerar tokens
        String accessToken = jwtTokenProvider.generateTokenWithTenant(
            cliente.getEmail(),
            tenant.getId(),
            java.util.Collections.singletonList("CLIENTE")
        );
        String refreshToken = jwtTokenProvider.generateRefreshToken(cliente.getEmail(), tenant.getId());

        return ResponseEntity.status(HttpStatus.CREATED).body(AuthDTO.LoginResponse.builder()
            .accessToken(accessToken)
            .refreshToken(refreshToken)
            .expiresIn(jwtTokenProvider.getExpiration())
            .tokenType("Bearer")
            .user(AuthDTO.LoginResponse.UserInfo.builder()
                .id(cliente.getId())
                .name(cliente.getName())
                .email(cliente.getEmail())
                .role("OWNER")
                .build())
            .tenant(AuthDTO.LoginResponse.TenantInfo.builder()
                .id(tenant.getId())
                .name(tenant.getName())
                .slug(tenant.getSlug())
                .primaryColor(tenant.getPrimaryColor())
                .secondaryColor(tenant.getSecondaryColor())
                .build())
            .build());
    }

    @PostMapping("/logout")
    @Operation(summary = "Logout", description = "Invalida tokens (client-side)")
    public ResponseEntity<Void> logout() {
        // Em JWT stateless, logout é client-side
        // Aqui poderia adicionar token à blacklist se usando Redis
        return ResponseEntity.ok().build();
    }

    @GetMapping("/me")
    @Operation(summary = "Usuário atual", description = "Retorna dados do usuário autenticado")
    public ResponseEntity<AuthDTO.LoginResponse> me(Authentication authentication) {
        // Implementar busca do usuário atual
        return ResponseEntity.ok().build();
    }
}