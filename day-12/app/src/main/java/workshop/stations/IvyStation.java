package workshop.stations;

import workshop.Gift;
import workshop.Ribbon;

/** Station 35: wraps the gifts that come in through the ivy door. */
public final class IvyStation implements Station {

    public static String wrapOne() {
        String label = Gift.wrap("snowflake");
        return "35: " + label;
    }

    public static String ribbon() {
        return Ribbon.wrap("stars");
    }

    @Override
    public String run() {
        return wrapOne();
    }
}
