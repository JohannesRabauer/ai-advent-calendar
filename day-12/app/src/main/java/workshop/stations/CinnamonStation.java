package workshop.stations;

import workshop.Gift;

// Station 29
public final class CinnamonStation implements Station {

    private static final String PAPER = "gold";

    public static String wrapOne() {
        String label = Gift.wrap(PAPER);
        return "29: " + label;
    }

    @Override
    public String run() {
        return wrapOne();
    }
}
