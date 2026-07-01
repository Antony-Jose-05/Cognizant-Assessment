import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.when;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

interface WeatherApi {
    String getTemp(String city);
}

class WeatherApiImpl implements WeatherApi {
    public String getTemp(String city) {
        return "Live temp for " + city;
    }
}

public class Exercise1_Mocking_Stubbing {
    private final WeatherApi api;

    public Exercise1_Mocking_Stubbing(WeatherApi api) {
        this.api = api;
    }

    public String fetchWeather(String city) {
        String data = api.getTemp(city);
        return data;
    }
}

@ExtendWith(MockitoExtension.class)
class Exercise1_Mocking_StubbingTest {
    @Mock
    private WeatherApi api;

    @InjectMocks
    private Exercise1_Mocking_Stubbing service;

    @Test
    void fetchWeatherTest() {
        when(api.getTemp("Chennai")).thenReturn("32C and sunny");

        String out = service.fetchWeather("Chennai");

        assertEquals("32C and sunny", out);
    }
}
