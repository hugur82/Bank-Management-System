
package com.supabank.bankmanagementsystem.service;

import com.supabank.bankmanagementsystem.entity.EmployeeEntity;
import com.supabank.bankmanagementsystem.repository.EmployeeRepository;

import jakarta.annotation.PostConstruct;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class DemoAccountResetService {

    private static final Logger logger =
            LoggerFactory.getLogger(DemoAccountResetService.class);

    private static final Long DEMO_EMPLOYEE_ID = 9L;

    private static final String DEMO_EMAIL =
            "johndoe@supabank.demo";

    private static final String DEMO_PASSWORD =
            "42a06eb968ee";

    private final EmployeeRepository employeeRepository;
    private final PasswordEncoder passwordEncoder;

    public DemoAccountResetService(
            EmployeeRepository employeeRepository,
            PasswordEncoder passwordEncoder
    ) {
        this.employeeRepository = employeeRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @PostConstruct
    public void logSchedulerStatus() {
        logger.info(
                "Demo account reset scheduler registered: every day at 00:00, 06:00, 12:00 and 18:00 (Europe/Paris)."
        );
    }

    @Scheduled(
        cron = "0 0 0,6,12,18 * * *",
        zone = "Europe/Paris"
    )
    @Transactional
    public void resetDemoAccount() {

        logger.info("Starting demo account credentials reset.");

        EmployeeEntity employee = employeeRepository
                .findById(DEMO_EMPLOYEE_ID)
                .orElse(null);

        if (employee == null) {
            logger.warn(
                    "Demo employee with ID {} not found.",
                    DEMO_EMPLOYEE_ID
            );
            return;
        }

        boolean emailChanged =
                !DEMO_EMAIL.equalsIgnoreCase(employee.getEmail());

        if (emailChanged &&
                employeeRepository.existsByEmail(DEMO_EMAIL)) {

            logger.error(
                    "Demo account reset aborted: demo email is already used."
            );
            return;
        }

        if (emailChanged) {
            employee.setEmail(DEMO_EMAIL);
        }

        if (!passwordEncoder.matches(
                DEMO_PASSWORD,
                employee.getPasswordHash()
        )) {
            employee.setPasswordHash(
                    passwordEncoder.encode(DEMO_PASSWORD)
            );
        }

        employeeRepository.save(employee);

        logger.info(
                "Demo account credentials successfully restored."
        );
    }
}
