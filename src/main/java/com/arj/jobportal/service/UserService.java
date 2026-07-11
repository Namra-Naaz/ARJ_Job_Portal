// service/UserService.java
package com.arj.jobportal.service;

import com.arj.jobportal.model.User;
import com.arj.jobportal.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public User signup(User user) {
        if (userRepository.findByEmail(user.getEmail()).isPresent())
            throw new RuntimeException("Email already in use.");
        return userRepository.save(user);
    }

    public User login(String email, String password) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Invalid credentials."));
        if (!user.getPassword().equals(password))
            throw new RuntimeException("Invalid credentials.");
        return user;
    }

    public User updateUser(Long id, User updatedUser) {
        User existing = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found."));

        if (updatedUser.getName() != null)           existing.setName(updatedUser.getName());
        if (updatedUser.getCity() != null)           existing.setCity(updatedUser.getCity());
        if (updatedUser.getDateOfBirth() != null)    existing.setDateOfBirth(updatedUser.getDateOfBirth());
        if (updatedUser.getAreaOfInterest() != null) existing.setAreaOfInterest(updatedUser.getAreaOfInterest());
        if (updatedUser.getAgeGroup() != null)       existing.setAgeGroup(updatedUser.getAgeGroup());
        if (updatedUser.getPhoneNumber() != null)    existing.setPhoneNumber(updatedUser.getPhoneNumber());

        return userRepository.save(existing);
    }

    public User getUserById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found."));
    }
}