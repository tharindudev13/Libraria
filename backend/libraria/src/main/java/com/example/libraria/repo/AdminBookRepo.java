package com.example.libraria.repo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.libraria.model.Book;

@Repository
public interface AdminBookRepo extends JpaRepository<Book, String> {
    List<Book> findTop5ByOrderByIsbnDesc();
}
