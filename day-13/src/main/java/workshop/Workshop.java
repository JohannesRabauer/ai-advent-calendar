package workshop;

import java.time.Clock;
import java.time.LocalDate;
import java.util.List;

/** Sorts five gifts and prints how many days each has left. */
public class Workshop {

    public static void main(String[] args) {
        List<Gift> gifts = List.of(
                new Gift("g1", "Wooden train", 800, Size.MEDIUM, LocalDate.of(2026, 12, 24)),
                new Gift("g2", "Picture book", 350, Size.SMALL, LocalDate.of(2026, 12, 23)),
                new Gift("g3", "Rocking horse", 4200, Size.LARGE, LocalDate.of(2026, 12, 24)),
                new Gift("g4", "Paint set", 500, Size.SMALL, LocalDate.of(2026, 12, 22)),
                new Gift("g5", "Tin drum", 650, Size.MEDIUM, LocalDate.of(2026, 12, 23)));

        DeadlineCalendar calendar = new DeadlineCalendar(Clock.systemDefaultZone());
        new WeightSorter().sort(gifts).forEach(g ->
                System.out.println(g.id() + " " + g.name() + ": " + calendar.daysLeft(g) + " days left"));
    }
}
