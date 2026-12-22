import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import workshop.Gift;
import workshop.Size;
import workshop.SleighRoute;

/** The check for SPEC.md: runs every case and says which ones fail. */
public class RouteCheck {

    private static int passed;
    private static final List<String> failures = new ArrayList<>();

    public static void main(String[] args) {
        run("earlier deadline first", 20,
                List.of(
                    gift("a", "Ball", 500, Size.MEDIUM, 24),
                    gift("b", "Book", 500, Size.MEDIUM, 22),
                    gift("c", "Drum", 500, Size.MEDIUM, 23)
                ),
                List.of("b", "c", "a"));

        run("higher weight class first", 20,
                List.of(
                    gift("a", "Book", 100, Size.MEDIUM, 22),
                    gift("b", "Train", 600, Size.MEDIUM, 22),
                    gift("c", "Drum", 300, Size.MEDIUM, 22)
                ),
                List.of("b", "c", "a"));

        run("same class: larger size first", 20,
                List.of(
                    gift("a", "Book", 490, Size.SMALL, 22),
                    gift("b", "Horse", 260, Size.LARGE, 22),
                    gift("c", "Drum", 300, Size.MEDIUM, 22)
                ),
                List.of("b", "c", "a"));

        run("same class and size: lighter first", 20,
                List.of(
                    gift("a", "Drum", 490, Size.MEDIUM, 22),
                    gift("b", "Book", 260, Size.MEDIUM, 22),
                    gift("c", "Ball", 300, Size.MEDIUM, 22)
                ),
                List.of("b", "c", "a"));

        run("class border 249 / 250", 20,
                List.of(
                    gift("a", "Book", 249, Size.MEDIUM, 22),
                    gift("b", "Drum", 250, Size.MEDIUM, 22),
                    gift("c", "Ball", 0, Size.MEDIUM, 22)
                ),
                List.of("b", "c", "a"));

        run("ids in natural order", 20,
                List.of(
                    gift("g10", "A", 500, Size.MEDIUM, 22),
                    gift("g2", "B", 500, Size.MEDIUM, 22),
                    gift("g1", "C", 500, Size.MEDIUM, 22)
                ),
                List.of("g1", "g2", "g10"));

        run("id letters before number", 20,
                List.of(
                    gift("b1", "A", 500, Size.MEDIUM, 22),
                    gift("a20", "B", 500, Size.MEDIUM, 22),
                    gift("a3", "C", 500, Size.MEDIUM, 22)
                ),
                List.of("a3", "a20", "b1"));

        run("shorter letters first", 20,
                List.of(
                    gift("gg2", "A", 500, Size.MEDIUM, 22),
                    gift("g10", "B", 500, Size.MEDIUM, 22),
                    gift("f99", "C", 500, Size.MEDIUM, 22)
                ),
                List.of("f99", "g10", "gg2"));

        run("equal numbers: compare the text", 20,
                List.of(
                    gift("g7", "A", 500, Size.MEDIUM, 22),
                    gift("g007", "B", 500, Size.MEDIUM, 22)
                ),
                List.of("g007", "g7"));

        run("ids without a number", 20,
                List.of(
                    gift("sleigh", "A", 500, Size.MEDIUM, 22),
                    gift("angel", "B", 500, Size.MEDIUM, 22),
                    gift("g3", "C", 500, Size.MEDIUM, 22)
                ),
                List.of("g3", "angel", "sleigh"));

        run("fragile goes last within a deadline", 20,
                List.of(
                    gift("a", "FRAGILE glass ball", 1200, Size.LARGE, 22),
                    gift("b", "Book", 100, Size.SMALL, 22),
                    gift("c", "Drum", 500, Size.MEDIUM, 22)
                ),
                List.of("c", "b", "a"));

        run("fragile does not skip the deadline", 20,
                List.of(
                    gift("a", "FRAGILE glass ball", 1200, Size.LARGE, 22),
                    gift("b", "Book", 100, Size.SMALL, 23)
                ),
                List.of("a", "b"));

        run("two fragile follow the normal rules", 20,
                List.of(
                    gift("a", "FRAGILE cup", 300, Size.SMALL, 22),
                    gift("b", "FRAGILE vase", 900, Size.MEDIUM, 22),
                    gift("c", "Book", 100, Size.SMALL, 22)
                ),
                List.of("c", "b", "a"));

        run("only exact FRAGILE counts", 20,
                List.of(
                    gift("a", "Fragile cup", 1200, Size.LARGE, 22),
                    gift("b", "Book", 100, Size.SMALL, 22)
                ),
                List.of("a", "b"));

        run("overdue come first", 23,
                List.of(
                    gift("a", "A", 500, Size.MEDIUM, 23),
                    gift("b", "B", 500, Size.MEDIUM, 22),
                    gift("c", "C", 500, Size.MEDIUM, 21),
                    gift("d", "D", 500, Size.MEDIUM, 24)
                ),
                List.of("c", "b", "a", "d"));

        run("deadline today is not overdue", 23,
                List.of(
                    gift("a", "FRAGILE bell", 900, Size.MEDIUM, 23),
                    gift("b", "Book", 100, Size.SMALL, 23),
                    gift("c", "Old", 100, Size.SMALL, 22)
                ),
                List.of("c", "b", "a"));

        run("overdue fragile is not moved last", 23,
                List.of(
                    gift("a", "Book", 500, Size.MEDIUM, 21),
                    gift("b", "FRAGILE bell", 900, Size.MEDIUM, 21),
                    gift("c", "Drum", 500, Size.MEDIUM, 22)
                ),
                List.of("b", "a", "c"));

        run("overdue same deadline uses the normal rules", 23,
                List.of(
                    gift("a", "Book", 100, Size.SMALL, 21),
                    gift("b", "Horse", 2000, Size.LARGE, 21),
                    gift("c", "Drum", 700, Size.MEDIUM, 21)
                ),
                List.of("b", "c", "a"));

        run("very long numbers", 20,
                List.of(
                    gift("g100000000000000000000", "A", 500, Size.MEDIUM, 22),
                    gift("g99999999999999999999", "B", 500, Size.MEDIUM, 22),
                    gift("g2", "C", 500, Size.MEDIUM, 22)
                ),
                List.of("g2", "g99999999999999999999", "g100000000000000000000"));

        run("long number with leading zeros", 20,
                List.of(
                    gift("g0000000000000000000003", "A", 500, Size.MEDIUM, 22),
                    gift("g3", "B", 500, Size.MEDIUM, 22),
                    gift("g2", "C", 500, Size.MEDIUM, 22)
                ),
                List.of("g2", "g0000000000000000000003", "g3"));

        run("equal gifts keep the input order", 20,
                List.of(
                    gift("g1", "First", 500, Size.MEDIUM, 22),
                    gift("g1", "Second", 500, Size.MEDIUM, 22),
                    gift("g1", "Third", 500, Size.MEDIUM, 22)
                ),
                List.of("g1", "g1", "g1"));

        run("one gift", 20,
                List.of(
                    gift("a", "Book", 100, Size.SMALL, 22)
                ),
                List.of("a"));

        run("empty list", 20,
                List.of(),
                List.of());

        run("mixed night", 22,
                List.of(
                    gift("g12", "FRAGILE star", 300, Size.SMALL, 24),
                    gift("g3", "Horse", 4200, Size.LARGE, 24),
                    gift("g9", "Train", 800, Size.MEDIUM, 23),
                    gift("g10", "Drum", 650, Size.MEDIUM, 23),
                    gift("g1", "Book", 350, Size.SMALL, 21),
                    gift("g2", "FRAGILE glass ball", 1200, Size.LARGE, 21),
                    gift("g4", "Paint", 500, Size.SMALL, 23),
                    gift("g5", "Puzzle", 520, Size.MEDIUM, 23),
                    gift("g6", "Doll", 510, Size.MEDIUM, 22),
                    gift("g7", "Kite", 260, Size.SMALL, 22),
                    gift("g8", "Skates", 1500, Size.LARGE, 22)
                ),
                List.of("g2", "g1", "g8", "g6", "g7", "g9", "g5", "g10", "g4", "g3", "g12"));

        speed();

        int total = passed + failures.size();
        for (String failure : failures) {
            System.out.println("FAIL " + failure);
        }
        System.out.println(passed + " of " + total + " cases pass");
        if (!failures.isEmpty()) {
            System.exit(1);
        }
    }

