package workshop.stations;

import workshop.Gift;
import workshop.Ribbon;

// Station 40
public final class NougatStation implements Station {

    public static String wrapOne(boolean rush) {
        String label = Gift.wrap(rush ? "blue dots" : "plain");
        return "40: " + label;
    }

    public static String wrapSpare() {
        return Gift.wrap("gold");
    }

    public static String ribbon() {
        return Ribbon.wrap("green");
    }

    @Override
    public String run() {
        return wrapOne(true);
    }
}
