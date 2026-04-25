package com.example.libraria.repo;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.example.libraria.model.User;

@Repository
public interface AdminUserRepo extends JpaRepository<User, String> {
    @Query("SELECT u FROM User u WHERE COALESCE(UPPER(u.role), 'USER') NOT IN ('ADMIN', 'ROLE_ADMIN')")
    Page<User> findAllNonAdmins(Pageable pageable);

    @Query("SELECT u FROM User u WHERE UPPER(u.role) IN ('ADMIN', 'ROLE_ADMIN')")
    Page<User> findAllAdmins(Pageable pageable);

    @Query("SELECT u FROM User u WHERE COALESCE(UPPER(u.role), 'USER') NOT IN ('ADMIN', 'ROLE_ADMIN') ORDER BY u.email DESC")
    List<User> findRecentNonAdmins(Pageable pageable);

    @Query("SELECT u FROM User u WHERE UPPER(u.role) IN ('ADMIN', 'ROLE_ADMIN') ORDER BY u.email DESC")
    List<User> findRecentAdmins(Pageable pageable);

    @Query("SELECT COUNT(u) FROM User u WHERE COALESCE(UPPER(u.role), 'USER') NOT IN ('ADMIN', 'ROLE_ADMIN')")
    long countNonAdminUsers();

    @Query("SELECT COUNT(u) FROM User u WHERE UPPER(u.role) IN ('ADMIN', 'ROLE_ADMIN')")
    long countAdminUsers();
}
