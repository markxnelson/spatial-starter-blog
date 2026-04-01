package dev.redstack.spatial;

import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;

class SpatialSqlBuilderTest {

    private final SpatialSqlBuilder sqlBuilder = new SpatialSqlBuilder();

    @Test
    void buildsExpectedSpatialSqlFragments() {
        assertThat(sqlBuilder.geometryFromGeoJson("geometry"))
                .isEqualTo("sdo_util.from_geojson(:geometry, null, 4326)");
        assertThat(sqlBuilder.geometryToGeoJson("geometry"))
                .isEqualTo("sdo_util.to_geojson(geometry)");
        assertThat(sqlBuilder.withinDistancePredicate("geometry", "refGeometry", 2000))
                .contains("sdo_within_distance")
                .contains("distance=2000 unit=M");
    }
}

