package workshop;

/** A gift in the wrapping station. */
public record Gift(String id, String name) {

    /**
     * Old in-house API: wraps in paper that is only known by its name.
     *
     * @deprecated use {@link #wrap(Paper)}
     */
    @Deprecated
    public static String wrap(String paperName) {
        return wrap(Paper.of(paperName));
    }

    /** New in-house API: wraps in a real {@link Paper}. */
    public static String wrap(Paper paper) {
        return "wrapped in " + paper.name();
    }
}
