package com.university.system.repository;

import com.university.system.entity.StudyPlan;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface StudyPlanRepository extends JpaRepository<StudyPlan, Long> {
    List<StudyPlan> findByProgramIdAndYearNumberAndSemesterNumber(Long programId, int yearNumber, int semester);
}
