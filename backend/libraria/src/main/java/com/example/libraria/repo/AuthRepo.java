package com.example.libraria.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.libraria.model.Auth;

@Repository
public interface AuthRepo extends JpaRepository<Auth, String>{

}
