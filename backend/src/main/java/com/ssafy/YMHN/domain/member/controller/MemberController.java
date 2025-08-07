package com.ssafy.YMHN.domain.member.controller;

import com.ssafy.YMHN.auth.CustomUserDetails;
import com.ssafy.YMHN.domain.member.dto.EmailDuplicationResponseDto;
import com.ssafy.YMHN.domain.member.dto.MemberRequestDto;
import com.ssafy.YMHN.domain.member.dto.MemberResponseDto;
import com.ssafy.YMHN.domain.member.dto.MemberUpdateRequestDto;
import com.ssafy.YMHN.domain.member.service.MemberService;
import com.ssafy.YMHN.global.common.ApiResponse;
import com.ssafy.YMHN.global.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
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

    @GetMapping("/me")
    private ResponseEntity<ApiResponse<MemberResponseDto>> getMemberInfo(
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        MemberResponseDto response = memberService.getMemberInfo(userDetails.getMember());
        return ResponseEntity
                .status(HttpStatus.OK)
                .body(ApiResponse.success(ErrorCode.MEMBER_INFO_SUCCESS, response));
    }

    @PutMapping("/me")
    private ResponseEntity<ApiResponse<?>> updateMemberInfo(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @RequestBody MemberUpdateRequestDto memberUpdateRequestDto) {
        memberService.updateMemberInfo(userDetails.getId(), memberUpdateRequestDto);
        return ResponseEntity
                .status(HttpStatus.OK)
                .body(ApiResponse.success(ErrorCode.MEMBER_UPDATE_SUCCESS));
    }

    @GetMapping("/duplication")
    private ResponseEntity<ApiResponse<EmailDuplicationResponseDto>> getDuplication(@RequestParam ("email")  String email) {
        EmailDuplicationResponseDto response = memberService.isDuplication(email);
        return  ResponseEntity
                .status(HttpStatus.OK)
                .body(ApiResponse.success(ErrorCode.EMAIL_AVAILABLE, response));
    }
}
