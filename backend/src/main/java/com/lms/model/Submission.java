package com.lms.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Data
@Entity
@Table(name = "submissions")
public class Submission {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String fileName;
    private String filePath;
    private LocalDate submittedAt;
    private String notes;
    
    @ManyToOne
    @JoinColumn(name = "assignment_id")
    private Assignment assignment;
}