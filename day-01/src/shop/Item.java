package shop;

import java.math.BigDecimal;

public record Item(String sku, String name, BigDecimal price, int quantity) {

    public BigDecimal total() {
        return price.multiply(BigDecimal.valueOf(quantity));
    }
}
