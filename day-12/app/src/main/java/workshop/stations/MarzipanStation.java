package workshop.stations;

import workshop.Gift;

// Station 39
public final class MarzipanStation implements Station {

    public static String wrapOne(boolean rush) {
        String label = Gift.wrap(rush ? "red" : "plain");
        return "39: " + label;
    }

    @Override
    public String run() {
        return wrapOne(false);
    }
}
