package workshop.stations;

import workshop.Gift;
import workshop.Ribbon;

// Station 25
public final class YuleStation implements Station {

    public static String wrapOne() {
        String label = Gift.wrap("red" + " " + "ribbon");
        return "25: " + label;
    }

    public static String ribbon() {
        return Ribbon.wrap("stars");
    }

    @Override
    public String run() {
        return wrapOne();
    }
}
