package com.ssafy.YMHN.domain.schedule.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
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
    @NotNull(message = "날짜는 필수 입력값 입니다.")
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy.M.d (E)")
    private LocalDate date;

    @NotNull(message = "시간은 필수 입력값 입니다.")
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "HH:mm")
    private LocalTime time;

    @NotBlank(message = "내용은 필수 입력값 입니다.")
    private String content;

    private String note;
}
