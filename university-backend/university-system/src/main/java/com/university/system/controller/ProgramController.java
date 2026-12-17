package com.university.system.controller;

import com.university.system.entity.Program;
import com.university.system.repository.ProgramRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/programs")
public class ProgramController {

    @Autowired
    private ProgramRepository repository;

    @PostMapping
    public Program create(@RequestBody Program program) {
        return repository.save(program);
    }

    @GetMapping
    public List<Program> all() {
        return repository.findAll();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        Program program = repository.findById(id).orElseThrow();
        try {
            repository.delete(program);
        } catch (DataIntegrityViolationException e) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("error", "Program is used by students or study plans"));
        }
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/{id}")
    public Program update(@PathVariable Long id, @RequestBody Program updated) {
        Program existing = repository.findById(id).orElseThrow();
        existing.setName(updated.getName());
        return repository.save(existing);
    }
}
