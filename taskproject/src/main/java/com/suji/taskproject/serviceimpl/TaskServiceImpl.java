package com.suji.taskproject.serviceimpl;

import com.suji.taskproject.entity.Task;
import com.suji.taskproject.entity.Users;
import com.suji.taskproject.repository.TaskRepository;
import com.suji.taskproject.repository.UserRepository;
import com.suji.taskproject.service.TaskService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TaskServiceImpl implements TaskService {

    @Autowired
    private TaskRepository taskRepository;

    @Autowired
    private UserRepository userRepository;

    @Override
    public String createTask(Long userId, Task task) {

        Users user = userRepository.findById(userId).orElse(null);

        if (user == null) {
            return "User Not Found";
        }

        task.setUser(user);

        taskRepository.save(task);

        return "Task Created Successfully";
    }


    @Override
    public List<Task> getTasksByUserId(Long userId) {

        return taskRepository.findByUserId(userId);
    }

    @Override
    public String updateTask(Long taskId, Task task) {

        Task existingTask =
                taskRepository.findById(taskId).orElse(null);

        if (existingTask == null) {
            return "Task Not Found";
        }

        existingTask.setTitle(task.getTitle());
        existingTask.setDescription(task.getDescription());
        existingTask.setStatus(task.getStatus());

        taskRepository.save(existingTask);

        return "Task Updated Successfully";
    }

    @Override
    public String deleteTask(Long taskId) {

        Task task =
                taskRepository.findById(taskId).orElse(null);

        if(task == null){
            return "Task Not Found";
        }

        taskRepository.delete(task);

        return "Task Deleted Successfully";
    }
}