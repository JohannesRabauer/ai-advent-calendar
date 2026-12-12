package workshop;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.time.LocalDate;
import java.util.List;
import org.junit.jupiter.api.Test;

class WeightSorterTest {

    private static Gift gift(String id, int grams) {
        return new Gift(id, id, grams, Size.SMALL, LocalDate.of(2026, 12, 24));
    }

    @Test
    void heaviestFirst() {
        List<Gift> sorted = new WeightSorter().sort(List.of(gift("a", 300), gift("b", 900), gift("c", 500)));
        assertEquals(List.of("b", "c", "a"), sorted.stream().map(Gift::id).toList());
    }

    @Test
    void emptyListStaysEmpty() {
        assertEquals(List.of(), new WeightSorter().sort(List.of()));
    }
}
