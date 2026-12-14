package com.cafeaurora.exception;

import lombok.Getter;

@Getter
public class BusinessException extends RuntimeException {

    private final String code;
    private final Object[] args;

    public BusinessException(String code, String message) {
        super(message);
        this.code = code;
        this.args = new Object[0];
    }

    public BusinessException(String code, String message, Object... args) {
        super(message);
        this.code = code;
        this.args = args;
    }

    public static BusinessException insufficientPoints(int required, int available) {
        return new BusinessException("INSUFFICIENT_POINTS",
            String.format("Pontos insuficientes. Necessário: %d, Disponível: %d", required, available),
            required, available);
    }

    public static BusinessException rewardNotAvailable(String rewardName) {
        return new BusinessException("REWARD_NOT_AVAILABLE",
            String.format("Recompensa '%s' não está disponível no momento", rewardName),
            rewardName);
    }

    public static BusinessException maxRedemptionsExceeded(String rewardName) {
        return new BusinessException("MAX_REDEMPTIONS_EXCEEDED",
            String.format("Limite de resgates excedido para '%s'", rewardName),
            rewardName);
    }

    public static BusinessException productOutOfStock(String productName) {
        return new BusinessException("PRODUCT_OUT_OF_STOCK",
            String.format("Produto '%s' fora de estoque", productName),
            productName);
    }

    public static BusinessException invalidOrderStatus(String current, String target) {
        return new BusinessException("INVALID_ORDER_STATUS",
            String.format("Não é possível alterar status de '%s' para '%s'", current, target),
            current, target);
    }

    public static BusinessException paymentRequired() {
        return new BusinessException("PAYMENT_REQUIRED",
            "Pagamento necessário para confirmar o pedido");
    }

    public static BusinessException deliveryNotAvailable() {
        return new BusinessException("DELIVERY_NOT_AVAILABLE",
            "Delivery não disponível para este endereço");
    }
}