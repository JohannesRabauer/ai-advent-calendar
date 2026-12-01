package shop;

import java.math.BigDecimal;

/**
 * Something we sell.
 *
 * @param price the shelf price, as printed in the catalogue
 */
public record Product(String sku, String name, BigDecimal price, VatRate vat) {
}
