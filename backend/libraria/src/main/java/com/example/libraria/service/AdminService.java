package com.example.libraria.service;

import java.sql.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.example.libraria.dto.AdminLendRequestDto;
import com.example.libraria.model.Auth;
import com.example.libraria.model.Book;
import com.example.libraria.model.Lend;
import com.example.libraria.model.User;
import com.example.libraria.repo.AdminBookRepo;
import com.example.libraria.repo.AdminLendRepo;
import com.example.libraria.repo.AdminUserRepo;

import jakarta.transaction.Transactional;

@Service
@Transactional
public class AdminService {

    @Autowired
    private AdminUserRepo adminUserRepo;

    @Autowired
    private AdminBookRepo adminBookRepo;

    @Autowired
    private AdminLendRepo adminLendRepo;

    @Autowired
    private AuthenticationManager authManager;

    @Autowired
    private JWTService jwtService;

    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder(12);

    public String verifyAdmin(Auth auth) {
        Authentication authentication =
            authManager.authenticate(new UsernamePasswordAuthenticationToken(auth.getEmail(), auth.getPassword()));

        if (!authentication.isAuthenticated()) {
            return "Fail";
        }

        User user = adminUserRepo.findById(auth.getEmail())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid credentials"));

        String role = user.getRole();
        boolean isAdmin = role != null && ("ADMIN".equalsIgnoreCase(role) || "ROLE_ADMIN".equalsIgnoreCase(role));
        if (!isAdmin) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Admin access required");
        }

        return jwtService.generateToken(auth.getEmail(), role);
    }

    public Map<String, Object> getDashboardSummary() {
        Map<String, Object> payload = new HashMap<>();

        long totalUsers = adminUserRepo.countNonAdminUsers();
        long totalBooks = adminBookRepo.count();
        long totalLends = adminLendRepo.count();

        List<Map<String, Object>> recentUsers = adminUserRepo.findRecentNonAdmins(PageRequest.of(0, 5))
            .stream()
            .map(this::toUserSummary)
            .collect(Collectors.toList());

        List<Map<String, Object>> recentBooks = adminBookRepo.findTop5ByOrderByIsbnDesc()
            .stream()
            .map(this::toBookSummary)
            .collect(Collectors.toList());

        List<Map<String, Object>> recentLends = adminLendRepo.findRecentLends()
            .stream()
            .map(this::toLendSummary)
            .collect(Collectors.toList());

        List<Map<String, Object>> recentAdmins = adminUserRepo.findRecentAdmins(PageRequest.of(0, 5))
            .stream()
            .map(this::toAdminSummary)
            .collect(Collectors.toList());

        payload.put("totalUsers", totalUsers);
        payload.put("totalBooks", totalBooks);
        payload.put("totalLends", totalLends);
        payload.put("recentUsers", recentUsers);
        payload.put("recentBooks", recentBooks);
        payload.put("recentLends", recentLends);
        payload.put("recentAdmins", recentAdmins);

        return payload;
    }

    public Page<User> getUsers(int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "email"));
        return adminUserRepo.findAllNonAdmins(pageable);
    }

    public User createUser(User user) {
        user.setRole("ROLE_USER");
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return adminUserRepo.save(user);
    }

    public void deleteUser(String email) {
        adminUserRepo.deleteById(email);
    }

    public Page<Book> getBooks(int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "isbn"));
        return adminBookRepo.findAll(pageable);
    }

    public Book createBook(Book book) {
        if (book.getAvailable_copies() == null) {
            book.setAvailable_copies(book.getTotal_copies());
        }
        return adminBookRepo.save(book);
    }

    public void deleteBook(String isbn) {
        adminBookRepo.deleteById(isbn);
    }

    public Page<Lend> getLends(int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "lend_id"));
        return adminLendRepo.findAll(pageable);
    }

    public String createLend(AdminLendRequestDto lendRequest) {
        String status = lendRequest.getStatus() == null || lendRequest.getStatus().isBlank() ? "Pending" : lendRequest.getStatus();
        String title = lendRequest.getTitle() == null ? "" : lendRequest.getTitle();
        Date lendDate = Date.valueOf(lendRequest.getLendDate());
        Date dueDate = Date.valueOf(lendRequest.getDueDate());

        adminLendRepo.createLend(
            lendRequest.getUserEmail(),
            lendRequest.getIsbn(),
            lendDate,
            title,
            dueDate,
            status
        );

        return "Lend created";
    }

    public void markLendReturned(Integer lendId) {
        adminLendRepo.markAsReturned(lendId, new Date(System.currentTimeMillis()));
    }

    public Page<User> getAdmins(int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "email"));
        return adminUserRepo.findAllAdmins(pageable);
    }

    public User createAdmin(User user) {
        user.setRole("ROLE_ADMIN");
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return adminUserRepo.save(user);
    }

    public void deleteAdmin(String email) {
        adminUserRepo.deleteById(email);
    }

    public User getAdminProfile(String email) {
        User user = adminUserRepo.findById(email)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Admin not found"));

        String role = user.getRole();
        boolean isAdmin = role != null && ("ADMIN".equalsIgnoreCase(role) || "ROLE_ADMIN".equalsIgnoreCase(role));
        if (!isAdmin) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Admin access required");
        }

        return user;
    }

    private Map<String, Object> toUserSummary(User user) {
        Map<String, Object> row = new HashMap<>();
        row.put("id", user.getEmail());
        row.put("fullName", String.format("%s %s", safe(user.getFName()), safe(user.getLName())).trim());
        row.put("email", user.getEmail());
        row.put("joinedAt", "-");
        row.put("pendingLends", adminLendRepo.countByEmailAndStatusIgnoreCase(user.getEmail(), "Pending"));
        return row;
    }

    private Map<String, Object> toBookSummary(Book book) {
        Map<String, Object> row = new HashMap<>();
        row.put("isbn", book.getIsbn());
        row.put("title", book.getTitle());
        row.put("author", book.getAuthor());
        row.put("category", book.getCategory());
        row.put("totalCopies", book.getTotal_copies());
        return row;
    }

    private Map<String, Object> toLendSummary(Lend lend) {
        Map<String, Object> row = new HashMap<>();
        row.put("id", lend.getLend_id());
        row.put("userEmail", lend.getEmail());
        row.put("isbn", lend.getIsbn());
        row.put("lendDate", lend.getLend_date() == null ? null : lend.getLend_date().toString());
        row.put("status", lend.getStatus());
        return row;
    }

    private Map<String, Object> toAdminSummary(User admin) {
        Map<String, Object> row = new HashMap<>();
        row.put("id", admin.getEmail());
        row.put("fullName", String.format("%s %s", safe(admin.getFName()), safe(admin.getLName())).trim());
        row.put("email", admin.getEmail());
        row.put("joinedAt", "-");
        return row;
    }

    private String safe(String value) {
        return value == null ? "" : value;
    }
}
