package com.examly.springapp.exception;

import org.springframework.http.HttpStatus;

import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.MethodArgumentNotValidException;

import org.springframework.web.bind.annotation.ExceptionHandler;

import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.HashMap;

import java.util.Map;

@RestControllerAdvice

public class GlobalExceptionHandler {

    @ExceptionHandler(IllegalArgumentException.class)

    public ResponseEntity<Map<String, String>> handleIllegalArgument(IllegalArgumentException ex) {

        Map<String, String> error = new HashMap<>();

        error.put("message", ex.getMessage());

        return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);

    }

    @ExceptionHandler(ResourceNotFoundException.class)

    public ResponseEntity<Map<String, String>> handleNotFound(ResourceNotFoundException ex) {

        Map<String, String> error = new HashMap<>();

        error.put("message", ex.getMessage());

        return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);

    }

    @ExceptionHandler(MethodArgumentNotValidException.class)

    public ResponseEntity<Map<String, String>> handleValidation(MethodArgumentNotValidException ex) {

        Map<String, String> error = new HashMap<>();

        error.put("message", ex.getBindingResult().getFieldError().getDefaultMessage());

        return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);

    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<String> handleAll(Exception ex) {
        ex.printStackTrace(); // Logs full exception
        return new ResponseEntity<>("Internal error: " + ex.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
    }
}


// package com.examly.springapp.exception;

// import org.springframework.http.HttpStatus;

// import org.springframework.http.ResponseEntity;

// import org.springframework.web.bind.MethodArgumentNotValidException;

// import org.springframework.web.bind.annotation.*;

// import java.util.HashMap;

// import java.util.Map;

// @RestControllerAdvice

// public class GlobalExceptionHandler {

// @ExceptionHandler(IllegalArgumentException.class)

// public ResponseEntity<Map<String, String>>
// handleIllegalArgument(IllegalArgumentException ex) {

// Map<String, String> error = new HashMap<>();

// error.put("message", ex.getMessage());

// return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);

// }

// @ExceptionHandler(ResourceNotFoundException.class)

// public ResponseEntity<Map<String, String>>
// handleNotFound(ResourceNotFoundException ex) {

// Map<String, String> error = new HashMap<>();

// error.put("message", ex.getMessage());

// return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);

// }

// @ExceptionHandler(MethodArgumentNotValidException.class)

// public ResponseEntity<Map<String, String>>
// handleValidationErrors(MethodArgumentNotValidException ex) {

// Map<String, String> error = new HashMap<>();

// // Only return the first validation error message

// ex.getBindingResult().getFieldErrors().forEach(fieldError -> {

// error.put("message", fieldError.getDefaultMessage());

// });

// return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);

// }

// @ExceptionHandler(Exception.class)

// public ResponseEntity<Map<String, String>> handleOtherExceptions(Exception
// ex) {

// Map<String, String> error = new HashMap<>();

// error.put("message", "Internal Server Error");

// return new ResponseEntity<>(error, HttpStatus.INTERNAL_SERVER_ERROR);

// }

// }
