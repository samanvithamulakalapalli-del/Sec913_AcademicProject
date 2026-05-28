package mth.controller;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import mth.dto.RegistrationRequest;
import mth.models.Registration;
import mth.services.RegistrationService;

@RestController
@RequestMapping("/registrations")
public class RegistrationController {
    private final RegistrationService registrationService;

    public RegistrationController(RegistrationService registrationService) {
        this.registrationService = registrationService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object> create(@RequestBody RegistrationRequest request) {
        Registration registration = registrationService.save(request);

        return Map.of(
                "success", true,
                "message", "Registration successful!",
                "id", registration.getId());
    }

    @GetMapping
    public Object list() {
        return registrationService.findAll();
    }
}
