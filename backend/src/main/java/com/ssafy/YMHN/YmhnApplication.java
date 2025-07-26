package com.ssafy.YMHN;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

@SpringBootApplication
@EnableJpaAuditing
public class YmhnApplication {

	public static void main(String[] args) {
		SpringApplication.run(YmhnApplication.class, args);
	}

}
