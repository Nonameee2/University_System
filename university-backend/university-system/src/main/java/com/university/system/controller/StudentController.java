package com.university.system.controller;

import com.university.system.entity.Course;
import com.university.system.entity.Student;
import com.university.system.repository.StudentRepository;
import com.university.system.service.StudentService;
import com.university.system.service.StudyPlanService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/students")
public class StudentController {
    @Autowired
    private StudentService studentService;

    @Autowired
    private StudentRepository repository;

    @Autowired
    private StudyPlanService studyPlanService;

    @PostMapping
    public Student create(@RequestBody Student student) {
        return studentService.create(student);
    }

    @GetMapping
    public List<Student> all() {
        return studentService.findAll();
    }

    @GetMapping("/{id}")
    public Student one(@PathVariable Long id) {
        return studentService.findById(id);
    }

    @GetMapping("/{id}/courses")
    public List<Course> courses(@PathVariable Long id) {
        return studyPlanService.getCoursesForStudent(id);
    }

    @PutMapping("/{id}")
    public Student update(@PathVariable Long id, @RequestBody Student student) {
        return studentService.update(id, student);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        Student student = repository.findById(id).orElseThrow();
        try {
            repository.delete(student);
        } catch (DataIntegrityViolationException e) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "student is used by students or study plans"));
        }
        return ResponseEntity.noContent().build();   // 204, like the lecture
    }
}
