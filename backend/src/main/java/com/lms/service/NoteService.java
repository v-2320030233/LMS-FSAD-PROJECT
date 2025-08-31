package com.lms.service;

import com.lms.model.Note;
import com.lms.repository.NoteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class NoteService {
    private final NoteRepository noteRepository;

    public Note createNote(Note note) {
        note.setCreatedAt(LocalDateTime.now());
        note.setLastModified(LocalDateTime.now());
        return noteRepository.save(note);
    }

    public List<Note> getUserNotes(Long userId) {
        return noteRepository.findByUserIdOrderByLastModifiedDesc(userId);
    }

    public Note updateNote(Long id, Note note) {
        Note existing = noteRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Note not found"));
        existing.setTitle(note.getTitle());
        existing.setContent(note.getContent());
        existing.setLastModified(LocalDateTime.now());
        return noteRepository.save(existing);
    }

    public void deleteNote(Long id) {
        noteRepository.deleteById(id);
    }
}