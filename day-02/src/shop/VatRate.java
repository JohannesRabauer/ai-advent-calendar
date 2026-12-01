package shop;

import java.math.BigDecimal;

public enum VatRate {
    FOOD(new BigDecimal("0.07")),
    STANDARD(new BigDecimal("0.19"));

    private final BigDecimal rate;

    VatRate(BigDecimal rate) {
        this.rate = rate;
    }

    public BigDecimal rate() {
        return rate;
    }
}
