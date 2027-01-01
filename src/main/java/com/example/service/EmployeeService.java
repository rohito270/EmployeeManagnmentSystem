
package com.example.service;

import java.util.List;

import com.example.dto.EmployeeRequestDTO;
import com.example.dto.EmployeeResponseDTO;

public interface EmployeeService {

    EmployeeResponseDTO createEmployee(EmployeeRequestDTO requestDTO);

    List<EmployeeResponseDTO> getAllEmployees();

    EmployeeResponseDTO getEmployeeById(Long id);

    EmployeeResponseDTO updateEmployee(Long id, EmployeeRequestDTO requestDTO);

    void deleteEmployee(Long id);

    List<EmployeeResponseDTO> searchEmployees(String keyword);

    EmployeeResponseDTO updateEmployeeStatus(Long id, Boolean isActive);
}
