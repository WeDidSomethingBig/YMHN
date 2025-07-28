package com.ssafy.YMHN.domain.health.controller;

import com.ssafy.YMHN.global.common.ApiResponse;
import com.ssafy.YMHN.global.exception.ErrorCode;
import com.ssafy.YMHN.global.exception.TicketingException;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/test")
public class TestController {

    /**
     * 성공 응답 테스트 - 자동 래핑
     */
    @GetMapping("/success")
    public Map<String, String> testSuccess() {
        Map<String, String> result = new HashMap<>();
        result.put("message", "테스트 성공");
        result.put("data", "자동 래핑 테스트");
        return result;
    }

    /**
     * 수동 ApiResponse 사용 테스트
     */
    @GetMapping("/manual-response")
    public ApiResponse<Map<String, String>> testManualResponse() {
        Map<String, String> result = new HashMap<>();
        result.put("message", "수동 응답 테스트");
        result.put("data", "ApiResponse 직접 사용");
        
        return ApiResponse.success("수동 응답이 성공했습니다.", result);
    }

    /**
     * 예외 발생 테스트
     */
    @GetMapping("/exception")
    public void testException() {
        throw new TicketingException(ErrorCode.TICKET_NOT_FOUND, "테스트용 예외 발생");
    }

    /**
     * null 반환 테스트
     */
    @GetMapping("/null")
    public Object testNull() {
        return null;
    }
} 