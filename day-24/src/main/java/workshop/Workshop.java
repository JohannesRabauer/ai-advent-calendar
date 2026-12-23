package workshop;

import java.time.LocalDate;
import java.util.List;

/** Starts the workshop: sorts five gifts and prints the loading order. */
public class Workshop {

    public static void main(String[] args) {
        List<Gift> gifts = List.of(
                new Gift("g1", "Wooden train", 800, Size.MEDIUM, LocalDate.of(2026, 12, 24)),
                new Gift("g2", "Picture book", 350, Size.SMALL, LocalDate.of(2026, 12, 23)),
                new Gift("g3", "Rocking horse", 4200, Size.LARGE, LocalDate.of(2026, 12, 24)),
                new Gift("g4", "Paint set", 500, Size.SMALL, LocalDate.of(2026, 12, 22)),
                new Gift("g5", "Tin drum", 650, Size.MEDIUM, LocalDate.of(2026, 12, 23)));

        GiftSorter sorter = new WeightSorter();
        System.out.println("Sorted by " + sorter.name() + ":");
        for (Gift g : sorter.sort(gifts)) {
            System.out.println("  " + g.id() + " " + g.name() + " (" + g.weightGrams() + " g)");
        }
    }
}
