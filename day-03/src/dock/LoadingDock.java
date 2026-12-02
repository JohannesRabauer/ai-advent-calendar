package dock;

import java.util.Comparator;
import java.util.List;

/** Loads tonight's gifts into one sack, heaviest first so they end up at the bottom. */
public class LoadingDock {

    static List<Gift> loadingOrder(List<Gift> gifts) {
        return gifts.stream()
                .sorted(Comparator.comparingInt(Gift::weightGrams).reversed())
                .toList();
    }

    public static void main(String[] args) {
        List<Gift> tonight = List.of(
                new Gift("g1", "Wooden train", 800, Size.MEDIUM),
                new Gift("g2", "Picture book", 350, Size.SMALL),
                new Gift("g3", "Rocking horse", 4200, Size.LARGE),
                new Gift("g4", "Paint set", 500, Size.SMALL),
                new Gift("g5", "Tin drum", 650, Size.MEDIUM),
                new Gift("g6", "Snow globe", 900, Size.SMALL),
                new Gift("g7", "Toy kitchen", 6800, Size.LARGE),
                new Gift("g8", "Sledge", 3900, Size.LARGE));

        System.out.println("Loading the sack, first in goes to the bottom:");
        int total = 0;
        for (Gift g : loadingOrder(tonight)) {
            total += g.weightGrams();
            System.out.println("  " + g.id() + " " + g.name() + " (" + g.weightGrams() + " g)");
        }
        System.out.println("Sack closed. Total: " + total + " g");
    }
}
