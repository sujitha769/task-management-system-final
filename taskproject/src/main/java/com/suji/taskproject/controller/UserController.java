package com.suji.taskproject.controller;

import com.suji.taskproject.dto.LoginResponse;
import com.suji.taskproject.entity.Users;
import com.suji.taskproject.security.JwtUtil;
import com.suji.taskproject.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    private UserService userService;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/register")
    public String registerUser(
            @RequestBody Users user) {

        return userService.registerUser(user);
    }

    @PostMapping("/login")
    public LoginResponse loginUser(
            @RequestBody Users user) {

        Users loggedInUser =
                userService.loginUser(
                        user.getEmail(),
                        user.getPassword()
                );

        if (loggedInUser == null) {
            throw new RuntimeException(
                    "Invalid Credentials"
            );
        }

        String token =
                jwtUtil.generateToken(
                        loggedInUser.getEmail()
                );

        System.out.println("TOKEN = " + token);

        return new LoginResponse(
                token,
                loggedInUser.getId(),
                loggedInUser.getName(),
                loggedInUser.getEmail()
        );
    }
}