package giftshop;

import java.util.List;

/** Loads the gift catalog from the cloud API into the shop database and prints it. */
public class Main {

    public static void main(String[] args) throws Exception {
        Config config = Config.fromEnv();
        GiftApiClient client = new GiftApiClient(config);
        GiftDatabase database = new GiftDatabase(config);

        List<Gift> fetched = client.fetchGifts();
        database.saveAll(fetched);

        List<Gift> stored = database.listAll();
        System.out.println("Gift shop is up with " + stored.size() + " gifts:");
        stored.forEach(g -> System.out.println("  " + g.id() + " " + g.name() + " (" + g.weightGrams() + " g)"));
    }
}
