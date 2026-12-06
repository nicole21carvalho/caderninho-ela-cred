package br.com.elacred.caderninho;

import com.google.auth.oauth2.GoogleCredentials;
import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;
import com.google.firebase.auth.FirebaseAuth;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.io.IOException;

/** Conecta ao projeto Firebase com as credenciais do próprio Cloud Run (sem chave em arquivo). */
@Configuration
public class FirebaseConfig {

    @Bean
    public FirebaseAuth firebaseAuth(@Value("${firebase.project-id:${GOOGLE_CLOUD_PROJECT:}}") String projectId) throws IOException {
        FirebaseOptions.Builder options = FirebaseOptions.builder()
                .setCredentials(GoogleCredentials.getApplicationDefault());
        if (!projectId.isBlank()) {
            options.setProjectId(projectId);
        }
        FirebaseApp app = FirebaseApp.getApps().isEmpty()
                ? FirebaseApp.initializeApp(options.build())
                : FirebaseApp.getInstance();
        return FirebaseAuth.getInstance(app);
    }
}
