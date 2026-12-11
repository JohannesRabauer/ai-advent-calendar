package workshop.stations;

import workshop.Gift;

// Station 36
public final class JingleStation implements Station {

    private static final String PAPER = "stars";

    public static String wrapOne() {
        String label = Gift.wrap(PAPER);
        return "36: " + label;
    }

    public static String wrapSpare() {
        return Gift.wrap("blue dots" + " " + "ribbon");
    }

    @Override
    public String run() {
        return wrapOne();
    }
}
