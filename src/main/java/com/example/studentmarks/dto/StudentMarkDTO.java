package com.example.studentmarks.dto;

import jakarta.validation.constraints.*;
import java.time.LocalDate;

public record StudentMarkDTO(
    Integer studentId,
    @NotBlank(message = "Student name is required")
    @Size(max = 100, message = "Student name cannot exceed 100 characters")
    @Pattern(
        regexp = "^[\\p{L}]+(?:[ .'-][\\p{L}]+)*$",
        message = "Student name must contain letters only; numbers are not allowed"
    )
    String studentName,
    @NotBlank(message = "Subject is required") @Size(max = 50) String subject,
    @NotNull(message = "Marks are required") @Min(value = 0, message = "Marks must be between 0 and 100") @Max(value = 100, message = "Marks must be between 0 and 100") Integer marks,
    @NotNull(message = "Exam date is required") LocalDate examDate
) {}
