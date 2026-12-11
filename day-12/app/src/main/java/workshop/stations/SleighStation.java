package workshop.stations;

import workshop.Gift;

// Station 19
public final class SleighStation implements Station {

    public static String wrapOne(String paper) {
        String label = Gift.wrap(paper);
        return "19: " + label;
    }

    @Override
    public String run() {
        return wrapOne("gold");
    }
}
