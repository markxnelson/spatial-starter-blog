package dev.redstack.spatial;

import org.springframework.stereotype.Component;

@Component
public class SpatialSqlBuilder {
    private static final int DEFAULT_SRID = 4326;
    private static final String DEFAULT_DISTANCE_UNIT = "M";

    public String geometryFromGeoJson(String bindName) {
        return "sdo_util.from_geojson(:" + bindName + ", null, " + DEFAULT_SRID + ")";
    }

    public String geometryToGeoJson(String geometryExpression) {
        return "sdo_util.to_geojson(" + geometryExpression + ")";
    }

    public String insertGeometryExpression(String bindName) {
        return geometryFromGeoJson(bindName);
    }

    public String filterPredicate(String geometryColumn, String geoJsonBindName) {
        return "sdo_filter(" + geometryColumn + ", " + geometryFromGeoJson(geoJsonBindName) + ") = 'TRUE'";
    }

    public String relatePredicate(String geometryColumn, String geoJsonBindName, String mask) {
        return "sdo_relate(" + geometryColumn + ", " + geometryFromGeoJson(geoJsonBindName)
                + ", 'mask=" + mask + "') = 'TRUE'";
    }

    public String withinDistancePredicate(String geometryColumn, String geoJsonBindName, Number distance) {
        return "sdo_within_distance(" + geometryColumn + ", " + geometryFromGeoJson(geoJsonBindName)
                + ", 'distance=" + distance + " unit=" + DEFAULT_DISTANCE_UNIT + "') = 'TRUE'";
    }

    public String defaultDistanceUnit() {
        return DEFAULT_DISTANCE_UNIT;
    }
}

