package com.examly.springapp.model;

import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.constraints.*;
import lombok.Builder;
@Builder
@Entity
public class Donor {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @NotBlank(message="Name is required")
    private String name;
    @Min(value=18,message="Donor must be at least 18 years old")
    private int age;
    @NotBlank(message = "Gender is required")
    private String gender;
    @NotBlank(message="Organ type is required")
    private String organType;
    @NotBlank(message = "Contact number is required")
    private String contactNumber;
    @NotBlank(message = "Email is required")
    @Email(message = "Email must be valid")
    private String email;
    @NotBlank(message = "address is required")
    private String address;
    private LocalDate lastDonationDate;
    public Donor() {}
    
    public Donor(Long id, @NotBlank(message = "Name is required") String name,
            @Min(value = 18, message = "Age must be at least 18") int age, String gender,
            @NotBlank(message = "Organ type is required") String organType,
            @NotBlank(message = "Contact number is required") String contactNumber,
            @Email(message = "Invalid email") String email, @NotBlank(message = "address is required") String address,
            LocalDate lastDonationDate) {
        this.id = id;
        this.name = name;
        this.age = age;
        this.gender = gender;
        this.organType = organType;
        this.contactNumber = contactNumber;
        this.email = email;
        this.address = address;
        this.lastDonationDate = lastDonationDate;
    }

    public Long getId(){
        return id;
    }
    public String getName() {
        return name;
    }
    public void setName(String name) {
        this.name = name;
    }
    public int getAge() {
        return age;
    }
    public void setAge(int age) {
        this.age = age;
    }
    public String getGender() {
        return gender;
    }
    public void setGender(String gender) {
        this.gender = gender;
    }
    public String getOrganType() {
        return organType;
    }
    public void setOrganType(String organType) {
        this.organType = organType;
    }
    public String getContactNumber() {
        return contactNumber;
    }
    public void setContactNumber(String contactNumber) {
        this.contactNumber = contactNumber;
    }
    public String getEmail() {
        return email;
    }
    public void setEmail(String email) {
        this.email = email;
    }
    public String getAddress() {
        return address;
    }
    public void setAddress(String address) {
        this.address = address;
    }
    public LocalDate getLastDonationDate() {
        return lastDonationDate;
    }
    public void setLastDonationDate(LocalDate lastDonationDate) {
        this.lastDonationDate = lastDonationDate;
    }

   
}
