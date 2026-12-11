package workshop.stations;

import static workshop.Gift.wrap;
import workshop.Gift;

// Station 27
public final class AlmondStation implements Station {

    public static String wrapOne() {
        String label = wrap("stars");
        return "27: " + label;
    }

    @Override
    public String run() {
        return wrapOne();
    }
}
