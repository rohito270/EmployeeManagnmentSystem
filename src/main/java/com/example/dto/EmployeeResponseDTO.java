
package com.example.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class EmployeeResponseDTO {

    private Long id;

    private String employeeCode;

    private String firstName;

    private String lastName;

    private String email;

    private String mobileNumber;

    private String gender;

    private LocalDate dateOfBirth;

    private String department;

    private String designation;

    private BigDecimal salary;

    private LocalDate joiningDate;

    private String address;

    private Boolean isActive;

    private LocalDateTime createdDate;

    private LocalDateTime updatedDate;
}
