package giftshop;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;

/** Stores gifts in the shop database (JDBC). Needs a JDBC driver on the classpath. */
public class GiftDatabase {

    private final String url;

    public GiftDatabase(Config config) {
        this.url = config.databaseUrl();
    }

    public void saveAll(List<Gift> gifts) throws SQLException {
        try (Connection db = DriverManager.getConnection(url)) {
            try (Statement s = db.createStatement()) {
                s.execute("CREATE TABLE IF NOT EXISTS gift (id VARCHAR(20) PRIMARY KEY, name VARCHAR(100), weight_grams INT)");
            }
            try (PreparedStatement insert = db.prepareStatement("INSERT INTO gift (id, name, weight_grams) VALUES (?, ?, ?)")) {
                for (Gift g : gifts) {
                    insert.setString(1, g.id());
                    insert.setString(2, g.name());
                    insert.setInt(3, g.weightGrams());
                    insert.executeUpdate();
                }
            }
        }
    }

    public List<Gift> listAll() throws SQLException {
        List<Gift> gifts = new ArrayList<>();
        try (Connection db = DriverManager.getConnection(url);
             Statement s = db.createStatement();
             ResultSet rs = s.executeQuery("SELECT id, name, weight_grams FROM gift ORDER BY id")) {
            while (rs.next()) {
                gifts.add(new Gift(rs.getString(1), rs.getString(2), rs.getInt(3)));
            }
        }
        return gifts;
    }
}
