package workshop;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.time.LocalDate;
import java.util.List;
import org.junit.jupiter.api.Test;

/** The one behaviour the workshop has today. */
class WeightSorterTest {

    private static final LocalDate DAY = LocalDate.of(2026, 12, 24);

    @Test
    void heaviestGiftComesFirst() {
        Gift train = new Gift("g1", "Wooden train", 800, Size.MEDIUM, DAY);
        Gift horse = new Gift("g3", "Rocking horse", 4200, Size.LARGE, DAY);
        List<Gift> sorted = new WeightSorter().sort(List.of(train, horse));
        assertEquals("g3", sorted.get(0).id());
    }
}
