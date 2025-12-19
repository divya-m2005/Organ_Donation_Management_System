package com.examly.springapp.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.model.OrganRequest;
import com.examly.springapp.service.OrganRequestService;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/requests")
public class OrganRequestController {
    private OrganRequestService organRequestService;
    public OrganRequestController(OrganRequestService organRequestService){
        this.organRequestService=organRequestService;
    }
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public OrganRequest createOrganRequest(@RequestBody OrganRequest request){
        return organRequestService.createRequest(request);
    }

    @GetMapping
    public ResponseEntity<List<OrganRequest>> getAllOrganRequests(){
        return  ResponseEntity.ok(organRequestService.getAllRequests());
    }
    @PutMapping("/{id}")
    public OrganRequest updateOrganRequest(@PathVariable Long id,@RequestBody Map<String,String>payload){
        String newStatus=payload.get("status");
        return organRequestService.updateStatus(id, newStatus);
    }
}
