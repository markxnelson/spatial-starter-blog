package dev.redstack.spatial;

import java.util.List;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@Validated
@RestController
public class LandmarkController {
    private final LandmarkService landmarkService;

    public LandmarkController(LandmarkService landmarkService) {
        this.landmarkService = landmarkService;
    }

    @PostMapping("/landmarks")
    public Landmark create(@RequestBody @Valid Landmark landmark) {
        return landmarkService.create(landmark);
    }

    @GetMapping("/landmarks/{id}")
    public Landmark getById(@PathVariable Long id) {
        return landmarkService.getById(id);
    }

    @GetMapping("/landmarks/near")
    public List<Landmark> near(@RequestParam @NotBlank String geometry,
                               @RequestParam(required = false) @Min(1) Integer distance,
                               @RequestParam(required = false) @Min(1) Integer limit) {
        return landmarkService.findNear(geometry, distance, limit);
    }

    @PostMapping("/landmarks/within")
    public List<Landmark> within(@RequestBody @Valid WithinLandmarkRequest request) {
        return landmarkService.findWithin(request.geometry(), request.mask());
    }
}

