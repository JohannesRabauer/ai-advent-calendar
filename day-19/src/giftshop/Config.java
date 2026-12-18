package giftshop;

/** Settings from environment variables. The app needs all of them. */
public record Config(String databaseUrl, String giftApiKey, String giftApiUrl) {

    public static Config fromEnv() {
        return new Config(
                required("DATABASE_URL"),
                required("GIFT_API_KEY"),
                System.getenv().getOrDefault("GIFT_API_URL", "https://api.gift-catalog.example/v1"));
    }

    private static String required(String name) {
        String value = System.getenv(name);
        if (value == null || value.isBlank()) {
            throw new IllegalStateException(name + " is not set");
        }
        return value;
    }
}
