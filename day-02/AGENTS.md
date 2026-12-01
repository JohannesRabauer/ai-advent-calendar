# Agent instructions

A small Java shop in `src/shop`: products, orders, deals, loyalty points and
refunds. No build tool. Run it with:

```bash
javac -d out -sourcepath src src/shop/Checkout.java
java -cp out shop.Checkout
```

Money is `BigDecimal`, never `double`.
