package com.example.libraria.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.Map;

import com.example.libraria.dto.AdminLendRequestDto;
import com.example.libraria.model.Auth;
import com.example.libraria.model.Book;
import com.example.libraria.model.Lend;
import com.example.libraria.model.User;
import com.example.libraria.service.AdminService;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("api/v1/admin")
public class AdminController {

    @Autowired
    AdminService adminService;

    @GetMapping("/test") 
    public String testEndpoint(){
        return "Working";
    }

    @PostMapping("/login")
    public String login(@RequestBody Auth auth) {
        return adminService.verifyAdmin(auth);
    }

    @GetMapping("/dashboard")
    public Map<String, Object> dashboard() {
        return adminService.getDashboardSummary();
    }

    @GetMapping("/users")
    public Page<User> users(@RequestParam(defaultValue = "0") int page,
                            @RequestParam(defaultValue = "10") int size) {
        return adminService.getUsers(page, size);
    }

    @PostMapping("/users")
    public User addUser(@RequestBody User user) {
        return adminService.createUser(user);
    }

    @DeleteMapping("/users/{email}")
    public void deleteUser(@PathVariable String email) {
        adminService.deleteUser(email);
    }

    @GetMapping("/books")
    public Page<Book> books(@RequestParam(defaultValue = "0") int page,
                            @RequestParam(defaultValue = "10") int size) {
        return adminService.getBooks(page, size);
    }

    @PostMapping("/books")
    public Book addBook(@RequestBody Book book) {
        return adminService.createBook(book);
    }

    @DeleteMapping("/books/{isbn}")
    public void deleteBook(@PathVariable String isbn) {
        adminService.deleteBook(isbn);
    }

    @GetMapping("/lends")
    public Page<Lend> lends(@RequestParam(defaultValue = "0") int page,
                            @RequestParam(defaultValue = "10") int size) {
        return adminService.getLends(page, size);
    }

    @PostMapping("/lends")
    public String addLend(@RequestBody AdminLendRequestDto lendRequest) {
        return adminService.createLend(lendRequest);
    }

    @PutMapping("/lends/{lendId}/return")
    public void markLendReturned(@PathVariable Integer lendId) {
        adminService.markLendReturned(lendId);
    }

    @GetMapping("/admins")
    public Page<User> admins(@RequestParam(defaultValue = "0") int page,
                             @RequestParam(defaultValue = "10") int size) {
        return adminService.getAdmins(page, size);
    }

    @PostMapping("/admins")
    public User addAdmin(@RequestBody User user) {
        return adminService.createAdmin(user);
    }

    @DeleteMapping("/admins/{email}")
    public void deleteAdmin(@PathVariable String email) {
        adminService.deleteAdmin(email);
    }

    @GetMapping("/profile/{email}")
    public User profile(@PathVariable String email) {
        return adminService.getAdminProfile(email);
    }
}
