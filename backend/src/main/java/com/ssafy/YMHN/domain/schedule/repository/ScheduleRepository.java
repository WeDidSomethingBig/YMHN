package com.ssafy.YMHN.domain.schedule.repository;

import com.ssafy.YMHN.domain.schedule.entity.Schedule;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface ScheduleRepository extends JpaRepository<Schedule, Long> {
    
    @Query("SELECT s FROM Schedule s WHERE s.member.id = :memberId " +
           "AND s.datetime >= :startDate AND s.datetime < :endDate " +
           "AND s.isDeleted = false " +
           "ORDER BY s.datetime")
    List<Schedule> findByMemberIdAndMonth(
            @Param("memberId") Long memberId,
            @Param("startDate") LocalDateTime startDate,
            @Param("endDate") LocalDateTime endDate
    );
} 