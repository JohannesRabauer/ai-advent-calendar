package workshop.stations;

import workshop.Gift;

// Station 02
public final class BirchStation implements Station {

    public static String wrapOne(String paper) {
        String label = Gift.wrap(paper);
        return "02: " + label;
    }

    @Override
    public String run() {
        return wrapOne("snowflake");
    }
}
