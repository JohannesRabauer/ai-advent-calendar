package workshop.stations;

import workshop.Gift;

// Station 32
public final class FirStation implements Station {

    public static String wrapOne() {
        String label = Gift.wrap(String.format("%s-%d", "snowflake", 32));
        return "32: " + label;
    }

    public static String wrapSpare() {
        return Gift.wrap(String.format("%s-%d", "snowflake", 132));
    }

    @Override
    public String run() {
        return wrapOne();
    }
}
