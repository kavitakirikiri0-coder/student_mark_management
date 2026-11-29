package com.example.studentmarks.controller;

import com.example.studentmarks.dto.StudentMarkDTO;
import com.example.studentmarks.entity.StudentMark;
import com.example.studentmarks.service.MarkService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/marks")
@CrossOrigin
public class MarkController {
    private final MarkService service;
    public MarkController(MarkService service) { this.service = service; }

    @PostMapping
    public ResponseEntity<StudentMarkDTO> add(@Valid @RequestBody StudentMarkDTO dto) {
        StudentMark saved = service.add(toEntity(dto));
        return ResponseEntity.status(HttpStatus.CREATED).body(toDto(saved));
    }
    @GetMapping
    public List<StudentMarkDTO> getAll() { return service.getAll().stream().map(this::toDto).toList(); }
    @GetMapping("/{studentId}")
    public StudentMarkDTO getById(@PathVariable Integer studentId) { return toDto(service.getById(studentId)); }
    @PutMapping("/{studentId}")
    public StudentMarkDTO update(@PathVariable Integer studentId, @Valid @RequestBody StudentMarkDTO dto) {
        return toDto(service.update(studentId, toEntity(dto)));
    }
    @DeleteMapping("/{studentId}")
    public ResponseEntity<Void> delete(@PathVariable Integer studentId) {
        service.delete(studentId);
        return ResponseEntity.noContent().build();
    }
    @GetMapping("/reports/threshold")
    public List<StudentMarkDTO> threshold(@RequestParam Integer minMarks) {
        return service.byThreshold(minMarks).stream().map(this::toDto).toList();
    }
    @GetMapping("/reports/subject")
    public List<StudentMarkDTO> subject(@RequestParam String subject) {
        return service.bySubject(subject).stream().map(this::toDto).toList();
    }
    @GetMapping("/reports/top")
    public List<StudentMarkDTO> top(@RequestParam Integer limit) {
        return service.topScorers(limit).stream().map(this::toDto).toList();
    }
    private StudentMark toEntity(StudentMarkDTO dto) {
        StudentMark mark = new StudentMark();
        mark.setStudentName(dto.studentName());
        mark.setSubject(dto.subject());
        mark.setMarks(dto.marks());
        mark.setExamDate(dto.examDate());
        return mark;
    }
    private StudentMarkDTO toDto(StudentMark mark) {
        return new StudentMarkDTO(mark.getStudentId(), mark.getStudentName(), mark.getSubject(), mark.getMarks(), mark.getExamDate());
    }
}