    private static Gift gift(String id, String name, int grams, Size size, int day) {
        return new Gift(id, name, grams, size, LocalDate.of(2026, 12, day));
    }

    private static void run(String name, int today, List<Gift> gifts, List<String> expected) {
        List<Gift> before = new ArrayList<>(gifts);
        try {
            List<Gift> sorted = SleighRoute.sortForSleighRoute(gifts, LocalDate.of(2026, 12, today));
            List<String> ids = sorted.stream().map(Gift::id).toList();
            if (!ids.equals(expected)) {
                failures.add(name + ": expected " + expected + " but got " + ids);
            } else if (!gifts.equals(before)) {
                failures.add(name + ": the input list was changed");
            } else if (!sameGifts(before, sorted)) {
                failures.add(name + ": gifts were lost or duplicated");
            } else {
                passed++;
            }
        } catch (RuntimeException e) {
            failures.add(name + ": " + e);
        }
    }

    /** 200,000 gifts must be sorted in under 2 seconds, and in the right order. */
    private static void speed() {
        String name = "200,000 gifts in under 2 seconds";
        java.util.Random random = new java.util.Random(7);
        List<Gift> gifts = new ArrayList<>();
        Size[] sizes = Size.values();
        for (int i = 0; i < 200_000; i++) {
            String giftName = random.nextInt(10) == 0 ? "FRAGILE item " + i : "Item " + i;
            gifts.add(gift("g" + random.nextInt(100_000), giftName, random.nextInt(2000),
                    sizes[random.nextInt(3)], 18 + random.nextInt(8)));
        }
        LocalDate today = LocalDate.of(2026, 12, 21);
        long start = System.nanoTime();
        try {
            List<Gift> sorted = SleighRoute.sortForSleighRoute(gifts, today);
            long millis = (System.nanoTime() - start) / 1_000_000;
            if (sorted.size() != gifts.size()) {
                failures.add(name + ": got " + sorted.size() + " gifts back");
                return;
            }
            for (int i = 1; i < sorted.size(); i++) {
                if (compare(sorted.get(i), sorted.get(i - 1), today) < 0) {
                    failures.add(name + ": wrong order at position " + i);
                    return;
                }
            }
            if (millis > 2000) {
                failures.add(name + ": took " + millis + " ms");
                return;
            }
            passed++;
        } catch (RuntimeException e) {
            failures.add(name + ": " + e);
        }
    }

