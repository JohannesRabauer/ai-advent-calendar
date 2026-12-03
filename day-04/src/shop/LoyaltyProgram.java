package shop;

import java.math.BigDecimal;
import java.math.RoundingMode;

/**
 * Registered customers earn 1 point per full euro they pay.
 * 100 points can be redeemed as 1 euro credit on a later order.
 */
public class LoyaltyProgram {

    private static final BigDecimal POINT_VALUE = new BigDecimal("0.01");

    public void earn(Customer customer, BigDecimal paid) {
        if (!customer.isGuest()) {
            customer.addPoints(paid.setScale(0, RoundingMode.DOWN).intValue());
        }
    }

    /** Turns all of the customer's points into credit, in steps of 100. */
    public BigDecimal redeem(Customer customer) {
        int points = (customer.loyaltyPoints() / 100) * 100;
        customer.removePoints(points);
        return POINT_VALUE.multiply(BigDecimal.valueOf(points));
    }
}
