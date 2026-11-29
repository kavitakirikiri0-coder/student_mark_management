package com.example.studentmarks.service;

import com.example.studentmarks.entity.StudentMark;
import java.util.List;

public interface MarkService {
    StudentMark add(StudentMark mark);
    List<StudentMark> getAll();
    StudentMark getById(Integer id);
    StudentMark update(Integer id, StudentMark mark);
    void delete(Integer id);
    List<StudentMark> byThreshold(Integer minMarks);
    List<StudentMark> bySubject(String subject);
    List<StudentMark> topScorers(Integer limit);
}
