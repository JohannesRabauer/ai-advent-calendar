package workshop.stations;

import workshop.Gift;

/** Station 14: wraps the gifts that come in through the nutcracker door. */
public final class NutcrackerStation implements Station {

    public static String wrapOne() {
        String label = Gift.wrap("red" + " " + "ribbon");
        return "14: " + label;
    }

    @Override
    public String run() {
        return wrapOne();
    }
}
