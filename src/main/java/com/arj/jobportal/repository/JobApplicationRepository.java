// repository/JobApplicationRepository.java
package com.arj.jobportal.repository;

import com.arj.jobportal.model.JobApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface JobApplicationRepository extends JpaRepository<JobApplication, Long> {
    List<JobApplication> findByUserId(Long userId);
    List<JobApplication> findByJobId(Long jobId);
    boolean existsByUserIdAndJobId(Long userId, Long jobId);
}