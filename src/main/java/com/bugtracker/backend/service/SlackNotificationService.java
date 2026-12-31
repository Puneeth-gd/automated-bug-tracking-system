
package com.bugtracker.backend.service;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class SlackNotificationService {

    private static final Logger logger =
            LoggerFactory.getLogger(SlackNotificationService.class);

    @Value("${SLACK_WEBHOOK_URL:}")
    private String webhookUrl;

    private final HttpClient httpClient = HttpClient.newHttpClient();

    public void sendBugNotification(String title, String description) {

        if (webhookUrl == null || webhookUrl.isBlank()) {
            logger.warn("Slack webhook URL is not configured.");
            return;
        }

        try {
            String message = "{\"text\":\"New bug created!\\nTitle: "
                    + escapeJson(title)
                    + "\\nDescription: "
                    + escapeJson(description) + "\"}";

            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(webhookUrl))
                    .header("Content-Type", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString(message))
                    .build();

            HttpResponse<String> response = httpClient.send(
                    request,
                    HttpResponse.BodyHandlers.ofString());

            if (response.statusCode() >= 200
                    && response.statusCode() < 300) {
                logger.info("Slack notification sent successfully.");
            } else {
                logger.error("Slack notification failed. Status: {}",
                        response.statusCode());
            }

        } catch (Exception e) {
            logger.error("Could not send Slack notification.", e);
        }
    }

    private String escapeJson(String value) {
        if (value == null) {
            return "";
        }

        return value.replace("\\", "\\\\")
                .replace("\"", "\\\"")
                .replace("\n", "\\n")
                .replace("\r", "\\r");
    }
}
