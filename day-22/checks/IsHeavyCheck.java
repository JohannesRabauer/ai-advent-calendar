import java.time.LocalDate;
import workshop.Gift;
import workshop.Size;

/** Acceptance check for task 1 in TASKS.md. */
public class IsHeavyCheck {

    public static void main(String[] args) {
        LocalDate day = LocalDate.of(2026, 12, 24);
        expect(new Gift("a", "Rocking horse", 4200, Size.LARGE, day).isHeavy(), "4200 g is heavy");
        expect(new Gift("b", "Wooden train", 2001, Size.MEDIUM, day).isHeavy(), "2001 g is heavy");
        expect(!new Gift("c", "Tin drum", 2000, Size.MEDIUM, day).isHeavy(), "2000 g is not heavy");
        expect(!new Gift("d", "Picture book", 350, Size.SMALL, day).isHeavy(), "350 g is not heavy");
        System.out.println("isHeavy ok");
    }

    private static void expect(boolean ok, String what) {
        if (!ok) {
            throw new AssertionError("FAILED: " + what);
        }
    }
}
