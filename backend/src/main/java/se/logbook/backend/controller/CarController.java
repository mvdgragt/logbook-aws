package se.logbook.backend.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import se.logbook.backend.model.Car;
import se.logbook.backend.service.CarService;
import java.util.List;

@RestController
@RequestMapping("/api/cars")
@RequiredArgsConstructor
@Tag(name = "Cars", description = "Hantera bilar")
@SecurityRequirement(name = "bearerAuth")
public class CarController {

    private final CarService carService;

    @GetMapping
    @Operation(summary = "Hämta alla bilar", description = "Returnerar alla bilar för inloggad användare")
    public List<Car> getAllCars() {
        return carService.getAllCars();
    }

    @PostMapping
    @Operation(summary = "Lägg till bil", description = "Skapar en ny bil kopplad till inloggad användare")
    public Car createCar(@RequestBody Car car) {
        return carService.createCar(car);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Ta bort bil", description = "Tar bort en bil med angivet ID")
    public void deleteCar(@PathVariable Long id) {
        carService.deleteCar(id);
    }
}