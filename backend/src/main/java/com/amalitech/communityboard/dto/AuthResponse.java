package com.amalitech.communityboard.dto;

import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class AuthResponse {

    private String accessToken;
    private String refreshToken;
    private long expiresIn;
    private String email;
    private String name;
    private String role;
    private boolean emailVerified;
}
