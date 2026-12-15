package workshop;

import java.io.IOException;
import java.nio.file.Path;
import java.util.List;
import java.util.Map;

/**
 * Starts the workshop: sorts the gifts in gifts.csv and prints the loading order.
 * Pick a sorter by name: {@code java workshop.Workshop <name>}.
 */
public class Workshop {

    private static final Map<String, GiftSorter> SORTERS = Map.of(
            "weight", new WeightSorter());

    public static void main(String[] args) throws IOException {
        List<Gift> gifts = GiftLoader.load(Path.of("gifts.csv"));

        String wanted = args.length > 0 ? args[0] : "weight";
        GiftSorter sorter = SORTERS.getOrDefault(wanted, SORTERS.get("weight"));
        System.out.println("Sorted by " + sorter.name() + ":");
        sorter.sort(gifts).forEach(g -> System.out.println("  " + g.id() + " " + g.name() + " (" + (int) g.weightGrams() + " g)"));
    }
}
