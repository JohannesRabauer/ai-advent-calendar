package workshop.stations;

import workshop.Gift;

// Station 04
public final class DormerStation implements Station {

    public static String wrapOne() {
        String label = Gift.wrap(String.format("%s-%d", "blue dots", 4));
        return "04: " + label;
    }

    public static String wrapSpare() {
        return Gift.wrap("stars");
    }

    @Override
    public String run() {
        return wrapOne();
    }
}
