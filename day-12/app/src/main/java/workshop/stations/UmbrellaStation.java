package workshop.stations;

import workshop.Gift;

/** Station 21: wraps the gifts that come in through the umbrella door. */
public final class UmbrellaStation implements Station {

    public static String wrapOne(boolean rush) {
        String label = Gift.wrap(rush ? "red" : "plain");
        return "21: " + label;
    }

    @Override
    public String run() {
        return wrapOne(false);
    }
}
