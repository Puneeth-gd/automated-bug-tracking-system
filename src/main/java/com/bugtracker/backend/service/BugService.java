
package com.bugtracker.backend.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.bugtracker.backend.model.Bug;
import com.bugtracker.backend.repository.BugRepository;

@Service
public class BugService {

    private final BugRepository bugRepository;
    private final SlackNotificationService slackNotificationService;

    public BugService(
            BugRepository bugRepository,
            SlackNotificationService slackNotificationService) {
        this.bugRepository = bugRepository;
        this.slackNotificationService = slackNotificationService;
    }

    public Bug createBug(Bug bug) {
        Bug savedBug = bugRepository.save(bug);

        slackNotificationService.sendBugNotification(
                savedBug.getTitle(),
                savedBug.getDescription());

        return savedBug;
    }

    public List<Bug> getAllBugs() {
        return bugRepository.findAll();
    }

    public Optional<Bug> getBugById(Long id) {
        return bugRepository.findById(id);
    }

    public void deleteBug(Long id) {
        bugRepository.deleteById(id);
    }

    public Optional<Bug> updateBug(Long id, Bug updatedBug) {
        return bugRepository.findById(id).map(existingBug -> {
            existingBug.setTitle(updatedBug.getTitle());
            existingBug.setDescription(updatedBug.getDescription());
            existingBug.setStatus(updatedBug.getStatus());
            existingBug.setPriority(updatedBug.getPriority());
            existingBug.setAssignedTo(updatedBug.getAssignedTo());

            return bugRepository.save(existingBug);
        });
    }
}
