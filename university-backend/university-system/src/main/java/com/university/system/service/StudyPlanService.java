package com.university.system.service;

import com.university.system.entity.Course;
import com.university.system.entity.Student;
import com.university.system.entity.StudyPlan;
import com.university.system.repository.CourseRepository;
import com.university.system.repository.ProgramRepository;
import com.university.system.repository.StudyPlanRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StudyPlanService {
    @Autowired
    private StudyPlanRepository studyPlanRepository;

    @Autowired
    private ProgramRepository programRepository;

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private StudentService studentService;

    public StudyPlan addCourseToPlan(StudyPlan plan) {
        plan.setProgram(programRepository.findById(plan.getProgram().getId()).orElseThrow());
        plan.setCourse(courseRepository.findById(plan.getCourse().getId()).orElseThrow());
        return studyPlanRepository.save(plan);
    }

    public List<Course> getCoursesForStudent(Long studentId) {
        Student s = studentService.findById(studentId);
        return studyPlanRepository.findByProgramIdAndYearNumberAndSemesterNumber(s.getProgram().getId(), s.getCurrentYear(), s.getCurrentSemester()).stream().map(StudyPlan::getCourse).toList();
    }

    public List<StudyPlan> getAllStudyPlans() {
        return studyPlanRepository.findAll();
    }

    public Optional<StudyPlan> findById(Long Id) {
        return studyPlanRepository.findById(Id);
    }

    public StudyPlan update(Long Id, StudyPlan updated) {
        StudyPlan existing = findById(Id).orElseThrow();
        existing.setYearNumber(updated.getYearNumber());
        existing.setSemesterNumber(updated.getSemesterNumber());
        existing.setCourse(courseRepository.findById(updated.getCourse().getId()).orElseThrow());
        existing.setProgram(programRepository.findById(updated.getProgram().getId()).orElseThrow());
        return studyPlanRepository.save(existing);
    }

    public void delete(Long id) {
        StudyPlan existing = findById(id).orElseThrow();
        studyPlanRepository.delete(existing);
    }

}
