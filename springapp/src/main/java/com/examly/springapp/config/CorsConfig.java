// src/main/java/com/examly/springapp/config/CorsConfig.java

package com.examly.springapp.config;

import org.springframework.context.annotation.Bean;

import org.springframework.context.annotation.Configuration;

import org.springframework.web.servlet.config.annotation.*;

@Configuration

public class CorsConfig {

    @Bean

    public WebMvcConfigurer corsConfigurer() {

        return new WebMvcConfigurer() {

            @Override

            public void addCorsMappings(CorsRegistry registry) {

                registry.addMapping("/**")
                         .allowedOrigins("https://8081-fbbbdddaedccdadebaddbeedfbeaacdffaef.premiumproject.examly.io")// your frontend

                        .allowedMethods("GET","POST","PUT","DELETE","OPTIONS")
                        .allowedHeaders("*");



            }

        };

    }

}
