package com.portfolio.skills;

import jakarta.persistence.*;
import java.util.List;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@SpringBootApplication
public class SkillsServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(SkillsServiceApplication.class, args);
    }
}

@Entity
@Table(name = "skills")
class Skill {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String category;
    private int level;

    public Long getId()       { return id; }
    public String getName()   { return name; }
    public String getCategory() { return category; }
    public int getLevel()     { return level; }
    public void setName(String v)     { this.name = v; }
    public void setCategory(String v) { this.category = v; }
    public void setLevel(int v)       { this.level = v; }
}

interface SkillRepository extends JpaRepository<Skill, Long> {
    List<Skill> findAllByOrderByCategoryAscLevelDesc();
}

@RestController
@RequestMapping("")
@CrossOrigin(origins = "*")
class SkillController {
    private final SkillRepository repo;
    SkillController(SkillRepository repo) { this.repo = repo; }

    @GetMapping
    public List<Skill> list() { return repo.findAllByOrderByCategoryAscLevelDesc(); }

    @PostMapping
    public Skill create(@RequestBody Skill s) { return repo.save(s); }

    @PutMapping("/{id}")
    public ResponseEntity<Skill> update(@PathVariable Long id, @RequestBody Skill body) {
        return repo.findById(id).map(s -> {
            s.setName(body.getName());
            s.setCategory(body.getCategory());
            s.setLevel(body.getLevel());
            return ResponseEntity.ok(repo.save(s));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
