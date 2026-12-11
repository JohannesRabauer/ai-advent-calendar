package workshop.stations;

import workshop.Gift;

// Station 09
public final class IcicleStation implements Station {

    public static String wrapOne() {
        String label = Gift.wrap("red");
        return "09: " + label;
    }

    @Override
    public String run() {
        return wrapOne();
    }
}
