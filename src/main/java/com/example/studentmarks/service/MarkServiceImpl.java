package com.example.studentmarks.service;

import com.example.studentmarks.entity.StudentMark;
import com.example.studentmarks.repository.MarkRepository;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional
public class MarkServiceImpl implements MarkService {
    private final MarkRepository repository;
    public MarkServiceImpl(MarkRepository repository) { this.repository = repository; }

    public StudentMark add(StudentMark mark) {
        mark.setStudentId(null);
        return repository.save(mark);
    }
    @Transactional(readOnly = true)
    public List<StudentMark> getAll() { return repository.findAll(); }
    @Transactional(readOnly = true)
    public StudentMark getById(Integer id) {
        return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Student mark not found with ID: " + id));
    }
    public StudentMark update(Integer id, StudentMark input) {
        StudentMark existing = getById(id);
        existing.setStudentName(input.getStudentName());
        existing.setSubject(input.getSubject());
        existing.setMarks(input.getMarks());
        existing.setExamDate(input.getExamDate());
        return repository.save(existing);
    }
    public void delete(Integer id) {
        StudentMark existing = getById(id);
        repository.delete(existing);
    }
    @Transactional(readOnly = true)
    public List<StudentMark> byThreshold(Integer minMarks) {
        if (minMarks < 0 || minMarks > 100) throw new IllegalArgumentException("minMarks must be between 0 and 100");
        return repository.findByMarksGreaterThanEqual(minMarks);
    }
    @Transactional(readOnly = true)
    public List<StudentMark> bySubject(String subject) {
        if (subject == null || subject.isBlank()) throw new IllegalArgumentException("Subject cannot be blank");
        return repository.findBySubjectIgnoreCase(subject.trim());
    }
    @Transactional(readOnly = true)
    public List<StudentMark> topScorers(Integer limit) {
        if (limit < 1 || limit > 100) throw new IllegalArgumentException("limit must be between 1 and 100");
        return repository.findAllByOrderByMarksDesc(PageRequest.of(0, limit));
    }
}
