package workshop.stations;



// Station 11
public final class KettleStation implements Station {

    public static String wrapOne(String paper) {
        String label = workshop.Gift.wrap(paper);
        return "11: " + label;
    }

    @Override
    public String run() {
        return wrapOne("red");
    }
}
