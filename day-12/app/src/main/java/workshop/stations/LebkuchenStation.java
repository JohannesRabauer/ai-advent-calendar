package workshop.stations;

import workshop.Gift;

// Station 38
public final class LebkuchenStation implements Station {

    public static String wrapOne(String paper) {
        String label = Gift.wrap(paper.trim());
        return "38: " + label;
    }

    @Override
    public String run() {
        return wrapOne(" red ");
    }
}
