package com.ssafy.YMHN.domain.ticketing.controller;

import com.ssafy.YMHN.auth.CustomUserDetails;
import com.ssafy.YMHN.domain.ticketing.dto.RoundDetailResponseDto;
import com.ssafy.YMHN.domain.ticketing.dto.TicketingSearchResponseDto;
import com.ssafy.YMHN.domain.ticketing.service.TicketingService;
import com.ssafy.YMHN.global.exception.ErrorCode;
import com.ssafy.YMHN.global.exception.TicketingException;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.LocalDateTime;

@RestController
@RequestMapping("/ticketing")
@RequiredArgsConstructor
public class TicketingController {

    private final TicketingService ticketingService;

    @GetMapping
    public ResponseEntity<TicketingSearchResponseDto> searchTicketing(
            @RequestParam String type,
            @RequestParam(required = false) Integer year,
            @RequestParam(required = false) Integer month,
            @RequestParam(required = false) Integer day,
            @RequestParam(required = false) String name,
            @AuthenticationPrincipal CustomUserDetails userDetails) {

        // 현재 로그인한 사용자 ID 가져오기
        Long memberId = userDetails != null ? userDetails.getId() : null;

        TicketingSearchResponseDto response;

        if ("date".equals(type)) {
            if (year == null || month == null || day == null) {
                throw new TicketingException(ErrorCode.MISSING_REQUIRED_FIELD, "날짜 검색 시 year, month, day는 필수입니다.");
            }
            response = ticketingService.findByDate(year, month, day, memberId);
        } else if ("name".equals(type)) {
            if (name == null || name.trim().isEmpty()) {
                throw new TicketingException(ErrorCode.MISSING_REQUIRED_FIELD, "제목 검색 시 name은 필수입니다.");
            }
            response = ticketingService.findByName(name, memberId);
        } else {
            throw new TicketingException(ErrorCode.INVALID_TYPE_VALUE, "type은 'date' 또는 'name'이어야 합니다.");
        }

        return ResponseEntity.ok(response);
    }

    @PostMapping
    public ResponseEntity<?> registerTicketing(
            @RequestParam("performanceId") Long performanceId,
            @RequestParam("ticketingDatetime") LocalDateTime ticketingDatetime,
            @RequestParam("roundNum") Long roundNum,
            @RequestParam("castingImg") MultipartFile castingImg) throws IOException {
        ticketingService.insertRound(performanceId, ticketingDatetime, roundNum, castingImg);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{roundId}")
    public ResponseEntity<RoundDetailResponseDto> getRoundDetail(
            @PathVariable Long roundId,
            @AuthenticationPrincipal CustomUserDetails userDetails) {

        // 현재 로그인한 사용자 ID 가져오기
        Long memberId = userDetails != null ? userDetails.getId() : null;

        RoundDetailResponseDto response = ticketingService.findRoundDetail(roundId, memberId);
        return ResponseEntity.ok(response);
    }
} 