package com.petrescue.backend.controller;

import com.petrescue.backend.model.Pet;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class PetController {

    @GetMapping("/api/pets")
    public List<Pet> getPets() {

        return List.of(
                new Pet(1L, "Oliver", "Golden Retriever", "2 Years", "goldy.jpeg"),
                new Pet(2L, "Misty", "Siamese Cat", "1 Year", "siamese.webp"),
                new Pet(3L, "Charlie", "Beagle", "3 Years", "beagle.jpeg")
        );
    }
}
