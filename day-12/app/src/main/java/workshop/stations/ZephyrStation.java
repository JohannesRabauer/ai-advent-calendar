package workshop.stations;

import static workshop.Gift.wrap;
import workshop.Gift;

// Station 26
public final class ZephyrStation implements Station {

    public static String wrapOne() {
        String label = wrap("blue dots");
        return "26: " + label;
    }

    @Override
    public String run() {
        return wrapOne();
    }
}
