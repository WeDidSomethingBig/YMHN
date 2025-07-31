package com.ssafy.YMHN.domain.schedule.dto;

import com.ssafy.YMHN.domain.schedule.entity.Schedule;
import com.ssafy.YMHN.domain.schedule.entity.ScheduleType;
import lombok.Builder;
import lombok.Getter;

import java.time.format.DateTimeFormatter;
import java.util.stream.Collectors;

@Getter
@Builder
public class ScheduleResponseDto {
    private String scheduleId;
    private String type;
    private String time;
    private String content;
    private String roundId;
    private String sessionId;
    private String casts;

    public static ScheduleResponseDto from(Schedule schedule) {
        String time = schedule.getDatetime().format(DateTimeFormatter.ofPattern("HH:mm"));
        String type = schedule.getType().getLabel();
        
        ScheduleResponseDto.ScheduleResponseDtoBuilder builder = ScheduleResponseDto.builder()
                .scheduleId(schedule.getId().toString())
                .type(type)
                .time(time)
                .content(schedule.getContent());

        // round_id가 있는 경우
        if (schedule.getRound() != null) {
            builder.roundId(schedule.getRound().getId().toString());
        }

        // session_id가 있는 경우
        if (schedule.getSession() != null) {
            builder.sessionId(schedule.getSession().getId().toString());
            
            // 관람 타입인 경우 캐스팅 정보 추가
            if (schedule.getType() == ScheduleType.PERFORMANCE) {
                String casts = schedule.getSession().getCasts().stream()
                        .map(cast -> cast.getActor())
                        .collect(Collectors.joining(", "));
                builder.casts(casts);
            }
        }

        return builder.build();
    }
} 