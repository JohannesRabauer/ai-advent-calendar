package workshop;

import java.util.List;

/** Starts the workshop: reads the gifts, sorts them and prints the loading order. */
public class Workshop {

    public static void main(String[] args) {
        List<Gift> gifts = GiftCsv.parse(List.of(
                "g1;Wooden train;800;medium;2026-12-24",
                "g2;Picture book;350;small;2026-12-23",
                "g3;Rocking horse;4200;large;2026-12-24",
                "g4;Paint set;500;small;2026-12-22",
                "g5;Tin drum;650;medium;2026-12-23"));

        GiftSorter sorter = new WeightSorter();
        System.out.println("Sorted by " + sorter.name() + ":");
        sorter.sort(gifts).forEach(g -> System.out.println("  " + g.id() + " " + g.name() + " (" + g.weightGrams() + " g)"));
    }
}
