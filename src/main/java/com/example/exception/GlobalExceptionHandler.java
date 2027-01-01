
package com.example.exception;

import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.MissingServletRequestParameterException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

@RestControllerAdvice
public class GlobalExceptionHandler {

	private Map<String, Object> createResponse(HttpStatus status, String message) {

		Map<String, Object> response = new LinkedHashMap<>();

		response.put("timestamp", LocalDateTime.now());
		response.put("status", status.value());
		response.put("error", status.getReasonPhrase());
		response.put("message", message);

		return response;
	}

	@ExceptionHandler(MethodArgumentNotValidException.class)
	public ResponseEntity<Map<String, Object>> handleValidationException(MethodArgumentNotValidException exception) {

		Map<String, String> fieldErrors = exception.getBindingResult().getFieldErrors().stream()
				.collect(Collectors.toMap(error -> error.getField(), error -> error.getDefaultMessage(),
						(first, second) -> first, LinkedHashMap::new));

		Map<String, Object> response = createResponse(HttpStatus.BAD_REQUEST, "Please correct the validation errors");

		response.put("fieldErrors", fieldErrors);

		return ResponseEntity.badRequest().body(response);
	}

	@ExceptionHandler(DataIntegrityViolationException.class)
	public ResponseEntity<Map<String, Object>> handleDataIntegrityException(DataIntegrityViolationException exception) {

		return ResponseEntity.status(HttpStatus.CONFLICT).body(createResponse(HttpStatus.CONFLICT,
				"Employee record already exists or violates a database constraint"));
	}

	@ExceptionHandler(HttpMessageNotReadableException.class)
	public ResponseEntity<Map<String, Object>> handleInvalidRequestBody(HttpMessageNotReadableException exception) {

		return ResponseEntity.badRequest()
				.body(createResponse(HttpStatus.BAD_REQUEST, "Invalid request body or incorrect data format"));
	}

	@ExceptionHandler(MissingServletRequestParameterException.class)
	public ResponseEntity<Map<String, Object>> handleMissingParameter(
			MissingServletRequestParameterException exception) {

		return ResponseEntity.badRequest().body(createResponse(HttpStatus.BAD_REQUEST,
				"Required parameter is missing: " + exception.getParameterName()));
	}

	@ExceptionHandler(MethodArgumentTypeMismatchException.class)
	public ResponseEntity<Map<String, Object>> handleTypeMismatch(MethodArgumentTypeMismatchException exception) {

		return ResponseEntity.badRequest().body(
				createResponse(HttpStatus.BAD_REQUEST, "Invalid value provided for parameter: " + exception.getName()));
	}

	@ExceptionHandler(RuntimeException.class)
	public ResponseEntity<Map<String, Object>> handleRuntimeException(RuntimeException exception) {

		String message = exception.getMessage();

		if (message != null && message.startsWith("Employee not found")) {

			return ResponseEntity.status(HttpStatus.NOT_FOUND).body(createResponse(HttpStatus.NOT_FOUND, message));
		}

		if (message != null
				&& (message.equals("Email address already exists") || message.equals("Employee code already exists"))) {

			return ResponseEntity.status(HttpStatus.CONFLICT).body(createResponse(HttpStatus.CONFLICT, message));
		}

		return ResponseEntity.badRequest()
				.body(createResponse(HttpStatus.BAD_REQUEST, message != null ? message : "Invalid request"));
	}

	@ExceptionHandler(Exception.class)
	public ResponseEntity<Map<String, Object>> handleGeneralException(Exception exception) {

		return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(
				createResponse(HttpStatus.INTERNAL_SERVER_ERROR, "Something went wrong. Please try again later."));
	}
}
