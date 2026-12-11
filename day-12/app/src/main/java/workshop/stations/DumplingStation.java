package workshop.stations;

import workshop.Gift;
import workshop.Ribbon;

// Station 30
public final class DumplingStation implements Station {

    public static String wrapOne(boolean rush) {
        String label = Gift.wrap(rush ? "gold" : "plain");
        return "30: " + label;
    }

    public static String ribbon() {
        return Ribbon.wrap("green");
    }

    @Override
    public String run() {
        return wrapOne(true);
    }
}
