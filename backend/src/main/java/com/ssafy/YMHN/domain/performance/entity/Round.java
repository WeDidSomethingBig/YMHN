package com.ssafy.YMHN.domain.performance.entity;

import com.ssafy.YMHN.global.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Getter
@Builder
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
public class Round extends BaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long roundNum;

    @Column(nullable = false)
    private LocalDateTime ticketingDatetime;

    @Column(nullable = false)
    private LocalDateTime openStart;

    @Column(nullable = false)
    private LocalDateTime openEnd;

    @ElementCollection
    @CollectionTable(name = "round_open_images", joinColumns = @JoinColumn(name = "round_id"))
    private List<String> openInfoImg;

    @ElementCollection
    @CollectionTable(name = "round_seat_images", joinColumns = @JoinColumn(name = "round_id"))
    private List<String> seatInfoImg;


    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "performance_id", nullable = false)
    private Performance performance;
}
