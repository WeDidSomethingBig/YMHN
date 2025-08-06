package com.ssafy.YMHN.domain.member.controller;

import com.ssafy.YMHN.auth.util.JwtUtil;
import com.ssafy.YMHN.domain.member.dto.EmailDuplicationResponseDto;
import com.ssafy.YMHN.domain.member.dto.MemberRequestDto;
import com.ssafy.YMHN.domain.member.dto.MemberResponseDto;
import com.ssafy.YMHN.domain.member.dto.MemberUpdateRequestDto;
import com.ssafy.YMHN.domain.member.service.MemberService;
import com.ssafy.YMHN.global.common.ApiResponse;
import com.ssafy.YMHN.global.exception.ErrorCode;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/members")
@RequiredArgsConstructor
public class MemberController {
    private final MemberService memberService;
    private final JwtUtil jwtUtil;

    @PostMapping("/me")
    private ResponseEntity<ApiResponse<?>> registerMember(@RequestBody MemberRequestDto memberRequestDto) {
        memberService.createMember(memberRequestDto);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success(ErrorCode.CREATED));
    }

    @GetMapping("/me")
    private ResponseEntity<ApiResponse<MemberResponseDto>> getMemberInfo(HttpServletRequest request) {
        // JWT 토큰에서 이메일 추출
        String token = jwtUtil.resolveToken(request);
        String email = jwtUtil.getSubject(token);
        
        MemberResponseDto response = memberService.getMemberInfo(email);
        return ResponseEntity
                .status(HttpStatus.OK)
                .body(ApiResponse.success(ErrorCode.MEMBER_INFO_SUCCESS, response));
    }

    @PutMapping("/me")
    private ResponseEntity<ApiResponse<?>> updateMemberInfo(
            HttpServletRequest request,
            @RequestBody MemberUpdateRequestDto memberUpdateRequestDto) {
        // JWT 토큰에서 이메일 추출
        String token = jwtUtil.resolveToken(request);
        String email = jwtUtil.getSubject(token);
        
        memberService.updateMemberInfo(email, memberUpdateRequestDto);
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
