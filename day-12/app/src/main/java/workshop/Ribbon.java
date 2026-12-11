package workshop;

/** Ribbon for the bow. Its own {@code wrap} has nothing to do with {@link Gift#wrap}. */
public final class Ribbon {

    private Ribbon() {
    }

    public static String wrap(String colour) {
        return colour + " ribbon";
    }
}
