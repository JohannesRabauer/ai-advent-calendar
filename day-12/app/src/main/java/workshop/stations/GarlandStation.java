package workshop.stations;

import workshop.Gift;

/** Station 07: wraps the gifts that come in through the garland door. */
public final class GarlandStation implements Station {

    public static String wrapOne() {
        String label = Gift.wrap("snowflake" + " " + "ribbon");
        return "07: " + label;
    }

    @Override
    public String run() {
        return wrapOne();
    }
}
