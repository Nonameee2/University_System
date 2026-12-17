package com.university.system.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "study_plans")
@Getter
@Setter
public class StudyPlan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "program_id")
    private Program program;

    @Column(name = "year_number")
    private int yearNumber;

    @Column(name = "semester_number")
    private int semesterNumber;

    @ManyToOne
    @JoinColumn(name = "course_id")
    private Course course;

}