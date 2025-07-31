package com.ssafy.YMHN.domain.performance.repository;

import com.ssafy.YMHN.domain.performance.entity.Session;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.Optional;

public interface SessionRepository extends JpaRepository<Session, Long> {

    @Query("""
            SELECT s
            FROM Session s
            JOIN s.performance p
            WHERE p.name LIKE CONCAT('%', :name, '%')
              AND s.datetime = :datetime
            """)
    Optional<Session> findByPerformanceNameAndStartTime(@Param("name") String name, @Param("datetime") LocalDateTime datetime);
}
