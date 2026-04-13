package com.example.libraria.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.libraria.dto.UserDto;
import com.example.libraria.model.Auth;
import com.example.libraria.model.User;
import com.example.libraria.service.UserService;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;



@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("api/v1/users")
public class UserController {

    @Autowired
    private UserService userService;

    @GetMapping("getuser/{email}")
    public UserDto getUser(@PathVariable String email){
        return userService.getUser(email);
    }

    
    @PostMapping("/test")
    public String testEndpoint() {
        return "User Controller is working!";
    }

    @GetMapping("/loginreq")
    public boolean loginReq(@RequestParam String id,@RequestParam String pwd) {
        return userService.validateLogin(id, pwd);
    }
    
    @PostMapping("/register")
    public User register(@RequestBody User user){
        return userService.register(user);
    }

    @PostMapping("/login")
    public String login(@RequestBody Auth auth) {
        return userService.verify(auth);
    }

}
