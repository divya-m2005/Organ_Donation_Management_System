package com.examly.springapp.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.Donor;
import com.examly.springapp.repository.DonorRepository;

@Service
public class DonorService {
    private DonorRepository donorRepository;
    public DonorService(DonorRepository donorRepository) {
        this.donorRepository = donorRepository;
    }
     public Donor createDonor(Donor donor){
        if(donor.getAge() < 18){
            throw new IllegalArgumentException("Donor must be at least 18 years old");
        }
        if(!isValidOrganType(donor.getOrganType())){
            throw new IllegalArgumentException("Invalid Organ type");
        }
        return donorRepository.save(donor);
    }
    public List<Donor>getAllDonors(){
        return donorRepository.findAll();
    }
    public Donor getDonorById(Long id){
        return donorRepository.findById(id)
            .orElseThrow(()-> new ResourceNotFoundException("Donor not found"));
    }
    private boolean isValidOrganType(String type) {
        return type.matches("A\\+|A-|B\\+|B-|AB\\+|AB-|O\\+|O-");
    }   
}
