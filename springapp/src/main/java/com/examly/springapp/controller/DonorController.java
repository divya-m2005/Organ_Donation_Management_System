package com.examly.springapp.controller;

import java.net.URI;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.model.Donor;
import com.examly.springapp.service.DonorService;

import jakarta.validation.Valid;

//@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/donors")
public class DonorController {
    @Autowired
    private DonorService donorService;

    @PostMapping
    public ResponseEntity<Donor> createDonor(@Valid @RequestBody Donor donor){
        Donor createdDon=donorService.createDonor(donor);
        return new ResponseEntity<>(createdDon,HttpStatus.CREATED);
    }

    @GetMapping
    public List<Donor>getAllDonors(){
        return donorService.getAllDonors();
    }
 
    @GetMapping("/{id}")
    public Donor getDonorById(@PathVariable Long id){
        return donorService.getDonorById(id);
    }
}
