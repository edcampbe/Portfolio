package com.portfolio.resume;

import jakarta.persistence.*;
import java.util.List;

@Entity
@Table(name = "experience")
class Experience {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String role;
    private String company;
    private String period;
    private String location;
    private int displayOrder;

    @ElementCollection
    @CollectionTable(name = "experience_bullets", joinColumns = @JoinColumn(name = "experience_id"))
    @Column(name = "bullet")
    private List<String> bullets;

    public Long getId()              { return id; }
    public String getRole()          { return role; }
    public String getCompany()       { return company; }
    public String getPeriod()        { return period; }
    public String getLocation()      { return location; }
    public int getDisplayOrder()     { return displayOrder; }
    public List<String> getBullets() { return bullets; }
    public void setRole(String v)          { this.role = v; }
    public void setCompany(String v)       { this.company = v; }
    public void setPeriod(String v)        { this.period = v; }
    public void setLocation(String v)      { this.location = v; }
    public void setDisplayOrder(int v)     { this.displayOrder = v; }
    public void setBullets(List<String> v) { this.bullets = v; }
}

@Entity
@Table(name = "education")
class Education {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String institution;
    private String degree;
    private String year;
    private int displayOrder;

    public Long getId()            { return id; }
    public String getInstitution() { return institution; }
    public String getDegree()      { return degree; }
    public String getYear()        { return year; }
    public int getDisplayOrder()   { return displayOrder; }
}

@Entity
@Table(name = "certification")
class Certification {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String status;
    private int displayOrder;

    public Long getId()          { return id; }
    public String getName()      { return name; }
    public String getStatus()    { return status; }
    public int getDisplayOrder() { return displayOrder; }
    public void setStatus(String v) { this.status = v; }
}
