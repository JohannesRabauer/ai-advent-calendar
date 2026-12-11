package workshop.stations;

import workshop.Gift;

/** Station 28: wraps the gifts that come in through the bauble door. */
public final class BaubleStation implements Station {

    public static String wrapOne(String paper) {
        String label = Gift.wrap(paper);
        return "28: " + label;
    }

    public static String wrapSpare() {
        return Gift.wrap("red");
    }

    @Override
    public String run() {
        return wrapOne("blue dots");
    }
}
