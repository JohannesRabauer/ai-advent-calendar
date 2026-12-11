package workshop.stations;

import java.util.List;

/** All stations, in the order they work. */
public final class Stations {

    private Stations() {
    }

    public static List<Station> all() {
        return List.of(
                new AtriumStation(),
                new BirchStation(),
                new CandleStation(),
                new DormerStation(),
                new EmberStation(),
                new FrostStation(),
                new GarlandStation(),
                new HearthStation(),
                new IcicleStation(),
                new JuniperStation(),
                new KettleStation(),
                new LanternStation(),
                new MistletoeStation(),
                new NutcrackerStation(),
                new OrchardStation(),
                new PineconeStation(),
                new QuiltStation(),
                new ReindeerStation(),
                new SleighStation(),
                new TinselStation(),
                new UmbrellaStation(),
                new VelvetStation(),
                new WreathStation(),
                new XylophoneStation(),
                new YuleStation(),
                new ZephyrStation(),
                new AlmondStation(),
                new BaubleStation(),
                new CinnamonStation(),
                new DumplingStation(),
                new EvergreenStation(),
                new FirStation(),
                new GingerbreadStation(),
                new HollyStation(),
                new IvyStation(),
                new JingleStation(),
                new KnotStation(),
                new LebkuchenStation(),
                new MarzipanStation(),
                new NougatStation());
    }
}
