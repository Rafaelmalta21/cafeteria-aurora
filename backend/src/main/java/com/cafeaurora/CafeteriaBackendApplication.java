package com.cafeaurora;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication(scanBasePackages = "com.cafeaurora")
@EntityScan(basePackages = "com.cafeaurora.domain")
@EnableJpaRepositories(basePackages = "com.cafeaurora.repository")
@EnableAsync
@EnableScheduling
public class CafeteriaBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(CafeteriaBackendApplication.class, args);
    }
}