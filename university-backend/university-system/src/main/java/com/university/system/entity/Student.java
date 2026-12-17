package com.university.system.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "student")
@Getter
@Setter
public class Student {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "university_id")
    private String universityId;

    @Column(name = "student_name")
    private String name;

    @ManyToOne
    private Program program;

    private int currentYear;
    private int currentSemester;

}
