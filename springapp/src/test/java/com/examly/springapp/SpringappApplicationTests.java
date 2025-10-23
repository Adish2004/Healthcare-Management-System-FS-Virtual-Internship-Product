package com.examly.springapp;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
@SpringBootTest
@AutoConfigureMockMvc
public class SpringappApplicationTests {

    @Autowired
    private MockMvc mockMvc;

    private final ObjectMapper mapper = new ObjectMapper();

    /** ---------------- Signup Tests ---------------- */
    @Test
    @Order(1)
    public void Backend_test_AddUser_Success() throws Exception {
        String uniqueId = String.valueOf(System.currentTimeMillis());
        String json = "{ \"username\": \"user" + uniqueId + "\", " +
                      "\"email\": \"user" + uniqueId + "@example.com\", " +
                      "\"password\": \"12345\", " +
                      "\"role\": \"user\" }";

        mockMvc.perform(post("/admin/add")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.email").value("user" + uniqueId + "@example.com"));
    }

    @Test
    @Order(2)
    public void Backend_test_AddUser_Conflict() throws Exception {
        String json = "{ \"username\": \"John Doe\", " +
                      "\"email\": \"john@example.com\", " +
                      "\"password\": \"12345\", " +
                      "\"role\": \"user\" }";

        // First creation
        mockMvc.perform(post("/admin/add")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json));

        // Second creation should fail
        mockMvc.perform(post("/admin/add")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json))
                .andExpect(status().isConflict())
                .andExpect(content().string(not(isEmptyString())));
    }

    @Test
    @Order(3)
    public void Backend_test_Login_Success() throws Exception {
        String json = "{ \"email\": \"john@example.com\", \"password\": \"12345\", \"role\": \"user\" }";

        mockMvc.perform(post("/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json))
                .andExpect(status().isOk())
                .andExpect(content().string(not(isEmptyString())));
    }

    @Test
    @Order(4)
    public void Backend_test_Login_InvalidPassword() throws Exception {
        String json = "{ \"email\": \"john@example.com\", \"password\": \"wrong\", \"role\": \"user\" }";

        mockMvc.perform(post("/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json))
                .andExpect(status().isUnauthorized())
                .andExpect(content().string(not(isEmptyString())));
    }

    @Test
    @Order(5)
    public void Backend_test_Login_InvalidRole() throws Exception {
        String json = "{ \"email\": \"john@example.com\", \"password\": \"12345\", \"role\": \"admin\" }";

        mockMvc.perform(post("/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json))
                .andExpect(status().isForbidden())
                .andExpect(content().string(not(isEmptyString())));
    }

    @Test
    @Order(6)
    public void Backend_test_Login_UserNotFound() throws Exception {
        String json = "{ \"email\": \"ghost@example.com\", \"password\": \"12345\", \"role\": \"user\" }";

        mockMvc.perform(post("/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json))
                .andExpect(status().isNotFound())
                .andExpect(content().string(not(isEmptyString())));
    }

    /** ---------------- Patient Tests ---------------- */
    @Test
    @Order(7)
    public void Backend_test_AddPatient_Success() throws Exception {
        String json = "{ \"name\": \"John Doe\", \"age\": 30, \"gender\": \"Male\", \"medicalcondition\": \"Healthy\" }";

        mockMvc.perform(post("/patients/add")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.name").value("John Doe"));
    }

    @Test
    @Order(8)
    public void Backend_test_GetPatientById_NotFound() throws Exception {
        mockMvc.perform(get("/patients/9999"))
                .andExpect(status().isNotFound())
                .andExpect(content().string(not(isEmptyString())));
    }

    /** ---------------- Medicines Tests ---------------- */
    @Test
    @Order(9)
    public void Backend_test_AddMedicine_Success() throws Exception {
        String json = "{ \"name\": \"Paracetamol\", \"brand\": \"ABC\", \"quantity\": 100, \"quantity\": 30 }";

        mockMvc.perform(post("/medicines/add")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.name").value("Paracetamol"));
    }

    @Test
    @Order(10)
    public void Backend_test_GetMedicineById_NotFound() throws Exception {
        mockMvc.perform(get("/medicines/9999"))
                .andExpect(status().isNotFound())
                .andExpect(content().string(not(isEmptyString())));
    }

    /** ---------------- Doctors Tests ---------------- */
    @Test
    @Order(11)
    public void Backend_test_AddDoctor_Success() throws Exception {
        String json = "{ \"name\": \"Dr. Smith\", \"specialization\": \"Cardiology\", \"experience\": 10, \"contact\": \"9897283323\" }";

        mockMvc.perform(post("/doctors/add")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.name").value("Dr. Smith"));
    }

    @Test
    @Order(12)
    public void Backend_test_GetDoctorById_NotFound() throws Exception {
        mockMvc.perform(get("/doctors/9999"))
                .andExpect(status().isNotFound())
                .andExpect(content().string(not(isEmptyString())));
    }

    /** ---------------- Appointments Tests ---------------- */
    @Test
    @Order(13)
    public void Backend_test_AddAppointment_Success() throws Exception {
        String json = "{ \"patientName\": \"John Doe\", \"doctorName\": \"Dr. Smith\", \"date\": \"2025-10-01\", \"time\": \"10:00\", \"reason\": \"Checkup\" }";
    
        mockMvc.perform(post("/appointments/add")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").exists())   // check that auto-generated id exists
                .andExpect(jsonPath("$.patientName").value("John Doe"))
                .andExpect(jsonPath("$.doctorName").value("Dr. Smith"));
    }

    @Test
    @Order(14)
    public void Backend_test_GetAppointmentById_NotFound() throws Exception {
        mockMvc.perform(get("/appointments/9999"))
                .andExpect(status().isNotFound())
                .andExpect(content().string(not(isEmptyString())));
    }
}
