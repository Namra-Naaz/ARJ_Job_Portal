// service/AdminService.java
package com.arj.jobportal.service;

import com.arj.jobportal.model.Admin;
import com.arj.jobportal.repository.AdminRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AdminService {

    @Autowired
    private AdminRepository adminRepository;

    public Admin login(String email, String password) {
        if (adminRepository.count() == 0
                && email.equals("admin@arj.com")
                && password.equals("admin123")) {
            Admin admin = new Admin();
            admin.setName("Super Admin");
            admin.setEmail("admin@arj.com");
            admin.setPassword("admin123");
            adminRepository.save(admin);
        }

        Admin admin = adminRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Invalid admin credentials."));

        if (!admin.getPassword().equals(password))
            throw new RuntimeException("Invalid admin credentials.");

        return admin;
    }
}