package com.suji.taskproject.service;

import com.suji.taskproject.entity.Users;

public interface UserService {

    String registerUser(Users user);

    Users loginUser(String email, String password);
}