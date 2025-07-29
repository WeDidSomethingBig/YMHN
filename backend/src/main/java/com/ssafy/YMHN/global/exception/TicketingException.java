package com.ssafy.YMHN.global.exception;

public class TicketingException extends BaseException {
    
    public TicketingException(ErrorCode errorCode) {
        super(errorCode);
    }
    
    public TicketingException(ErrorCode errorCode, String message) {
        super(errorCode, message);
    }
    
    public TicketingException(ErrorCode errorCode, Throwable cause) {
        super(errorCode, cause);
    }
} 