package mth.services;

import java.util.List;

import org.springframework.stereotype.Service;

import mth.dto.RegistrationRequest;
import mth.models.Registration;
import mth.repository.RegistrationRepository;

@Service
public class RegistrationService {
    private final RegistrationRepository registrationRepository;

    public RegistrationService(RegistrationRepository registrationRepository) {
        this.registrationRepository = registrationRepository;
    }

    public Registration save(RegistrationRequest request) {
        Registration registration = new Registration();
        registration.setFirstName(request.getFirstName());
        registration.setLastName(request.getLastName());
        registration.setEmail(request.getEmail());
        registration.setDateOfBirth(request.getDateOfBirth());
        registration.setPhone(request.getPhone());
        registration.setAddress(request.getAddress());
        registration.setCity(request.getCity());
        registration.setState(request.getState());
        registration.setZipCode(request.getZipCode());
        registration.setNewsletter(request.isNewsletter());
        registration.setNotifications(request.isNotifications());
        List<String> preferences = request.getPreferences() == null ? List.of() : request.getPreferences();
        registration.setPreferences(String.join(", ", preferences));

        return registrationRepository.save(registration);
    }

    public List<Registration> findAll() {
        return registrationRepository.findAll();
    }
}
