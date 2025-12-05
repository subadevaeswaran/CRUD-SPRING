package com.practise.crud.Controller;


import com.practise.crud.exception.UserNotFoundException;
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
        return user.findById(id). orElseThrow(() -> new UserNotFoundException("User not found with id: " + id));
    }

    @GetMapping("/users")
    List<User> getAllUsers(){
        return user.findAll();
    }

    @PutMapping("/user/{id}")
    User updateUser(@RequestBody User updateUser , @PathVariable Long id)
        {
            return user.findById(id).map(users -> {
                users.setName(updateUser.getName());
                users.setUsername(updateUser.getUsername());
                users.setEmail(updateUser.getEmail());
                return user.save(users);
            }).orElseThrow(() -> new UserNotFoundException("User not found with id: " + id));
        }

        @DeleteMapping("/user/{id}")
        String deleteUser(@PathVariable Long id){
        if(!user.existsById(id)){
            throw new UserNotFoundException("User not found with id: " + id);
        } else {
            user.deleteById(id);
            return "User Deleted Successfully";
        }
        }

}
