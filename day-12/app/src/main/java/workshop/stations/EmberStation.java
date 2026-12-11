package workshop.stations;

import workshop.Gift;
import workshop.Ribbon;

// Station 05
public final class EmberStation implements Station {

    public static String wrapOne(boolean rush) {
        String label = Gift.wrap(rush ? "gold" : "plain");
        return "05: " + label;
    }

    public static String ribbon() {
        return Ribbon.wrap("stars");
    }

    @Override
    public String run() {
        return wrapOne(false);
    }
}
