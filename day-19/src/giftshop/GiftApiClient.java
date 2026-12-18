package giftshop;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.List;

/** Fetches the gift catalog from the cloud gift API. One gift per line: id,name,weightGrams. */
public class GiftApiClient {

    private final HttpClient http = HttpClient.newHttpClient();
    private final String baseUrl;
    private final String apiKey;

    public GiftApiClient(Config config) {
        this.baseUrl = config.giftApiUrl();
        this.apiKey = config.giftApiKey();
    }

    public List<Gift> fetchGifts() throws IOException, InterruptedException {
        HttpRequest request = HttpRequest.newBuilder(URI.create(baseUrl + "/gifts"))
                .header("Authorization", "Bearer " + apiKey)
                .GET()
                .build();
        HttpResponse<String> response = http.send(request, HttpResponse.BodyHandlers.ofString());
        if (response.statusCode() != 200) {
            throw new IOException("Gift API answered " + response.statusCode());
        }
        return response.body().lines()
                .filter(line -> !line.isBlank())
                .map(line -> line.split(","))
                .map(c -> new Gift(c[0], c[1], Integer.parseInt(c[2].trim())))
                .toList();
    }
}
