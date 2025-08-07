package com.ssafy.YMHN.domain.ticket.controller;

import com.ssafy.YMHN.auth.CustomUserDetails;
import com.ssafy.YMHN.domain.member.entity.Member;
import com.ssafy.YMHN.domain.ticket.dto.TicketDetailResponseDto;
import com.ssafy.YMHN.domain.ticket.dto.TicketRegisterResultResponseDto;
import com.ssafy.YMHN.domain.ticket.dto.TicketResponseDto;
import com.ssafy.YMHN.domain.ticket.dto.UpdateTicketRequestDto;
import com.ssafy.YMHN.domain.ticket.service.TicketService;
import com.ssafy.YMHN.global.common.ApiResponse;
import com.ssafy.YMHN.global.exception.ErrorCode;
import com.ssafy.YMHN.global.exception.MemberException;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/tickets")
@RequiredArgsConstructor
public class TicketController {
    private final TicketService ticketService;

    @GetMapping("/ocr")
    public ResponseEntity<ApiResponse<?>> ocrTickets(@RequestParam("receipts") List<MultipartFile> receipts, @AuthenticationPrincipal CustomUserDetails userDetails) {
        TicketRegisterResultResponseDto responseDto = ticketService.ocrTickets(receipts, userDetails.getMember());

        return ResponseEntity
                .status(HttpStatus.OK)
                .body(ApiResponse.success(ErrorCode.SUCCESS, responseDto));
    }

    @PostMapping("/owned")
    public ResponseEntity<ApiResponse<?>> registerTickets(@RequestParam("receipts") List<MultipartFile> receipts, @AuthenticationPrincipal CustomUserDetails userDetails) throws IOException {
        TicketRegisterResultResponseDto response = ticketService.registerTickets(receipts, userDetails.getMember());

        return ResponseEntity
                .status(HttpStatus.OK)
                .body(ApiResponse.success(ErrorCode.SUCCESS, response));
    }

    @GetMapping("/owned")
    public ResponseEntity<ApiResponse<?>> getMyTickets(@AuthenticationPrincipal CustomUserDetails userDetails) {
        if (userDetails == null) {
            throw new MemberException(ErrorCode.UNAUTHORIZED);
        }

        Member member = userDetails.getMember();
        List<TicketResponseDto> response = ticketService.getMyTickets(member);
        return ResponseEntity
                .status(HttpStatus.OK)
                .body(ApiResponse.success(ErrorCode.SUCCESS, response));
    }

    @GetMapping("/owned/{ticketId}")
    public ResponseEntity<ApiResponse<?>> getTicketDetails(@AuthenticationPrincipal CustomUserDetails userDetails,
                                                           @PathVariable Long ticketId) {
        if (userDetails == null) {
            throw new MemberException(ErrorCode.UNAUTHORIZED);
        }

        Member member = userDetails.getMember();
        TicketDetailResponseDto response = ticketService.getTicketDetails(ticketId, member);
        return ResponseEntity
                .status(HttpStatus.OK)
                .body(ApiResponse.success(ErrorCode.SUCCESS, response));
    }

    @PatchMapping("/owned/{ticketId}")
    public ResponseEntity<ApiResponse<?>> updateTicket(
            @PathVariable Long ticketId,
            @Valid @RequestBody UpdateTicketRequestDto requestDto,
            @AuthenticationPrincipal CustomUserDetails userDetails) {

        if (userDetails == null) {
            throw new MemberException(ErrorCode.UNAUTHORIZED);
        }

        Long memberId = userDetails.getId();
        ticketService.updateTicket(memberId, ticketId, requestDto);
        return ResponseEntity
                .status(HttpStatus.OK)
                .body(ApiResponse.success(ErrorCode.TICKET_UPDATE_SUCCESS, null));
    }

    @DeleteMapping("/owned/{ticketId}")
    public ResponseEntity<ApiResponse<Object>> removeTicket(
            @PathVariable Long ticketId,
            @AuthenticationPrincipal CustomUserDetails userDetails) {

        Long memberId = userDetails.getId();
        ticketService.removeTicket(memberId, ticketId);
        return ResponseEntity
                .status(HttpStatus.OK)
                .body(ApiResponse.success(ErrorCode.TICKET_DELETE_SUCCESS, null));
    }

}