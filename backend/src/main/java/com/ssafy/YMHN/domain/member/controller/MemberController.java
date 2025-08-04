package com.ssafy.YMHN.domain.member.controller;

import com.ssafy.YMHN.domain.member.dto.EmailDuplicationResponseDto;
import com.ssafy.YMHN.domain.member.dto.MemberRequestDto;
import com.ssafy.YMHN.domain.member.service.MemberService;
import com.ssafy.YMHN.global.common.ApiResponse;
import com.ssafy.YMHN.global.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/members")
@RequiredArgsConstructor
public class MemberController {
    private final MemberService memberService;

    @PostMapping("/me")
    private ResponseEntity<ApiResponse<?>> registerMember(@RequestBody MemberRequestDto memberRequestDto) {
        memberService.createMember(memberRequestDto);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success(ErrorCode.CREATED));
    }

    @GetMapping("/duplication")
    private ResponseEntity<ApiResponse<EmailDuplicationResponseDto>> getDuplication(@PathVariable ("email")  String email) {
        EmailDuplicationResponseDto response = memberService.isDuplication(email);
        return  ResponseEntity
                .status(HttpStatus.OK)
                .body(ApiResponse.success(ErrorCode.EMAIL_AVAILABLE, response));
    }
}
