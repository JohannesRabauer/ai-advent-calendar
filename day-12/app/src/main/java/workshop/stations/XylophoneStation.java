package workshop.stations;

import workshop.Gift;

// Station 24
public final class XylophoneStation implements Station {

    private static final String[] PAPERS = {"snowflake", "kraft", "red"};

    public static String wrapOne() {
        String label = Gift.wrap(PAPERS[0]);
        return "24: " + label;
    }

    public static String wrapSpare() {
        return Gift.wrap("stars" + " " + "ribbon");
    }

    @Override
    public String run() {
        return wrapOne();
    }
}
