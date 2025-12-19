package com.examly.springapp.controller;

import com.examly.springapp.model.Donor;
import com.examly.springapp.repository.DonorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.*;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/Organ-availability")
public class OrganAvailabilityController {

    @Autowired
    private DonorRepository donorRepository;

    @GetMapping
    public Map<String, Object> getOrganAvailability() {
        List<Donor> donors = donorRepository.findAll();

        // Initialize counts for all blood types
        Map<String, Integer> unitsPerType = new HashMap<>();
        unitsPerType.put("A+", 0);
        unitsPerType.put("A-", 0);
        unitsPerType.put("B+", 0);
        unitsPerType.put("B-", 0);
        unitsPerType.put("AB+", 0);
        unitsPerType.put("AB-", 0);
        unitsPerType.put("O+", 0);
        unitsPerType.put("O-", 0);

        // Count available organs by type from donors
        for (Donor donor : donors) {
            String organType = donor.getOrganType();
            if (organType != null) {
                unitsPerType.put(organType, unitsPerType.getOrDefault(organType, 0) + 1);
            }
        }

            Map<String, Object> response = new HashMap<>();
            response.put("unitsPerType", unitsPerType);
            response.put("lastUpdated", LocalDateTime.now());

            return response;
    }
}