package workshop.stations;

import workshop.Gift;

// Station 31
public final class EvergreenStation implements Station {

    public static String wrapOne() {
        String label = Gift.wrap(String.format("%s-%d", "red", 31));
        return "31: " + label;
    }

    @Override
    public String run() {
        return wrapOne();
    }
}
