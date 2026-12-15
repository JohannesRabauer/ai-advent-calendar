package workshop;

import java.time.LocalDate;
import java.util.List;

/** Tiny unit tests, no framework. Run with: node test.mjs */
public class SorterTests {

    private static int failures = 0;

    static void check(String name, boolean ok) {
        System.out.println((ok ? "ok   " : "FAIL ") + name);
        if (!ok) {
            failures++;
        }
    }

    static Gift gift(String id, int grams, Size size) {
        return new Gift(id, "gift " + id, grams, size, LocalDate.of(2026, 12, 24));
    }

    public static void main(String[] args) {
        List<Gift> gifts = List.of(
                gift("a", 500, Size.SMALL),
                gift("b", 3000, Size.LARGE),
                gift("c", 900, Size.MEDIUM));

        List<Gift> byWeight = new WeightSorter().sort(gifts);
        check("weight sorter: heaviest first", byWeight.get(0).id().equals("b"));
        check("weight sorter: lightest last", byWeight.get(2).id().equals("a"));
        check("weight sorter: keeps all gifts", byWeight.size() == 3);
        check("weight sorter: does not change the input list", gifts.get(0).id().equals("a"));
        check("weight sorter: name", new WeightSorter().name().equals("weight"));

        if (failures > 0) {
            System.out.println(failures + " test(s) failed");
            System.exit(1);
        }
        System.out.println("All tests passed");
    }
}
