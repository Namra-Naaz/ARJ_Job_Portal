// controller/AuthController.java
package com.arj.jobportal.controller;

import com.arj.jobportal.model.Admin;
import com.arj.jobportal.model.User;
import com.arj.jobportal.service.AdminService;
import com.arj.jobportal.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserService userService;

    @Autowired
    private AdminService adminService;

    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody User user) {
        try {
            return ResponseEntity.ok(userService.signup(user));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("message", e.getMessage()));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        try {
            User user = userService.login(
                    credentials.get("email"),
                    credentials.get("password")
            );
            Map<String, Object> response = new HashMap<>();
            response.put("id",             user.getId());
            response.put("name",           user.getName());
            response.put("email",          user.getEmail());
            response.put("role",           "USER");
            response.put("city",           user.getCity());
            response.put("dateOfBirth",    user.getDateOfBirth());
            response.put("areaOfInterest", user.getAreaOfInterest());
            response.put("ageGroup",       user.getAgeGroup());
            response.put("phoneNumber",    user.getPhoneNumber());
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("message", e.getMessage()));
        }
    }

    @PutMapping("/user/{id}")
    public ResponseEntity<?> updateUser(@PathVariable Long id,
                                        @RequestBody User updatedUser) {
        try {
            return ResponseEntity.ok(userService.updateUser(id, updatedUser));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("message", e.getMessage()));
        }
    }

    @PostMapping("/admin/login")
    public ResponseEntity<?> adminLogin(@RequestBody Map<String, String> credentials) {
        try {
            Admin admin = adminService.login(
                    credentials.get("email"),
                    credentials.get("password")
            );
            Map<String, Object> response = new HashMap<>();
            response.put("id",    admin.getId());
            response.put("name",  admin.getName());
            response.put("email", admin.getEmail());
            response.put("role",  "ADMIN");
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("message", e.getMessage()));
        }
    }
}