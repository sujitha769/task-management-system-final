package com.suji.taskproject.controller;

import com.suji.taskproject.entity.Task;
import com.suji.taskproject.service.TaskService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    @Autowired
    private TaskService taskService;

    @PostMapping("/user/{userId}")
    public String createTask(
            @PathVariable Long userId,
            @RequestBody Task task) {

        return taskService.createTask(userId, task);
    }

    @GetMapping("/user/{userId}")
    public List<Task> getTasksByUserId(
            @PathVariable Long userId) {

        return taskService.getTasksByUserId(userId);
    }

    @PutMapping("/{taskId}")
    public String updateTask(
            @PathVariable Long taskId,
            @RequestBody Task task) {

        return taskService.updateTask(taskId, task);
    }

    @DeleteMapping("/{taskId}")
    public String deleteTask(
            @PathVariable Long taskId){

        return taskService.deleteTask(taskId);
    }
}