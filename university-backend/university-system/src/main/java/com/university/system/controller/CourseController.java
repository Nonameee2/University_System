package com.university.system.controller;

import com.fasterxml.jackson.databind.JsonNode;
import com.university.system.entity.Course;
import com.university.system.entity.Program;
import com.university.system.repository.CourseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/courses")
public class CourseController {

    @Autowired
    private CourseRepository repository;

    @PostMapping
    public Course create(@RequestBody Course course) {
        return repository.save(course);
    }

    @GetMapping
    public List<Course> all() {
        return repository.findAll();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        Course course = repository.findById(id).orElseThrow();
        try {
            repository.delete(course);
        } catch (DataIntegrityViolationException e) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("error", "course is used by students or study plans"));
        }
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/{id}")
    public Course update(@PathVariable Long id, @RequestBody Course updated) {
        Course existing = repository.findById(id).orElseThrow();
        existing.setCode(updated.getCode());
        existing.setName(updated.getName());
        existing.setCreditHours(updated.getCreditHours());
        return repository.save(existing);
    }

    @PatchMapping("/{id}")
    public Course patch(@PathVariable Long id, @RequestBody JsonNode updates) {
        Course existing = repository.findById(id).orElseThrow();
        if (updates.has("code"))        existing.setCode(updates.get("code").asText());
        if (updates.has("name"))        existing.setName(updates.get("name").asText());
        if (updates.has("creditHours")) existing.setCreditHours(updates.get("creditHours").asInt());
        return repository.save(existing);
    }
}
