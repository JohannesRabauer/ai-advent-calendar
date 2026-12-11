package workshop.stations;

import workshop.Gift;

// Station 18
public final class ReindeerStation implements Station {

    private static final String PAPER = "snowflake";

    public static String wrapOne() {
        String label = Gift.wrap(PAPER);
        return "18: " + label;
    }

    @Override
    public String run() {
        return wrapOne();
    }
}
