package com.examly.springapp.model;

import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Builder;

@Builder
@Entity
public class OrganRequest {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String hospitalName;
    private String  organType;
    private int unitsRequired;

    @Enumerated(EnumType.STRING)
    private UrgencyLevel urgency;

    private String patientName;
    private String contactPerson;
    private String contactNumber;
    private LocalDate requestDate;

    @Enumerated(EnumType.STRING)
    private RequestStatus status;
    public OrganRequest(){}
    
    public OrganRequest(Long id, String hospitalName, String organType, int unitsRequired, UrgencyLevel urgency,
            String patientName, String contactPerson, String contactNumber, LocalDate requestDate,
            RequestStatus status) {
        this.id = id;
        this.hospitalName = hospitalName;
        this.organType = organType;
        this.unitsRequired = unitsRequired;
        this.urgency = urgency;
        this.patientName = patientName;
        this.contactPerson = contactPerson;
        this.contactNumber = contactNumber;
        this.requestDate = requestDate;
        this.status = status;
    }

    public Long getId(){
        return id;
    }
    public String getHospitalName() {
        return hospitalName;
    }

    public void setHospitalName(String hospitalName) {
        this.hospitalName = hospitalName;
    }

    public String getOrganType() {
        return organType;
    }

    public void setOrganType(String organType) {
        this.organType = organType;
    }

    public int getUnitsRequired() {
        return unitsRequired;
    }

    public void setUnitsRequired(int unitsRequired) {
        this.unitsRequired = unitsRequired;
    }

    public UrgencyLevel getUrgency() {
        return urgency;
    }

    public void setUrgency(UrgencyLevel urgency) {
        this.urgency = urgency;
    }

    public String getPatientName() {
        return patientName;
    }

    public void setPatientName(String patientName) {
        this.patientName = patientName;
    }

    public String getContactPerson() {
        return contactPerson;
    }

    public void setContactPerson(String contactPerson) {
        this.contactPerson = contactPerson;
    }

    public String getContactNumber() {
        return contactNumber;
    }

    public void setContactNumber(String contactNumber) {
        this.contactNumber = contactNumber;
    }

    public LocalDate getRequestDate() {
        return requestDate;
    }

    public void setRequestDate(LocalDate requestDate) {
        this.requestDate = requestDate;
    }

    public RequestStatus getStatus() {
        return status;
    }

    public void setStatus(RequestStatus status) {
        this.status = status;
    }



}
