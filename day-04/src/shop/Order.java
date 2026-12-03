package shop;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

public class Order {

    public enum Status { OPEN, PAID, REFUNDED }

    record Line(Product product, int quantity) {
    }

    private final Customer customer;
    private final Map<String, Discount> deals;
    private final List<Line> lines = new ArrayList<>();
    private BigDecimal credit = BigDecimal.ZERO;
    private Status status = Status.OPEN;

    public Order(Customer customer, Map<String, Discount> deals) {
        this.customer = customer;
        this.deals = deals;
    }

    public void add(Product product, int quantity) {
        lines.add(new Line(product, quantity));
    }

    /** Loyalty credit, taken off the total. */
    public void applyCredit(BigDecimal amount) {
        credit = credit.add(amount);
    }

    /** Line totals after deals, plus VAT per line. */
    public BigDecimal total() {
        BigDecimal total = BigDecimal.ZERO;
        for (Line line : lines) {
            Discount deal = deals.get(line.product().sku());
            int payable = deal == null ? line.quantity() : deal.payableQuantity(line.quantity());
            BigDecimal net = line.product().price().multiply(BigDecimal.valueOf(payable));
            BigDecimal vat = net.multiply(line.product().vat().rate());
            total = total.add(net.add(vat).setScale(2, RoundingMode.HALF_UP));
        }
        return total.subtract(credit);
    }

    public BigDecimal pay(LoyaltyProgram loyalty) {
        BigDecimal paid = total();
        loyalty.earn(customer, paid);
        status = Status.PAID;
        return paid;
    }

    /** Money back for returned items. TODO: partial refunds, points. */
    public BigDecimal refund(String sku, int quantity) {
        for (Line line : lines) {
            if (line.product().sku().equals(sku)) {
                status = Status.REFUNDED;
                BigDecimal net = line.product().price().multiply(BigDecimal.valueOf(quantity));
                return net.add(net.multiply(line.product().vat().rate())).setScale(2, RoundingMode.HALF_UP);
            }
        }
        throw new IllegalArgumentException("Not in this order: " + sku);
    }

    public Status status() {
        return status;
    }
}
