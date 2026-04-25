package com.example.libraria.repo;

import java.sql.Date;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.example.libraria.model.Lend;

@Repository
public interface AdminLendRepo extends JpaRepository<Lend, Integer> {

    @Query(value = "SELECT * FROM Lend ORDER BY lend_id DESC LIMIT 5", nativeQuery = true)
    List<Lend> findRecentLends();

    long countByEmailAndStatusIgnoreCase(String email, String status);

    @Modifying
    @Query(value = "INSERT INTO Lend(isbn,lend_date,email,title,due_date,status) VALUES(?2,?3,?1,?4,?5,?6)", nativeQuery = true)
    void createLend(String email, String isbn, Date lendDate, String title, Date dueDate, String status);

    @Modifying
    @Query(value = "UPDATE Lend SET status = 'Returned', returned_date = ?2 WHERE lend_id = ?1", nativeQuery = true)
    void markAsReturned(Integer lendId, Date returnedDate);
}
