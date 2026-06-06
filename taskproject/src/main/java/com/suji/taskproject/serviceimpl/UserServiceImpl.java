package com.suji.taskproject.serviceimpl;

import com.suji.taskproject.entity.Users;
import com.suji.taskproject.repository.UserRepository;
import com.suji.taskproject.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public String registerUser(Users user) {

        String encodedPassword =
                passwordEncoder.encode(user.getPassword());

        user.setPassword(encodedPassword);

        userRepository.save(user);

        return "User Registered Successfully";
    }

    @Override
    public Users loginUser(String email, String password) {

        Users user = userRepository.findByEmail(email);

        if (user == null) {
            return null;
        }

        if (passwordEncoder.matches(
                password,
                user.getPassword()
        )) {
            return user;
        }

        return null;
    }
}