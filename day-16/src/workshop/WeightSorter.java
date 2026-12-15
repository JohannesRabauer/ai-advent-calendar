package workshop;

import java.util.Comparator;
import java.util.List;

/** Heaviest gifts first, so they end up at the bottom of the sack. */
public class WeightSorter implements GiftSorter {

    @Override
    public String name() {
        return "weight";
    }

    @Override
    public List<Gift> sort(List<Gift> gifts) {
        return gifts.stream()
                .sorted(Comparator.comparingInt(Gift::weightGrams).reversed())
                .toList();
    }
}
