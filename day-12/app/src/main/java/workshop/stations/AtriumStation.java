package workshop.stations;

import workshop.Gift;

// Station 01
public final class AtriumStation implements Station {

    private static final String PAPER = "snowflake";

    public static String wrapOne() {
        String label = Gift.wrap(PAPER);
        return "01: " + label;
    }

    @Override
    public String run() {
        return wrapOne();
    }
}
