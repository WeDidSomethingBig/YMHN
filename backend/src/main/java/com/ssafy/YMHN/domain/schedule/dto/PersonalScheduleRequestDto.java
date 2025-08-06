package com.ssafy.YMHN.domain.schedule.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;
import org.springframework.format.annotation.DateTimeFormat;

import java.time.LocalDate;
import java.time.LocalTime;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class PersonalScheduleRequestDto {
    @NotBlank(message = "날짜는 필수 입력값 입니다.")
//    @DateTimeFormat(pattern = "yyyy.M.d (E)")
    private String date;

    @NotBlank(message = "시간은 필수 입력값 입니다.")
//    @DateTimeFormat(pattern = "HH:mm")
    private String time;

    @NotBlank(message = "내용은 필수 입력값 입니다.")
    private String content;

    private String note;
}
