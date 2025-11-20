package com.IsetDSI1.Backend_e_commerce;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication(scanBasePackages = {"com.IsetDSI1.Backend_e_commerce", "entities","service","controller",})
@EntityScan(basePackages = "entities")
@EnableJpaRepositories(basePackages = "repository")
public class BackendECommerceApplication {

    public static void main(String[] args) {
        SpringApplication.run(BackendECommerceApplication.class, args);
    }
}
