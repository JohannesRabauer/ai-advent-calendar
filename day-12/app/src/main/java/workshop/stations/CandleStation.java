package workshop.stations;

import workshop.Gift;

// Station 03
public final class CandleStation implements Station {

    public static String wrapOne(String paper) {
        String label = Gift.wrap(paper);
        return "03: " + label;
    }

    @Override
    public String run() {
        return wrapOne("snowflake");
    }
}
