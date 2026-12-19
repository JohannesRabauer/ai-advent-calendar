package workshop;

import java.time.LocalDate;
import java.util.List;

/** Starts the workshop: weighs today's gifts and says whether the sleigh can take off. */
public class Workshop {

    public static void main(String[] args) {
        List<Gift> gifts = List.of(
                new Gift("g1", "Wooden train", 800, Size.MEDIUM, LocalDate.of(2026, 12, 24)),
                new Gift("g2", "Picture book", 350, Size.SMALL, LocalDate.of(2026, 12, 23)),
                new Gift("g3", "Rocking horse", 4200, Size.LARGE, LocalDate.of(2026, 12, 24)),
                new Gift("g4", "Paint set", 500, Size.SMALL, LocalDate.of(2026, 12, 22)),
                new Gift("g5", "Tin drum", 650, Size.MEDIUM, LocalDate.of(2026, 12, 23)));

        System.out.println("Load: " + Sleigh.loadKg(gifts) + " kg of " + Sleigh.MAX_LOAD_KG + " kg");
        System.out.println(Sleigh.canTakeOff(gifts) ? "Ready for take-off." : "Too heavy, unload something.");
    }
}
