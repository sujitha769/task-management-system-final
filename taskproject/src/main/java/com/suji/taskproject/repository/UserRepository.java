package com.suji.taskproject.repository;

import com.suji.taskproject.entity.Users;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<Users, Long> {// here Long primary key datatype in Users table

    Users findByEmail(String email);

}