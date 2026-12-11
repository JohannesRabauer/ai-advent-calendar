package workshop.stations;

import workshop.Gift;

// Station 37
public final class KnotStation implements Station {

    public static String wrapOne(String paper) {
        String label = Gift.wrap(paper);
        return "37: " + label;
    }

    @Override
    public String run() {
        return wrapOne("gold");
    }
}
