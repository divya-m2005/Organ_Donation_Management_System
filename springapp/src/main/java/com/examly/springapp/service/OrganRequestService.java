package com.examly.springapp.service;


import java.util.List;


import org.springframework.stereotype.Service;

import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.OrganRequest;
import com.examly.springapp.model.RequestStatus;
import com.examly.springapp.repository.OrganRequestRepository;

@Service
public class OrganRequestService {
    private OrganRequestRepository requestRepository;

    public OrganRequestService(OrganRequestRepository requestRepository) {
        this.requestRepository = requestRepository;
    }

    public OrganRequest createRequest(OrganRequest request) {
        if (!isValidOrganType(request.getOrganType())) {
            throw new IllegalArgumentException("Invalid Organ type");
        }
        if (request.getUnitsRequired() <= 0) {
            throw new IllegalArgumentException("Units required must be a positive number");
        }
        request.setStatus(RequestStatus.PENDING);
        return requestRepository.save(request);
    }

    public List<OrganRequest> getAllRequests() {
        return requestRepository.findAll();
    }

    public OrganRequest updateStatus(Long id, String status) {
        OrganRequest request = requestRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Request not found"));
        try {
            RequestStatus newStatus = RequestStatus.valueOf(status.toUpperCase());
            request.setStatus(newStatus);
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException("Invalid Status value: "+status);
        }
        return requestRepository.save(request);
    }

    private boolean isValidOrganType(String type) {
        return type != null && type.matches("A\\+|A-|B\\+|B-|AB\\+|AB-|O\\+|O-");
    }


}
