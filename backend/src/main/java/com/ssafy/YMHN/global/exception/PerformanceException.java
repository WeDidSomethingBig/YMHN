package com.ssafy.YMHN.global.exception;

public class PerformanceException extends BaseException {
    
    public PerformanceException(ErrorCode errorCode) {
        super(errorCode);
    }
    
    public PerformanceException(ErrorCode errorCode, String message) {
        super(errorCode, message);
    }
    
    public PerformanceException(ErrorCode errorCode, Throwable cause) {
        super(errorCode, cause);
    }
} 