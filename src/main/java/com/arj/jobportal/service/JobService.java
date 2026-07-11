// service/JobService.java
package com.arj.jobportal.service;

import com.arj.jobportal.model.Job;
import com.arj.jobportal.repository.JobRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class JobService {

    @Autowired
    private JobRepository jobRepository;

    public List<Job> getAllJobs() {
        return jobRepository.findAll();
    }

    public Job getJobById(Long id) {
        return jobRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Job not found."));
    }

    public List<Job> searchJobs(String title, String location, String category) {
        if (title != null)    return jobRepository.findByTitleContainingIgnoreCase(title);
        if (location != null) return jobRepository.findByLocationContainingIgnoreCase(location);
        if (category != null) return jobRepository.findByCategoryIgnoreCase(category);
        return jobRepository.findAll();
    }

    public Job createJob(Job job) {
        if (job.getTitle() == null || job.getTitle().isBlank())
            throw new RuntimeException("Job title is required.");
        if (job.getCompany() == null || job.getCompany().isBlank())
            throw new RuntimeException("Company name is required.");
        job.setPostedAt(LocalDateTime.now());
        job.setActive(true);
        return jobRepository.save(job);
    }

    public Job updateJob(Long id, Job updatedJob) {
        Job existing = jobRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Job not found."));

        if (updatedJob.getTitle() != null)       existing.setTitle(updatedJob.getTitle());
        if (updatedJob.getCompany() != null)     existing.setCompany(updatedJob.getCompany());
        if (updatedJob.getLocation() != null)    existing.setLocation(updatedJob.getLocation());
        if (updatedJob.getDescription() != null) existing.setDescription(updatedJob.getDescription());
        if (updatedJob.getCategory() != null)    existing.setCategory(updatedJob.getCategory());
        if (updatedJob.getSalary() != null)      existing.setSalary(updatedJob.getSalary());
        if (updatedJob.getJobType() != null)     existing.setJobType(updatedJob.getJobType());

        return jobRepository.save(existing);
    }

    public Job toggleStatus(Long id) {
        Job job = jobRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Job not found."));
        job.setActive(!job.isActive());
        return jobRepository.save(job);
    }

    public void deleteJob(Long id) {
        if (jobRepository.findById(id).isEmpty())
            throw new RuntimeException("Job not found.");
        jobRepository.deleteById(id);
    }
}