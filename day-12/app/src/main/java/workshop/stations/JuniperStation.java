package workshop.stations;

import workshop.Gift;
import workshop.Ribbon;

// Station 10
public final class JuniperStation implements Station {

    private static final String PAPER = "gold";

    public static String wrapOne() {
        String label = Gift.wrap(PAPER);
        return "10: " + label;
    }

    public static String ribbon() {
        return Ribbon.wrap("green");
    }

    @Override
    public String run() {
        return wrapOne();
    }
}
