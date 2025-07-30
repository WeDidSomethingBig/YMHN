package com.ssafy.YMHN.domain.performance.controller;

import com.ssafy.YMHN.auth.CustomUserDetails;
import com.ssafy.YMHN.domain.performance.dto.PreferredSessionRequestDto;
import com.ssafy.YMHN.domain.performance.dto.TicketWishlistResponseDto;
import com.ssafy.YMHN.domain.performance.service.PreferredSessionService;
import com.ssafy.YMHN.global.common.ApiResponse;
import com.ssafy.YMHN.global.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@Slf4j
@RestController
@RequestMapping("/tickets/wishlist")
@RequiredArgsConstructor
public class PreferredSessionController {
    private final PreferredSessionService preferredSessionService;

    @GetMapping
    public ResponseEntity<ApiResponse<TicketWishlistResponseDto>> getPreferredSession(
            @ModelAttribute PreferredSessionRequestDto requestDto,
            @AuthenticationPrincipal CustomUserDetails userDetails) {

        log.info("예매 예정 티켓 조회 요청 시작. 정렬 조건: {}, 페이지: {}, 사이즈: {}", requestDto.getSort(),requestDto.getPage(), requestDto.getSize());

        Long memberId = userDetails.getId();
        TicketWishlistResponseDto responseDto = preferredSessionService.getPreferredSession(memberId, requestDto);
        return ResponseEntity
                .status(HttpStatus.OK)
                .body(ApiResponse.success(ErrorCode.SUCCESS, responseDto));
    }

}
