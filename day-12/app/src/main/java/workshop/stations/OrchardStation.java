package workshop.stations;

import workshop.Gift;
import workshop.Ribbon;

// Station 15
public final class OrchardStation implements Station {

    public static String wrapOne() {
        String label = Gift.wrap(String.format("%s-%d", "snowflake", 15));
        return "15: " + label;
    }

    public static String ribbon() {
        return Ribbon.wrap("stars");
    }

    @Override
    public String run() {
        return wrapOne();
    }
}
