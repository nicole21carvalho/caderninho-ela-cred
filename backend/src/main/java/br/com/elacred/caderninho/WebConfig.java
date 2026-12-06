package br.com.elacred.caderninho;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/** Libera o site do Firebase Hosting para chamar a API (ela fica em outro endereço). */
@Configuration
public class WebConfig implements WebMvcConfigurer {

    private final String[] origens;

    public WebConfig(@Value("${ALLOWED_ORIGINS:https://caderninho-ela-cred.web.app,https://caderninho-ela-cred.firebaseapp.com,http://localhost:5000}") String origens) {
        this.origens = origens.split(",");
    }

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins(origens)
                .allowedMethods("GET", "POST", "OPTIONS")
                .allowedHeaders("Content-Type", "Authorization");
    }
}
