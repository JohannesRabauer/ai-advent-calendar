package workshop.stations;

import workshop.Gift;

// Station 16
public final class PineconeStation implements Station {

    public static String wrapOne() {
        String label = Gift.wrap("red" + " " + "ribbon");
        return "16: " + label;
    }

    public static String wrapSpare() {
        return Gift.wrap("blue dots");
    }

    @Override
    public String run() {
        return wrapOne();
    }
}
