package com.clinic.controller;

import com.clinic.dto.Dtos.MessageResponse;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

/** Turns exceptions into JSON error bodies with proper status codes. */
@RestControllerAdvice
public class ApiExceptionHandler {

    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<MessageResponse> badRequest(IllegalArgumentException e) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(new MessageResponse(e.getMessage()));
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<MessageResponse> unreadable(HttpMessageNotReadableException e) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(new MessageResponse("Malformed request body"));
    }

    @ExceptionHandler(SecurityException.class)
    public ResponseEntity<MessageResponse> forbidden(SecurityException e) {
        return ResponseEntity.status(HttpStatus.FORBIDDEN).body(new MessageResponse(e.getMessage()));
    }

    @ExceptionHandler({IllegalStateException.class, DataIntegrityViolationException.class})
    public ResponseEntity<MessageResponse> conflict(Exception e) {
        String msg = (e instanceof IllegalStateException) ? e.getMessage() : "Operation conflicts with existing data";
        return ResponseEntity.status(HttpStatus.CONFLICT).body(new MessageResponse(msg));
    }

    /** Services throw RuntimeException("... not found ...") for missing rows. */
    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<MessageResponse> runtime(RuntimeException e) {
        String m = e.getMessage() == null ? "Unexpected error" : e.getMessage();
        if (m.contains("not found")) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(new MessageResponse(m));
        }
        e.printStackTrace();
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(new MessageResponse("Internal server error"));
    }
}
