package com.portfolio.projects;

import jakarta.persistence.*;
import java.util.List;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@SpringBootApplication
public class ProjectsServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(ProjectsServiceApplication.class, args);
    }
}

@Entity
@Table(name = "projects")
class Project {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    @Column(columnDefinition = "TEXT")
    private String description;
    @ElementCollection
    @CollectionTable(name = "project_stack", joinColumns = @JoinColumn(name = "project_id"))
    @Column(name = "tech")
    private List<String> stack;
    private String status;
    private String github;

    public Long getId()            { return id; }
    public String getName()        { return name; }
    public String getDescription() { return description; }
    public List<String> getStack() { return stack; }
    public String getStatus()      { return status; }
    public String getGithub()      { return github; }
    public void setName(String v)          { this.name = v; }
    public void setDescription(String v)   { this.description = v; }
    public void setStack(List<String> v)   { this.stack = v; }
    public void setStatus(String v)        { this.status = v; }
    public void setGithub(String v)        { this.github = v; }
}

interface ProjectRepository extends JpaRepository<Project, Long> {}

@RestController
@RequestMapping("")
@CrossOrigin(origins = "*")
class ProjectController {
    private final ProjectRepository repo;
    ProjectController(ProjectRepository repo) { this.repo = repo; }

    @GetMapping
    public List<Project> list() { return repo.findAll(); }

    @PostMapping
    public Project create(@RequestBody Project p) { return repo.save(p); }

    @PutMapping("/{id}")
    public ResponseEntity<Project> update(@PathVariable Long id, @RequestBody Project body) {
        return repo.findById(id).map(p -> {
            p.setName(body.getName());
            p.setDescription(body.getDescription());
            p.setStack(body.getStack());
            p.setStatus(body.getStatus());
            p.setGithub(body.getGithub());
            return ResponseEntity.ok(repo.save(p));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
