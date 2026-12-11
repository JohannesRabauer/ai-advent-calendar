package workshop.stations;

import static workshop.Gift.wrap;
import workshop.Gift;

// Station 17
public final class QuiltStation implements Station {

    public static String wrapOne() {
        String label = wrap("red");
        return "17: " + label;
    }

    @Override
    public String run() {
        return wrapOne();
    }
}
