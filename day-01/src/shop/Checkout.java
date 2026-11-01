package shop;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.List;

public class Checkout {

    private static final BigDecimal VAT = new BigDecimal("0.20");

    private final List<Item> items = new ArrayList<>();

    public void add(Item item) {
        items.add(item);
    }

    public BigDecimal subtotal() {
        return items.stream().map(Item::total).reduce(BigDecimal.ZERO, BigDecimal::add);
    }

    public BigDecimal total() {
        BigDecimal subtotal = subtotal();
        return subtotal.add(subtotal.multiply(VAT)).setScale(2, RoundingMode.HALF_UP);
    }

    public static void main(String[] args) {
        Checkout checkout = new Checkout();
        checkout.add(new Item("MUG-01", "Advent mug", new BigDecimal("12.90"), 2));
        checkout.add(new Item("TEA-24", "Winter tea", new BigDecimal("6.50"), 1));
        System.out.println("Total: " + checkout.total());
    }
}
