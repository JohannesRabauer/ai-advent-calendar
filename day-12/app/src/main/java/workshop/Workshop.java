package workshop;

import workshop.stations.Stations;

/** Runs every wrapping station and prints what it did. */
public class Workshop {

    public static void main(String[] args) {
        Stations.all().forEach(station -> System.out.println(station.run()));
    }
}
