package com.university.system.controller;

import com.university.system.entity.StudyPlan;
import org.springframework.http.ResponseEntity;
import com.university.system.service.StudyPlanService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/study-plans")
public class StudyPlanController {

    @Autowired
    private StudyPlanService service;


    @PostMapping
    public StudyPlan add(@RequestBody StudyPlan plan) {
        return service.addCourseToPlan(plan);
    }

    @PutMapping("/{id}")
    public StudyPlan update(@PathVariable Long id, @RequestBody StudyPlan studyPlan) {
        return service.update(id,studyPlan );
    }

    @GetMapping
    public List<StudyPlan> getAllStudyPlans() {
        return service.getAllStudyPlans();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }

}
