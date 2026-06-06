package com.suji.taskproject.service;

import com.suji.taskproject.entity.Task;

import java.util.List;

public interface TaskService {

    String createTask(Long userId, Task task);
    List<Task> getTasksByUserId(Long userId);
    String updateTask(Long taskId, Task task);
    String deleteTask(Long taskId);
}