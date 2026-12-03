package shop;

import java.math.BigDecimal;
import java.util.Map;

public class Checkout {

    public static void main(String[] args) {
        Product mug = new Product("MUG-01", "Advent mug", new BigDecimal("12.90"), VatRate.STANDARD);
        Product tea = new Product("TEA-24", "Winter tea", new BigDecimal("6.50"), VatRate.FOOD);
        Map<String, Discount> deals = Map.of("TEA-24", new Discount("TEA-24", 3, 2));

        LoyaltyProgram loyalty = new LoyaltyProgram();
        Customer anna = new Customer("anna@example.com", true);
        anna.addPoints(250);

        Order order = new Order(anna, deals);
        order.add(mug, 2);
        order.add(tea, 3);
        order.applyCredit(loyalty.redeem(anna));

        System.out.println("Total:  " + order.total());
        System.out.println("Paid:   " + order.pay(loyalty));
        System.out.println("Points: " + anna.loyaltyPoints());
        System.out.println("Refund for 1 tea: " + order.refund("TEA-24", 1));
    }
}
