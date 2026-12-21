import workshop.NiceList;

/** Acceptance check for task 2 in TASKS.md. */
public class IsEmptyCheck {

    public static void main(String[] args) {
        NiceList list = new NiceList();
        expect(list.isEmpty(), "a new list is empty");
        list.add("Lena", "Bicycle");
        expect(!list.isEmpty(), "a list with Lena is not empty");
        System.out.println("isEmpty ok");
    }

    private static void expect(boolean ok, String what) {
        if (!ok) {
            throw new AssertionError("FAILED: " + what);
        }
    }
}
