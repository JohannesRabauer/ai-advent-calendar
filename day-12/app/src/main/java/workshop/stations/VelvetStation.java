package workshop.stations;



// Station 22
public final class VelvetStation implements Station {

    public static String wrapOne() {
        String label = workshop.Gift.wrap(String.format("%s-%d", "red", 22));
        return "22: " + label;
    }

    @Override
    public String run() {
        return wrapOne();
    }
}
