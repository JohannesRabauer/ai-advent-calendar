import java.io.ByteArrayOutputStream;
import java.io.PrintStream;
import java.util.Arrays;
import workshop.Workshop;

/** Acceptance check for task 4 in TASKS.md. */
public class TotalLineCheck {

    public static void main(String[] args) {
        PrintStream original = System.out;
        ByteArrayOutputStream captured = new ByteArrayOutputStream();
        System.setOut(new PrintStream(captured));
        try {
            Workshop.main(new String[0]);
        } finally {
            System.setOut(original);
        }
        String[] lines = captured.toString().strip().split("\\R");
        String last = lines[lines.length - 1];
        if (!"Total: 6500 g".equals(last)) {
            throw new AssertionError("FAILED: the last line should be \"Total: 6500 g\" but is \""
                    + last + "\". Output: " + Arrays.toString(lines));
        }
        System.out.println("total line ok");
    }
}
