package dev.redstack.spatial;

import jakarta.validation.constraints.NotBlank;

public record WithinLandmarkRequest(
        @NotBlank String geometry,
        String mask
) {
}

