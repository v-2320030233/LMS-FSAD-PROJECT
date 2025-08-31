package com.lms.service;

import com.lms.model.Submission;
import com.lms.repository.SubmissionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class SubmissionService {
    private final SubmissionRepository submissionRepository;
    private final String UPLOAD_DIR = "uploads";

    public Submission createSubmission(Submission submission, MultipartFile file) throws IOException {
        String fileName = UUID.randomUUID().toString() + "_" + file.getOriginalFilename();
        Path uploadPath = Paths.get(UPLOAD_DIR);
        
        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }
        
        Path filePath = uploadPath.resolve(fileName);
        Files.copy(file.getInputStream(), filePath);
        
        submission.setFileName(file.getOriginalFilename());
        submission.setFilePath(filePath.toString());
        submission.setSubmittedAt(LocalDate.now());
        
        return submissionRepository.save(submission);
    }

    public List<Submission> getAssignmentSubmissions(Long assignmentId) {
        return submissionRepository.findByAssignmentId(assignmentId);
    }

    public void deleteSubmission(Long id) throws IOException {
        Submission submission = submissionRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Submission not found"));
            
        Path filePath = Paths.get(submission.getFilePath());
        Files.deleteIfExists(filePath);
        
        submissionRepository.deleteById(id);
    }
}