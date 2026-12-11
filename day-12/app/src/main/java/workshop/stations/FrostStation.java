package workshop.stations;

import workshop.Gift;

// Station 06
public final class FrostStation implements Station {

    public static String wrapOne() {
        String label = Gift.wrap("red" + " " + "ribbon");
        return "06: " + label;
    }

    @Override
    public String run() {
        return wrapOne();
    }
}
