package com.portfolio.resume;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("")
@CrossOrigin(origins = "*")
public class ResumeController {

    private final ExperienceRepository experienceRepo;
    private final EducationRepository educationRepo;
    private final CertificationRepository certRepo;

    public ResumeController(ExperienceRepository e, EducationRepository ed, CertificationRepository c) {
        this.experienceRepo = e;
        this.educationRepo  = ed;
        this.certRepo       = c;
    }

    @GetMapping
    public ResponseEntity<ResumeResponse> getResume() {
        return ResponseEntity.ok(new ResumeResponse(
            experienceRepo.findAllByOrderByDisplayOrderAsc(),
            educationRepo.findAllByOrderByDisplayOrderAsc(),
            certRepo.findAllByOrderByDisplayOrderAsc()
        ));
    }

    @PutMapping("/certifications/{id}")
    public ResponseEntity<Certification> updateCert(@PathVariable Long id, @RequestBody Certification body) {
        return certRepo.findById(id).map(cert -> {
            cert.setStatus(body.getStatus());
            return ResponseEntity.ok(certRepo.save(cert));
        }).orElse(ResponseEntity.notFound().build());
    }
}

record ResumeResponse(
    List<Experience> experience,
    List<Education> education,
    List<Certification> certifications
) {}
