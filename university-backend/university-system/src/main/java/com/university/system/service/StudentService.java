package com.university.system.service;

import org.springframework.beans.factory.annotation.Autowired;
import com.university.system.entity.Program;
import com.university.system.entity.Student;
import com.university.system.repository.ProgramRepository;
import com.university.system.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private ProgramRepository programRepository;

    public Student create(Student student) {
        Long programId = student.getProgram().getId();
        Program program = programRepository.findById(programId).get();
        student.setProgram(program);
        return studentRepository.save(student);
    }

    public List<Student> findAll() {
        return studentRepository.findAll();
    }

    public Student findById(Long id) {
        return studentRepository.findById(id).orElseThrow();
    }

    public Student update(Long id, Student updated) {
        Student existing = findById(id);
        existing.setUniversityId(updated.getUniversityId());
        existing.setName(updated.getName());
        existing.setCurrentYear(updated.getCurrentYear());
        existing.setCurrentSemester(updated.getCurrentSemester());
        existing.setProgram(programRepository.findById(updated.getProgram().getId()).orElseThrow());
        return studentRepository.save(existing);
    }
}
