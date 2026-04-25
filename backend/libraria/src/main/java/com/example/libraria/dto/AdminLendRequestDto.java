package com.example.libraria.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AdminLendRequestDto {
    private String userEmail;
    private String isbn;
    private String title;
    private String lendDate;
    private String dueDate;
    private String status;
}
