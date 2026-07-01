import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.clearInvocations;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

interface NotifyApi {
    boolean send(String user, String txt);
}

class NotifyApiImpl implements NotifyApi {
    public boolean send(String user, String txt) {
        return true;
    }
}

public class Exercise2_Verifying_Interactions {
    private final NotifyApi api;

    public Exercise2_Verifying_Interactions(NotifyApi api) {
        this.api = api;
    }

    public void sendWelcome(String user) {
        if (user == null || user.isBlank()) {
            return;
        }

        api.send(user, "Welcome");
    }

    public void sendTwice(String user) {
        sendWelcome(user);
        sendWelcome(user);
    }

    public String pingAnyUser(String user) {
        if (api.send(user, "Ping")) {
            return "sent";
        }

        return "failed";
    }
}

@ExtendWith(MockitoExtension.class)
class Exercise2_Verifying_InteractionsTest {
    @Mock
    private NotifyApi api;

    @InjectMocks
    private Exercise2_Verifying_Interactions service;

    @Test
    void verifyCallsTest() {
        when(api.send(any(), any())).thenReturn(true);

        service.sendTwice("Asha");
        service.sendWelcome("");

        verify(api, times(2)).send("Asha", "Welcome");
        verify(api, never()).send("", "Welcome");

        clearInvocations(api);

        String res = service.pingAnyUser("Ravi");

        verify(api).send(any(), any());
        assertEquals("sent", res);
    }
}
