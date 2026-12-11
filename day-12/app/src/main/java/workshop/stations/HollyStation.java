package workshop.stations;

import static workshop.Gift.wrap;
import workshop.Gift;

// Station 34
public final class HollyStation implements Station {

    public static String wrapOne() {
        String label = wrap("stars");
        return "34: " + label;
    }

    @Override
    public String run() {
        return wrapOne();
    }
}