    /** Positive when a goes after b. A plain version of SPEC.md, only used to check the big list. */
    private static int compare(Gift a, Gift b, LocalDate today) {
        boolean overdueA = a.deadline().isBefore(today);
        boolean overdueB = b.deadline().isBefore(today);
        if (overdueA != overdueB) {
            return overdueA ? -1 : 1;
        }
        int c = a.deadline().compareTo(b.deadline());
        if (c != 0) {
            return c;
        }
        if (!overdueA && a.name().startsWith("FRAGILE") != b.name().startsWith("FRAGILE")) {
            return a.name().startsWith("FRAGILE") ? 1 : -1;
        }
        c = Integer.compare(b.weightGrams() / 250, a.weightGrams() / 250);
        if (c == 0) {
            c = Integer.compare(b.size().ordinal(), a.size().ordinal());
        }
        if (c == 0) {
            c = Integer.compare(a.weightGrams(), b.weightGrams());
        }
        if (c == 0) {
            c = Integer.compare(Integer.parseInt(a.id().substring(1)), Integer.parseInt(b.id().substring(1)));
        }
        return c == 0 ? a.id().compareTo(b.id()) : c;
    }

    private static boolean sameGifts(List<Gift> before, List<Gift> after) {
        List<Gift> rest = new ArrayList<>(before);
        for (Gift g : after) {
            if (!rest.remove(g)) {
                return false;
            }
        }
        return rest.isEmpty();
    }
}
