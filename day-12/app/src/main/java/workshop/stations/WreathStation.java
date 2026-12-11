package workshop.stations;

import workshop.Gift;

// Station 23
public final class WreathStation implements Station {

    public static String wrapOne() {
        String label = Gift.wrap(String.format("%s-%d", "blue dots", 23));
        return "23: " + label;
    }

    @Override
    public String run() {
        return wrapOne();
    }
}
