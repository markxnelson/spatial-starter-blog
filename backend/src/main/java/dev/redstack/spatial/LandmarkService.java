package dev.redstack.spatial;

import java.util.List;
import java.util.Locale;

import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Service;

@Service
public class LandmarkService {
    private static final String DEFAULT_MASK = "ANYINTERACT";

    private final JdbcClient jdbcClient;
    private final SpatialSqlBuilder sqlBuilder;

    public LandmarkService(JdbcClient jdbcClient, SpatialSqlBuilder sqlBuilder) {
        this.jdbcClient = jdbcClient;
        this.sqlBuilder = sqlBuilder;
    }

    public Landmark create(Landmark landmark) {
        jdbcClient.sql("insert into landmarks (id, name, category, geometry) values (:id, :name, :category, "
                        + sqlBuilder.insertGeometryExpression("geometry") + ")")
                .param("id", landmark.id())
                .param("name", landmark.name())
                .param("category", landmark.category())
                .param("geometry", landmark.geometry())
                .update();
        return getById(landmark.id());
    }

    public Landmark getById(Long id) {
        return jdbcClient.sql("select id, name, category, "
                        + sqlBuilder.geometryToGeoJson("geometry") + " as geometry from landmarks where id = :id")
                .param("id", id)
                .query(this::mapLandmark)
                .single();
    }

    public List<Landmark> findNear(String geometry, Integer distance, Integer limit) {
        int effectiveDistance = distance == null ? 2_000 : distance;
        int effectiveLimit = limit == null ? 3 : limit;
        String distanceProjection = "SDO_GEOM.SDO_DISTANCE(geometry, "
                + sqlBuilder.geometryFromGeoJson("refGeometry")
                + ", 0.005, 'unit=" + sqlBuilder.defaultDistanceUnit() + "') distance";

        return jdbcClient.sql("select id, name, category, "
                        + sqlBuilder.geometryToGeoJson("geometry") + " as geometry, "
                        + distanceProjection
                        + " from landmarks where "
                        + sqlBuilder.withinDistancePredicate("geometry", "refGeometry", effectiveDistance)
                        + " order by distance fetch first " + effectiveLimit + " rows only")
                .param("refGeometry", geometry)
                .query(this::mapLandmark)
                .list();
    }

    public List<Landmark> findWithin(String geometry, String mask) {
        String effectiveMask = normalizeMask(mask);
        return jdbcClient.sql("select id, name, category, "
                        + sqlBuilder.geometryToGeoJson("geometry") + " as geometry from landmarks where "
                        + sqlBuilder.filterPredicate("geometry", "refGeometry")
                        + " and " + sqlBuilder.relatePredicate("geometry", "refGeometry", effectiveMask))
                .param("refGeometry", geometry)
                .query(this::mapLandmark)
                .list();
    }

    private Landmark mapLandmark(java.sql.ResultSet rs, int rowNum) throws java.sql.SQLException {
        return new Landmark(
                rs.getLong("id"),
                rs.getString("name"),
                rs.getString("category"),
                rs.getString("geometry")
        );
    }

    private String normalizeMask(String mask) {
        if (mask == null || mask.isBlank()) {
            return DEFAULT_MASK;
        }

        String normalized = mask.toUpperCase(Locale.ROOT).replace(" ", "");
        if (!normalized.matches("[A-Z,]+")) {
            throw new IllegalArgumentException("Unsupported mask: " + mask);
        }
        return normalized;
    }
}

