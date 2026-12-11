package workshop.stations;

import workshop.Gift;

// Station 12
public final class LanternStation implements Station {

    public static String wrapOne(boolean rush) {
        String label = Gift.wrap(rush ? "stars" : "plain");
        return "12: " + label;
    }

    public static String wrapSpare() {
        return Gift.wrap("snowflake" + " " + "ribbon");
    }

    @Override
    public String run() {
        return wrapOne(true);
    }
}
