package workshop.stations;



// Station 33
public final class GingerbreadStation implements Station {

    private static final String[] PAPERS = {"blue dots", "stars", "tartan"};

    public static String wrapOne() {
        String label = workshop.Gift.wrap(PAPERS[0]);
        return "33: " + label;
    }

    @Override
    public String run() {
        return wrapOne();
    }
}
