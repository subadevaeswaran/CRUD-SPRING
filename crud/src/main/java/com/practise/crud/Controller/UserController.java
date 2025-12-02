package com.practise.crud.Controller;


import com.practise.crud.model.User;
import com.practise.crud.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin("*")
public class UserController {
    @Autowired
    private UserRepository user;


    @PostMapping("/user")
    User createUser(@RequestBody User userSave){
        User newUser = user.save(userSave);
        return newUser;
    }

    @GetMapping("/user/{id}")
    User getUser(@PathVariable Long id){
        return user.findById(id). orElseThrow(() -> new RuntimeException("User not found with id: " + id));
    }

    @GetMapping("/users")
    List<User> getAllUsers(){
        return user.findAll();
    }
}
