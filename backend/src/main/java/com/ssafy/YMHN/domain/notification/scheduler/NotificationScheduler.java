package com.ssafy.YMHN.domain.notification.scheduler;

import com.ssafy.YMHN.domain.member.repository.MemberRepository;
import com.ssafy.YMHN.domain.notification.service.NotificationService;
import com.ssafy.YMHN.domain.schedule.entity.Schedule;
import com.ssafy.YMHN.domain.schedule.entity.ScheduleType;
import com.ssafy.YMHN.domain.schedule.repository.ScheduleRepository;
import com.ssafy.YMHN.global.exception.BaseException;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Slf4j
@Component
@RequiredArgsConstructor
public class NotificationScheduler {
    private final NotificationService notificationService;
    private final ScheduleRepository scheduleRepository;
    private final MemberRepository memberRepository;

    @Transactional
    @Scheduled(cron = "0 */3 * * * *")
    public void sendScheduleNotification() {

        // 스케줄 조회
        List<Schedule> upcomingSchedule = scheduleRepository.findByDatetimeBetweenAndTypeIn(
                LocalDateTime.now().withHour(0).withMinute(0).withSecond(0),
                LocalDateTime.now().withHour(23).withMinute(59).withSecond(59),
                List.of(ScheduleType.PERFORMANCE, ScheduleType.TICKETING, ScheduleType.PERSONAL)
        );

        if(upcomingSchedule.isEmpty()){
            log.info("오늘 알림을 보낼 스케줄이 없습니다.");
            return;
        }

        // 스케줄 전달
        for(Schedule schedule : upcomingSchedule){
            try {
                log.info("--- 스케줄 알림 발송을 시작 ---");

                String title = "";
                String scheduleTime = "";
                // 관람
                if(schedule.getType().equals(ScheduleType.PERFORMANCE)){
                    title = "관람 일정 : " + schedule.getSession().getPerformance().getName();
                }
                // 티켓팅
                else if(schedule.getType().equals(ScheduleType.TICKETING)) {
                    title = "티켓팅 일정 : " + schedule.getRound().getPerformance().getName();
                }
                // 개인
                else if(schedule.getType().equals(ScheduleType.PERSONAL)) {
                    title = "개인 일정 : " + schedule.getContent();
                }

                scheduleTime = schedule.getDatetime().format(DateTimeFormatter.ofPattern("yyyy년 M월 d일 (E) HH:mm"));
                Long memberId = schedule.getMember().getId();

                notificationService.sendNotification(memberId, title, scheduleTime);
                log.info("사용자 ID: {}에게 스케줄 알림을 성공적으로 보냈습니다.", memberId);
                log.info("{} 에 {} 일정이 있습니다.", scheduleTime, title);
            }
            catch (BaseException e) {
                log.error("사용자 ID: {}의 스케줄 알림 발송 중 오류 발생: {}", schedule.getMember().getId(), e.getMessage());
            }

        }
        log.info("--- 스케줄 알림 발송 완료 ---");
    }

}
