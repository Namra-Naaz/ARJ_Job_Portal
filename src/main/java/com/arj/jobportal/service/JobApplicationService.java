// service/JobApplicationService.java
package com.arj.jobportal.service;

import com.arj.jobportal.model.Job;
import com.arj.jobportal.model.JobApplication;
import com.arj.jobportal.model.User;
import com.arj.jobportal.repository.JobApplicationRepository;
import com.arj.jobportal.repository.JobRepository;
import com.arj.jobportal.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Service
public class JobApplicationService {

    @Autowired
    private JobApplicationRepository applicationRepository;

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private UserRepository userRepository;

    public JobApplication apply(Map<String, Object> body) {
        Long userId = Long.valueOf(body.get("userId").toString());
        Long jobId  = Long.valueOf(body.get("jobId").toString());

        if (applicationRepository.existsByUserIdAndJobId(userId, jobId))
            throw new RuntimeException("Already applied for this job.");

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found."));
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found."));

        JobApplication application = new JobApplication();
        application.setUser(user);
        application.setJob(job);
        application.setStatus("APPLIED");
        application.setCoverLetter(body.getOrDefault("coverLetter", "").toString());
        application.setResumeUrl(body.getOrDefault("resumeUrl", "").toString());
        application.setAppliedAt(LocalDateTime.now());

        return applicationRepository.save(application);
    }

    public List<JobApplication> getByUser(Long userId) {
        return applicationRepository.findByUserId(userId);
    }

    public List<JobApplication> getByJob(Long jobId) {
        return applicationRepository.findByJobId(jobId);
    }

    public JobApplication updateStatus(Long id, String status) {
        JobApplication app = applicationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Application not found."));
        app.setStatus(status);
        return applicationRepository.save(app);
    }

    public void delete(Long id) {
        if (applicationRepository.findById(id).isEmpty())
            throw new RuntimeException("Application not found.");
        applicationRepository.deleteById(id);
    }
}