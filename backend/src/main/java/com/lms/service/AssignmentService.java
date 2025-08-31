package com.lms.service;

import com.lms.model.Assignment;
import com.lms.repository.AssignmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AssignmentService {
    private final AssignmentRepository assignmentRepository;

    public Assignment createAssignment(Assignment assignment) {
        return assignmentRepository.save(assignment);
    }

    public List<Assignment> getUserAssignments(Long userId) {
        return assignmentRepository.findByUserId(userId);
    }

    public Assignment getAssignment(Long id) {
        return assignmentRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Assignment not found"));
    }

    public Assignment updateAssignment(Long id, Assignment assignment) {
        Assignment existing = getAssignment(id);
        existing.setTitle(assignment.getTitle());
        existing.setCourse(assignment.getCourse());
        existing.setDescription(assignment.getDescription());
        existing.setDueDate(assignment.getDueDate());
        existing.setStatus(assignment.getStatus());
        return assignmentRepository.save(existing);
    }

    public void deleteAssignment(Long id) {
        assignmentRepository.deleteById(id);
    }
}