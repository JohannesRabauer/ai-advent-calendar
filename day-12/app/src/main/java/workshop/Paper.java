package workshop;

/** Wrapping paper. */
public record Paper(String name) {

    public static Paper of(String name) {
        return new Paper(name);
    }
}
