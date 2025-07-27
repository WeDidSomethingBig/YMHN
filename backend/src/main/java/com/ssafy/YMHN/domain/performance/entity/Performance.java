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
public class Performance extends BaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private LocalDateTime startDatetime;

    @Column(nullable = false)
    private LocalDateTime endDatetime;

    @Column(nullable = false)
    private String place;

    @Column(nullable = false)
    private String cast;

    @Column(nullable = false)
    private String runtime;

    @Column(nullable = false)
    private String enterprise;

    @Column(nullable = false)
    private String price;

    @Column(nullable = false)
    private String poster;

    @Column(nullable = false)
    private String genre;

    @Column(nullable = false)
    @Enumerated(EnumType.STRING)
    private PerformanceState state;

    @Column(nullable = false)
    private Integer performanceRank;

    @ElementCollection
    @CollectionTable(name = "performance_info_images", joinColumns = @JoinColumn(name = "performance_id"))
    private List<String> infoImg;

    @Column(nullable = false)
    private String kopisId;
}