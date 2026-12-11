package workshop.stations;

import workshop.Gift;

// Station 08
public final class HearthStation implements Station {

    public static String wrapOne() {
        String label = Gift.wrap("red");
        return "08: " + label;
    }

    public static String wrapSpare() {
        return Gift.wrap(String.format("%s-%d", "red", 108));
    }

    @Override
    public String run() {
        return wrapOne();
    }
}
