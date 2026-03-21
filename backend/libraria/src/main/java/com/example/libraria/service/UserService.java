package com.example.libraria.service;

import java.util.Optional;

import org.modelmapper.ModelMapper;
import org.modelmapper.TypeToken;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.libraria.dto.UserDto;
import com.example.libraria.model.Auth;
import com.example.libraria.model.User;
import com.example.libraria.repo.AuthRepo;
import com.example.libraria.repo.UserRepo;

import jakarta.transaction.Transactional;

@Service
@Transactional
public class UserService {

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private JWTService jwtService;

    @Autowired AuthRepo authRepo;

    private BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder(12);

    @Autowired 
    private ModelMapper modelMapper;

    @Autowired
    AuthenticationManager authManager;


    public UserDto getUser(String email){
       Optional<User> user = userRepo.findById(email);
       return modelMapper.map(user, new TypeToken<UserDto>(){

       }.getType());
    }
   
   public boolean validateLogin(String email, String password) {
        Optional<User> userOpt = userRepo.findById(email);
        
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            return passwordEncoder.matches(password, user.getPassword());
        }else{
         return false;
        }
    }
   public User register(User user) {
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        Auth auth = new Auth();
        auth.setEmail(user.getEmail());
        auth.setPassword(passwordEncoder.encode(user.getPassword()));

        authRepo.save(auth);
        return userRepo.save(user);
   }
   public String verify(Auth auth) {
        Authentication authentication = 
            authManager.authenticate(new UsernamePasswordAuthenticationToken(auth.getEmail(),auth.getPassword()));
        
        if (authentication.isAuthenticated()) {
            return jwtService.generateToken(auth.getEmail());
        }

        return "Fail";
   }

}
