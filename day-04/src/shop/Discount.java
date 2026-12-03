package shop;

/**
 * Buy {@code buy}, pay for {@code pay}: "3 for 2" on a single product.
 * Marketing calls these "deals".
 */
public record Discount(String sku, int buy, int pay) {

    /** How many of {@code quantity} items the customer actually pays for. */
    public int payableQuantity(int quantity) {
        int free = (quantity / buy) * (buy - pay);
        return quantity - free;
    }
}
