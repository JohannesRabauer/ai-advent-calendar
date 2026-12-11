package workshop.stations;

import workshop.Gift;
import workshop.Ribbon;

// Station 20
public final class TinselStation implements Station {

    private static final String PAPER = "red";

    public static String wrapOne() {
        String label = Gift.wrap(PAPER);
        return "20: " + label;
    }

    public static String wrapSpare() {
        return Gift.wrap(String.format("%s-%d", "gold", 120));
    }

    public static String ribbon() {
        return Ribbon.wrap("green");
    }

    @Override
    public String run() {
        return wrapOne();
    }
}
