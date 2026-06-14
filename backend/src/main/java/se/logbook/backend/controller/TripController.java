package se.logbook.backend.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import se.logbook.backend.model.Trip;
import se.logbook.backend.service.TripService;
import java.util.List;

@RestController
@RequestMapping("/api/trips")
@RequiredArgsConstructor
@Tag(name = "Trips", description = "Hantera körningar")
@SecurityRequirement(name = "bearerAuth")
public class TripController {

    private final TripService tripService;

    @GetMapping
    @Operation(summary = "Hämta alla körningar", description = "Returnerar alla körningar för inloggad användare")
    public List<Trip> getAllTrips() {
        return tripService.getAllTrips();
    }

    @GetMapping("/car/{carId}")
    @Operation(summary = "Hämta körningar per bil", description = "Returnerar körningar för en specifik bil")
    public List<Trip> getTripsByCarId(@PathVariable Long carId) {
        return tripService.getTripsByCarId(carId);
    }

    @PostMapping
    @Operation(summary = "Logga körning", description = "Skapar en ny körning")
    public Trip createTrip(@RequestBody Trip trip) {
        return tripService.createTrip(trip);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Ta bort körning", description = "Tar bort en körning med angivet ID")
    public void deleteTrip(@PathVariable Long id) {
        tripService.deleteTrip(id);
    }
}