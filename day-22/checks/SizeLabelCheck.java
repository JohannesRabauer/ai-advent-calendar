import workshop.Size;

/** Acceptance check for task 3 in TASKS.md. */
public class SizeLabelCheck {

    public static void main(String[] args) {
        expect("small".equals(Size.SMALL.label()), "SMALL is small");
        expect("medium".equals(Size.MEDIUM.label()), "MEDIUM is medium");
        expect("large".equals(Size.LARGE.label()), "LARGE is large");
        System.out.println("label ok");
    }

    private static void expect(boolean ok, String what) {
        if (!ok) {
            throw new AssertionError("FAILED: " + what);
        }
    }
}
