// repository/JobRepository.java
package com.arj.jobportal.repository;

import com.arj.jobportal.model.Job;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface JobRepository extends JpaRepository<Job, Long> {
    List<Job> findByTitleContainingIgnoreCase(String title);
    List<Job> findByLocationContainingIgnoreCase(String location);
    List<Job> findByCategoryIgnoreCase(String category);
    List<Job> findByActiveTrue();
}