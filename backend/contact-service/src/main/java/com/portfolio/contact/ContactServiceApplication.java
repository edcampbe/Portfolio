package com.portfolio.contact;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@SpringBootApplication
public class ContactServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(ContactServiceApplication.class, args);
    }
}

@Entity
@Table(name = "contact_submissions")
class ContactSubmission {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String email;
    @Column(columnDefinition = "TEXT")
    private String message;
    private LocalDateTime createdAt = LocalDateTime.now();
    private boolean read = false;

    public Long getId()            { return id; }
    public String getName()        { return name; }
    public String getEmail()       { return email; }
    public String getMessage()     { return message; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public boolean isRead()        { return read; }
    public void setRead(boolean v) { this.read = v; }
}

interface ContactRepository extends JpaRepository<ContactSubmission, Long> {
    List<ContactSubmission> findAllByOrderByCreatedAtDesc();
}

@RestController
@RequestMapping("")
@CrossOrigin(origins = "*")
class ContactController {
    private final ContactRepository repo;
    ContactController(ContactRepository repo) { this.repo = repo; }

    @PostMapping
    public ResponseEntity<String> submit(@RequestBody ContactSubmission submission) {
        if (submission.getName() == null || submission.getEmail() == null || submission.getMessage() == null) {
            return ResponseEntity.badRequest().body("{\"error\":\"name, email, and message are required\"}");
        }
        repo.save(submission);
        return ResponseEntity.ok("{\"message\":\"Submission received\"}");
    }

    @GetMapping("/submissions")
    public List<ContactSubmission> listSubmissions() {
        return repo.findAllByOrderByCreatedAtDesc();
    }

    @PutMapping("/submissions/{id}/read")
    public ResponseEntity<ContactSubmission> markRead(@PathVariable Long id) {
        return repo.findById(id).map(s -> {
            s.setRead(true);
            return ResponseEntity.ok(repo.save(s));
        }).orElse(ResponseEntity.notFound().build());
    }
}
