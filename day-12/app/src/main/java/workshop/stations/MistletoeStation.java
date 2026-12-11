package workshop.stations;

import workshop.Gift;

// Station 13
public final class MistletoeStation implements Station {

    public static String wrapOne() {
        String label = Gift.wrap(String.format("%s-%d", "red", 13));
        return "13: " + label;
    }

    @Override
    public String run() {
        return wrapOne();
    }
}
